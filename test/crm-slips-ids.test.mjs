import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {createDatabase,migrate} from '../src/database.mjs';
import {createRepository} from '../src/repository.mjs';
import {createCrmLeads} from '../src/crm-leads.mjs';
import {createMembers} from '../src/members.mjs';
import {createMemberAuth} from '../src/member-auth.mjs';
import {decodePaymentSlip,savePaymentSlip,replaceMemberPaymentSlip} from '../src/order-payment-slips.mjs';

test('CRM leads save Converted status, follow-up history, payment slips, and DLS member ID logins',async()=>{
  const admin=createDatabase(process.env.TEST_DATABASE_URL||process.env.DATABASE_URL);
  const name='dls_crm_slips_'+randomBytes(6).toString('hex');
  let db;
  try{
    await admin.query('CREATE DATABASE '+name);
    const url=new URL(process.env.TEST_DATABASE_URL||process.env.DATABASE_URL);
    url.pathname='/'+name;
    db=createDatabase(url.toString());
    await migrate(db);

    const repo=createRepository(db);
    const crm=createCrmLeads(db);
    const members=createMembers(db);
    const memberAuth=createMemberAuth(db);

    // 1. CRM lead Converted status & follow-up history
    const lead=await repo.save('leads',null,{name:'Lead Customer',email:'lead@example.test',phone:'9800000001',notes:'Inquiry',status:'New'});
    const updated=await crm.save(lead.id,{
      name:'Lead Customer',email:'lead@example.test',phone:'9800000001',notes:'Inquiry',
      status:'Converted',customerReview:'Ready to order',followupNote:'Sent catalog',followupOn:'2026-12-15',
      version:0,recordVersion:lead.version
    },'admin');
    assert.equal(updated.status,'Converted');
    assert.equal(updated.history.length,1);
    assert.equal(updated.history[0].note,'Sent catalog');

    // 2. Auto-assigned DLS member ID, reserved username guard, and login by memberId/phone
    const member=await repo.save('users',null,{name:'Member One',username:'member_one',email:'m1@example.test',phone:'+977 9800000011',status:'Active'});
    assert.match(member.memberId,/^DLS\d+$/);
    await assert.rejects(repo.save('users',null,{name:'Bad',username:'DLS999',email:'bad@example.test',status:'Active'}),e=>e.status===400);

    const legacy=await db.query("INSERT INTO records(kind,data) VALUES('users',$1) RETURNING id,version",[{name:'Legacy Member',email:'legacy@example.test',status:'Active'}]);
    await assert.rejects(members.update(legacy.rows[0].id,{
      version:legacy.rows[0].version,firstName:'Legacy',lastName:'Member',username:'DLS12345',
      email:'legacy@example.test',phone:'',country:'NP',address:'',city:'',state:'',postalCode:'',
      emailVerified:null,mobileVerified:null,kycStatus:'Unknown',notes:''
    }),e=>e.status===400);

    await members.action(member.id,'password',{password:'pass123',confirmation:'pass123'},'admin');
    const tokenById=await memberAuth.login({username:member.memberId,password:'pass123'},'127.0.0.1','test');
    assert.ok(tokenById);
    const tokenByPhone=await memberAuth.login({username:'9800000011',password:'pass123'},'127.0.0.1','test');
    assert.ok(tokenByPhone);

    // 3. Payment slip validation and upload
    const pdf=Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\n');
    const slip=decodePaymentSlip({name:'receipt.pdf',type:'application/pdf',data:pdf.toString('base64')});
    assert.equal(slip.name,'receipt.pdf');
    assert.throws(()=>decodePaymentSlip({name:'bad.pdf',type:'application/pdf',data:Buffer.from('not-a-pdf').toString('base64')}),e=>e.status===400);

    const product=await repo.save('products',null,{name:'Slip Product',category:'Wellness',price:100,bv:10,stock:5,status:'Active'});
    const order=await db.query("INSERT INTO records(kind,data) VALUES('orders',$1) RETURNING id",[{
      userId:member.id,customer:member.name,productId:product.id,quantity:1,amount:100,
      status:'Pending',paymentType:'bank',paymentStatus:'Pending'
    }]);
    await db.transaction(c=>savePaymentSlip(c,order.rows[0].id,slip));
    const replaced=await replaceMemberPaymentSlip(db,member.id,order.rows[0].id,{name:'receipt2.pdf',type:'application/pdf',data:pdf.toString('base64')});
    assert.equal(replaced.hasPaymentSlip,true);
  }finally{
    await db?.close();
    await admin.query('DROP DATABASE IF EXISTS '+name+' WITH (FORCE)');
    await admin.close();
  }
});
