import { randomUUID } from 'node:crypto';
import { basename } from 'node:path';
import { fail } from './validation.mjs';
import { decodeImage } from './cms.mjs';

export const KYC_ID_TYPES = ['CTZ', 'Licence', 'Passport', 'NID'];

const cleanText = (value, max = 200) => {
  const s = String(value ?? '').trim();
  if (s.length > max) fail('Field is too long');
  return s;
};

const numId = value => {
  const n = Number(value);
  if (!/^\d+$/.test(String(value)) || !Number.isSafeInteger(n) || n < 1) fail('Invalid member ID');
  return n;
};

export function normalizeKycStatus(submissionStatus, profileKycStatus) {
  if (submissionStatus && ['Pending', 'Approved', 'Rejected'].includes(submissionStatus)) return submissionStatus;
  if (profileKycStatus === 'Verified') return 'Approved';
  if (['Pending', 'Rejected'].includes(profileKycStatus)) return profileKycStatus;
  return 'Not Submitted';
}

export function createKyc(db) {
  async function getForMember(userId) {
    const id = numId(userId);
    const userRow = (await db.query(
      "SELECT id, data FROM records WHERE kind='users' AND id=$1",
      [id]
    )).rows[0];
    if (!userRow) fail('Member not found', 404);

    const profileRow = (await db.query(
      'SELECT country, kyc_status, email_verified, mobile_verified FROM member_profiles WHERE user_id=$1',
      [id]
    )).rows[0] || {};

    const submissionRow = (await db.query(
      'SELECT * FROM member_kyc_submissions WHERE user_id=$1',
      [id]
    )).rows[0] || null;

    const documents = (await db.query(
      'SELECT id, slot, name, mime_type, created_at FROM member_kyc_documents WHERE user_id=$1 ORDER BY slot',
      [id]
    )).rows.map(d => ({
      id: d.id,
      slot: d.slot,
      name: d.name,
      mimeType: d.mime_type,
      createdAt: d.created_at
    }));

    const status = normalizeKycStatus(submissionRow?.status, profileRow.kyc_status);
    return {
      user: {
        id: Number(userRow.id),
        name: userRow.data.name || '',
        memberId: userRow.data.memberId || '',
        username: userRow.data.username || userRow.data.legacyUsername || '',
        email: userRow.data.email || '',
        phone: userRow.data.phone || '',
        deletedAt: userRow.data.deletedAt || null
      },
      profileKycStatus: profileRow.kyc_status || 'Unknown',
      status,
      submission: submissionRow ? {
        status: submissionRow.status,
        email: submissionRow.email,
        phone: submissionRow.phone,
        country: submissionRow.country,
        idType: submissionRow.id_type,
        idNumber: submissionRow.id_number,
        adminMessage: submissionRow.admin_message,
        reviewedBy: submissionRow.reviewed_by,
        reviewedAt: submissionRow.reviewed_at,
        submittedAt: submissionRow.submitted_at,
        updatedAt: submissionRow.updated_at,
        version: submissionRow.version
      } : null,
      defaults: {
        email: submissionRow?.email || userRow.data.email || '',
        phone: submissionRow?.phone || userRow.data.phone || '',
        country: submissionRow?.country || profileRow.country || userRow.data.location?.country || 'Nepal'
      },
      documents
    };
  }

  async function submit(userId, input) {
    const id = numId(userId);
    if (!input || typeof input !== 'object' || Array.isArray(input)) fail('Invalid KYC submission');

    const email = cleanText(input.email, 254);
    const phone = cleanText(input.phone, 40);
    const country = cleanText(input.country, 100);
    const idType = cleanText(input.idType, 30);
    const idNumber = cleanText(input.idNumber, 100);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('Enter a valid email address');
    if (!phone) fail('Enter your mobile number');
    if (!country) fail('Enter your country');
    if (!KYC_ID_TYPES.includes(idType)) fail('Choose ID Type: CTZ, Licence, Passport or NID');
    if (!idNumber) fail('Enter your ID number');

    const frontFile = input.frontDocument && typeof input.frontDocument === 'object' ? decodeImage(input.frontDocument) : null;
    const backFile = input.backDocument && typeof input.backDocument === 'object' ? decodeImage(input.backDocument) : null;

    await db.transaction(async c => {
      const userRow = (await c.query("SELECT id, data FROM records WHERE kind='users' AND id=$1 FOR UPDATE", [id])).rows[0];
      if (!userRow || userRow.data.deletedAt) fail('Member account not found', 404);

      const existing = (await c.query('SELECT * FROM member_kyc_submissions WHERE user_id=$1 FOR UPDATE', [id])).rows[0];
      if (existing?.status === 'Approved') fail('Your KYC is already approved and cannot be changed', 409);

      const hasFront = (await c.query("SELECT 1 FROM member_kyc_documents WHERE user_id=$1 AND slot='front'", [id])).rowCount > 0;
      if (!frontFile && !hasFront) fail('Upload your ID document image');

      if (frontFile) {
        await c.query(
          `INSERT INTO member_kyc_documents(id, user_id, slot, name, mime_type, content)
           VALUES($1, $2, 'front', $3, $4, $5)
           ON CONFLICT(user_id, slot) DO UPDATE SET id=EXCLUDED.id, name=EXCLUDED.name, mime_type=EXCLUDED.mime_type, content=EXCLUDED.content, created_at=now()`,
          [randomUUID(), id, basename(String(input.frontDocument.name || 'id-front')).slice(0, 200), frontFile.mime, frontFile.content]
        );
      }

      if (backFile) {
        await c.query(
          `INSERT INTO member_kyc_documents(id, user_id, slot, name, mime_type, content)
           VALUES($1, $2, 'back', $3, $4, $5)
           ON CONFLICT(user_id, slot) DO UPDATE SET id=EXCLUDED.id, name=EXCLUDED.name, mime_type=EXCLUDED.mime_type, content=EXCLUDED.content, created_at=now()`,
          [randomUUID(), id, basename(String(input.backDocument.name || 'id-back')).slice(0, 200), backFile.mime, backFile.content]
        );
      } else if (input.removeBack === true) {
        await c.query("DELETE FROM member_kyc_documents WHERE user_id=$1 AND slot='back'", [id]);
      }

      await c.query(
        `INSERT INTO member_kyc_submissions(user_id, status, email, phone, country, id_type, id_number, admin_message, reviewed_by, reviewed_at, submitted_at, updated_at, version)
         VALUES($1, 'Pending', $2, $3, $4, $5, $6, '', '', NULL, now(), now(), 1)
         ON CONFLICT(user_id) DO UPDATE SET
           status='Pending', email=EXCLUDED.email, phone=EXCLUDED.phone, country=EXCLUDED.country,
           id_type=EXCLUDED.id_type, id_number=EXCLUDED.id_number, admin_message='',
           reviewed_by='', reviewed_at=NULL, submitted_at=now(), updated_at=now(), version=member_kyc_submissions.version+1`,
        [id, email, phone, country, idType, idNumber]
      );

      await c.query("UPDATE member_profiles SET kyc_status='Pending' WHERE user_id=$1", [id]);
      await c.query(
        "INSERT INTO audit(action, kind, record_id, details) VALUES('Member submitted KYC verification', 'users', $1, $2)",
        [id, { idType, country }]
      );
    });

    return getForMember(id);
  }

  async function review(userId, input, actor = 'admin') {
    const id = numId(userId);
    if (!input || typeof input !== 'object' || Array.isArray(input)) fail('Invalid KYC review request');
    const decision = cleanText(input.status, 20);
    if (!['Approved', 'Rejected'].includes(decision)) fail('Choose Approved or Rejected');
    const adminMessage = cleanText(input.message, 1000);
    if (decision === 'Rejected' && !adminMessage) fail('Enter a rejection message explaining why KYC was rejected');

    await db.transaction(async c => {
      const userRow = (await c.query("SELECT id, data FROM records WHERE kind='users' AND id=$1 FOR UPDATE", [id])).rows[0];
      if (!userRow) fail('Member not found', 404);
      if (userRow.data.deletedAt) fail('Deleted member is read-only', 409);

      const sub = (await c.query('SELECT * FROM member_kyc_submissions WHERE user_id=$1 FOR UPDATE', [id])).rows[0];
      if (!sub) fail('This member has not uploaded KYC documents yet', 400);
      if (input.version !== undefined && Number(input.version) !== sub.version) {
        fail('KYC submission changed. Reload before reviewing.', 409);
      }

      await c.query(
        `UPDATE member_kyc_submissions
         SET status=$2, admin_message=$3, reviewed_by=$4, reviewed_at=now(), updated_at=now(), version=version+1
         WHERE user_id=$1`,
        [id, decision, adminMessage, String(actor || 'admin')]
      );

      const profileStatus = decision === 'Approved' ? 'Verified' : 'Rejected';
      await c.query('UPDATE member_profiles SET kyc_status=$2 WHERE user_id=$1', [id, profileStatus]);

      const noteTitle = decision === 'Approved' ? 'KYC Verification Approved' : 'KYC Verification Rejected';
      const noteBody = decision === 'Approved'
        ? (adminMessage || 'Your KYC documents have been reviewed and approved.')
        : (adminMessage + ' Please upload updated KYC documents.');
      await c.query(
        'INSERT INTO member_notifications(user_id, title, message, actor) VALUES($1, $2, $3, $4)',
        [id, noteTitle, noteBody, String(actor || 'admin')]
      );

      await c.query(
        'INSERT INTO audit(action, kind, record_id, details) VALUES($1, $2, $3, $4)',
        [decision === 'Approved' ? 'Approved member KYC' : 'Rejected member KYC', 'users', id, { actor, status: decision, message: adminMessage }]
      );
    });

    return getForMember(id);
  }

  async function asset(assetId, { userId = null } = {}) {
    if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(String(assetId || ''))) {
      fail('Invalid KYC document ID', 400);
    }
    const row = userId
      ? (await db.query('SELECT name, mime_type, content FROM member_kyc_documents WHERE id=$1 AND user_id=$2', [assetId, numId(userId)])).rows[0]
      : (await db.query('SELECT name, mime_type, content FROM member_kyc_documents WHERE id=$1', [assetId])).rows[0];
    if (!row) fail('KYC document not found', 404);
    return row;
  }

  return { getForMember, submit, review, asset };
}
