(() => {
  const MAX_AMOUNT = 10000000000;
  const CHANNEL_LABELS = {
    retail: 'Website / Retail',
    quick: 'Quick Order',
    discount: 'Discount Panel',
    wholesale: 'Wholesale Panel'
  };

  const PROPOSAL_TYPES = [
    {
      key: 'dispatch',
      title: 'Dispatch Center',
      kicker: 'LOGISTICS & FULFILLMENT HUB',
      shortDesc: 'Authorized stock hub, order dispatch & per-unit fulfillment commission.',
      headline: 'Dispatch Center Partnership Proposal',
      defaultTerritory: 'Assigned Dispatch Service Zone',
      defaultUnits: 250,
      investmentNote: 'Working stock allocation and center setup deposit as per mutual agreement.',
      overview: 'Become an official Dispatch Center partner responsible for holding verified inventory, fulfilling member & retail orders across your assigned zone, and earning guaranteed per-unit dispatch commissions on every shipped product.',
      benefits: [
        'Guaranteed fixed NPR dispatch commission credited automatically on every dispatched product unit.',
        'Official authorization as a regional fulfillment & customer pickup center.',
        'Protected center wallet ledger with transparent balance, reserved funds and withdrawal history.',
        'Flexible payouts to Bank Account, Digital Wallet or Cash with verified receipt tracking.',
        'Steady recurring volume generated from both website orders and member network purchases.',
        'Eligible to combine center operations with personal product sharing and network growth.'
      ],
      features: [
        'Real-Time Center Inventory Portal (On-Hand, Reserved and Available stock)',
        'Challan-based Stock Transfers with quantity verification and printable bills',
        'Order Dispatch Workflow (Confirmed → Partially Dispatched → Dispatched → Delivered)',
        'Courier Tracking URL, Delivery Notes and Customer Pickup support',
        'Automated Dispatch Commission Ledger & Self-Service Withdrawal Requests',
        'Role-Scoped Dispatch Center Manager access with audit history'
      ]
    },
    {
      key: 'country',
      title: 'Country Coordinator',
      kicker: 'NATIONAL TERRITORY',
      shortDesc: 'Nationwide territory leadership & country-level per-unit commission.',
      headline: 'Country Coordinator Partnership Proposal',
      defaultTerritory: 'Nepal (Nationwide)',
      defaultUnits: 2000,
      investmentNote: 'National leadership qualification, strategic rollout plan and territory agreement.',
      overview: 'Lead nationwide market expansion as an official Country Coordinator. Earn country-level regional commissions across eligible product sales throughout the nation while mentoring Province, District and City Franchise leaders.',
      benefits: [
        'Nationwide per-unit Country Coordinator commission across eligible catalog sales.',
        'Exclusive national-level leadership recognition and territory assignment.',
        'Compounding income potential as new Province, District and City hubs launch.',
        'Zero inventory holding compulsion—earn directly from verified platform order volume.',
        'Additional income eligibility via Direct Affiliate Rank sales and Binary Network Step payouts.',
        'Direct coordination with central management on campaigns, launches and expansion.'
      ],
      features: [
        'Dedicated Regional Coordinator Portal scoped to the entire Country',
        'Live Territory Analytics: Total Members, Orders, Purchase Value and Business Volume (BV)',
        'Date-range & member search reporting for territory performance tracking',
        'Automatic Country Commission configuration on every product in the catalog',
        'Product Share Links & Sponsor Attribution for personal direct sales',
        'Unified Member Wallet Ledger with transparent payout settlements'
      ]
    },
    {
      key: 'province',
      title: 'Province Coordinator',
      kicker: 'PROVINCIAL TERRITORY',
      shortDesc: 'Province-wide coordination, partner onboarding & provincial override.',
      headline: 'Province Coordinator Partnership Proposal',
      defaultTerritory: 'Assigned Province (e.g., Bagmati Province)',
      defaultUnits: 1000,
      investmentNote: 'Provincial coordination commitment and territory activation criteria.',
      overview: 'Oversee and grow the business ecosystem across an entire province. As Province Coordinator, you support District Coordinators and City Franchises while earning a fixed provincial commission per product unit sold in your territory.',
      benefits: [
        'Dedicated per-unit Province Coordinator commission across provincial order volume.',
        'Exclusive single-assignee protection for your assigned province territory.',
        'Strong recurring income driven by active district teams and repeat consumer orders.',
        'Dual earning power: combine territorial overrides with personal network & rank income.',
        'Early leadership advantage to develop high-performing district and city hubs.',
        'Marketing, product training and operational backing from central headquarters.'
      ],
      features: [
        'Province-Scoped Regional Dashboard with member & order visibility',
        'Live Business Volume (BV) and Net Sales tracking by date range',
        'District & City expansion monitoring within your province',
        'Product-wise fixed provincial commission rates snapshot on checkout',
        'Member Network Binary Tree & Referral Team Management tools',
        'Instant Wallet Credits and Reward Points redemption benefits'
      ]
    },
    {
      key: 'district',
      title: 'District Coordinator',
      kicker: 'DISTRICT TERRITORY',
      shortDesc: 'District-level market leadership, team activation & unit commissions.',
      headline: 'District Coordinator Partnership Proposal',
      defaultTerritory: 'Assigned District (e.g., Kathmandu)',
      defaultUnits: 400,
      investmentNote: 'District activation target and local market development plan.',
      overview: 'Drive customer acquisition, member training and local brand presence across your assigned district. Earn consistent district-level commissions per unit sold alongside direct sales and network bonuses.',
      benefits: [
        'Fixed per-unit District Coordinator commission on eligible district product sales.',
        'Protected district territory assignment preventing internal overlap.',
        'Fast-growing local earnings as city franchises and active buyers multiply.',
        'Earn extra Direct Rank commissions when sharing products with customers.',
        'Qualify for Binary Network Step & Affiliate upline commissions and Rank Rewards.',
        'Low operational overhead with full digital order, payment and delivery infrastructure.'
      ],
      features: [
        'District Coordinator Report showing scoped members, orders and BV',
        'Member Registration, Referral Links & Binary Placement support',
        'Website, Quick Order, Discount Panel and Wholesale Panel product access',
        'Verified Bank, eSewa & Khalti checkout flows for local buyers',
        'Real-Time Wallet Ledger, Earnings Breakdown and Withdrawal Tracking',
        'Built-in CRM Lead & Support Ticket workflow for district prospects'
      ]
    },
    {
      key: 'city',
      title: 'City Franchise Coordinator',
      kicker: 'CITY / LOCAL FRANCHISE',
      shortDesc: 'Local franchise presence, community hub & city-level commissions.',
      headline: 'City Franchise Coordinator Partnership Proposal',
      defaultTerritory: 'Assigned City / Municipality',
      defaultUnits: 200,
      investmentNote: 'City franchise onboarding, local display kit and starter inventory option.',
      overview: 'Represent the brand locally as an authorized City Franchise Coordinator. Act as the trusted neighborhood touchpoint for product awareness, member onboarding and repeat purchases while earning per-unit city franchise commissions.',
      benefits: [
        'Guaranteed per-unit City Franchise commission on eligible city-level product sales.',
        'Exclusive city/municipality territory assignment for local brand representation.',
        'High repeat-purchase potential from wellness & everyday lifestyle essentials.',
        'Direct Rank Sales commission + Purchase/Sales Reward Points on shared orders.',
        'Optional synergy with Dispatch Center pickup services for higher unit margins.',
        'Step-by-step mentorship from District, Province and Head Office teams.'
      ],
      features: [
        'City-Scoped Performance Dashboard (Members, Orders, Sales & BV)',
        'Direct Product Share Links with automatic sponsor & rank commission attribution',
        'Discount Panel Reward Point redemption & promotional Coupon support',
        'Wholesale Slab Discounts for bulk local community orders',
        'Digital Product Catalog with MRP, features, videos and warranty info',
        'Transparent Wallet & Rank Matching Progress Tracker'
      ]
    }
  ];

  function safeLogoUrl(url) {
    if (typeof url !== 'string' || !url.trim()) return '/brand/logo.jpg';
    const trimmed = url.trim();
    if (/^\/(?:brand\/[a-z0-9._-]+|assets\/[a-f0-9-]{36}|media\/\d+\.img)$/i.test(trimmed)) return trimmed;
    try {
      const u = new URL(trimmed, location.origin);
      if (u.origin === location.origin && ['http:', 'https:'].includes(u.protocol)) return u.pathname + u.search;
    } catch {}
    return '/brand/logo.jpg';
  }

  function safePositiveOrZero(val) {
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }

  function toCents(value) {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.min(Math.round(n * 100), MAX_AMOUNT * 100);
  }

  function fromCents(cents) {
    return (Number(cents) || 0) / 100;
  }

  function round2(value) {
    return Math.round((Number(value) || 0) * 100) / 100;
  }

  function formatRs(value) {
    return 'Rs. ' + new Intl.NumberFormat('en-NP', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(Number(value) || 0);
  }

  function formatNum(value) {
    return new Intl.NumberFormat('en-NP', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(Number(value) || 0);
  }

  function formatPct(value) {
    return (Number(value) || 0).toFixed(2) + '%';
  }

  function channelUnitPrice(product, channel, quantity) {
    const base = channel === 'discount'
      ? (product.discountPrice ?? product.price)
      : channel === 'wholesale'
        ? (product.wholesalePrice ?? product.price)
        : product.price;
    const price = Number(base || 0);
    if (channel === 'wholesale' && Array.isArray(product.wholesaleSlabs)) {
      const slab = product.wholesaleSlabs.find(s => quantity >= s.fromQty && quantity <= s.toQty);
      if (slab) {
        const baseCents = BigInt(toCents(price));
        const keepBps = BigInt(Math.max(0, 10000 - Math.round(Number(slab.discountPercent || 0) * 100)));
        return Number((baseCents * keepBps + 5000n) / 10000n) / 100;
      }
    }
    return price;
  }

  function computeSaleBreakdown(input, ranks, rewardPointValue) {
    const qty = Math.max(1, Math.min(10000, Math.floor(Number(input.quantity) || 1)));
    const unitPriceCents = toCents(input.price);
    const subtotalCents = unitPriceCents * qty;
    const vatRateBps = Math.max(0, Math.min(10000, Math.round((Number(input.vatRate) || 0) * 100)));
    const vatIncluded = input.vatIncluded !== false;

    let taxableCents = subtotalCents;
    let vatCents = 0;
    let grossCents = subtotalCents;
    if (vatIncluded) {
      const denom = BigInt(10000 + vatRateBps);
      taxableCents = Number((BigInt(subtotalCents) * 10000n + denom / 2n) / denom);
      vatCents = subtotalCents - taxableCents;
      grossCents = subtotalCents;
    } else {
      vatCents = Number((BigInt(subtotalCents) * BigInt(vatRateBps) + 5000n) / 10000n);
      grossCents = subtotalCents + vatCents;
    }

    const bvPerUnitCents = toCents(input.bv);
    const totalBvCents = bvPerUnitCents * qty;
    const costCents = toCents(input.costPrice) * qty;

    const dispatchUnitCents = toCents(input.dispatchCommission);
    const dispatchTotalCents = dispatchUnitCents * qty;

    const reg = input.regionalCommissions || {};
    const countryUnitCents = toCents(reg.country);
    const provinceUnitCents = toCents(reg.province);
    const districtUnitCents = toCents(reg.district);
    const cityUnitCents = toCents(reg.city);
    const countryTotalCents = countryUnitCents * qty;
    const provinceTotalCents = provinceUnitCents * qty;
    const districtTotalCents = districtUnitCents * qty;
    const cityTotalCents = cityUnitCents * qty;
    const regionalTotalCents = countryTotalCents + provinceTotalCents + districtTotalCents + cityTotalCents;

    const rankBreakdown = ranks.map(r => {
      const found = (input.rankCommissions || []).find(x => Number(x.rankId) === Number(r.id));
      const unitCents = toCents(found?.amount ?? 0);
      return {
        rankId: Number(r.id),
        name: r.name,
        status: r.status,
        unitCents,
        totalCents: unitCents * qty
      };
    });

    let directRankTotalCents = 0;
    let selectedRankLabel = 'None / Self purchase';
    if (input.selectedRankMode === 'max') {
      const activeRanks = rankBreakdown.filter(r => r.status === 'Active');
      const pool = activeRanks.length ? activeRanks : rankBreakdown;
      const best = pool.reduce((a, b) => (b.totalCents > (a?.totalCents ?? -1) ? b : a), null);
      if (best && best.totalCents > 0) {
        directRankTotalCents = best.totalCents;
        selectedRankLabel = best.name + ' (Highest)';
      } else {
        selectedRankLabel = 'Highest active rank (Rs. 0)';
      }
    } else if (input.selectedRankMode && input.selectedRankMode !== 'none') {
      const picked = rankBreakdown.find(r => String(r.rankId) === String(input.selectedRankMode));
      if (picked) {
        directRankTotalCents = picked.totalCents;
        selectedRankLabel = picked.name;
      }
    }

    const net = input.network || {};
    const basis = net.basis === 'net_sales' ? 'net_sales' : 'bv';
    const bvPointValueCents = Math.max(1, toCents(net.bvPointValue ?? 1));
    const networkBaseCents = basis === 'bv'
      ? Number((BigInt(totalBvCents) * BigInt(bvPointValueCents)) / 100n)
      : taxableCents;
    const uplineDepth = Math.max(0, Math.min(1000, Math.floor(Number(net.uplineDepth) || 0)));
    const steps = Array.isArray(net.steps) ? net.steps : [];
    const affRateBps = Math.max(0, Math.min(10000, Math.round((Number(net.affiliateRate) || 0) * 100)));

    let stepTotalCents = 0;
    let affiliateTotalCents = 0;
    const stepRows = [];
    if (net.stepEnabled && networkBaseCents > 0 && uplineDepth > 0) {
      const limit = Math.min(steps.length, uplineDepth);
      for (let i = 0; i < limit; i++) {
        const rate = Math.max(0, Math.min(100, Number(steps[i]?.rate || 0)));
        const rateBps = Math.round(rate * 100);
        const stepCents = Number((BigInt(networkBaseCents) * BigInt(rateBps)) / 10000n);
        let affPerAncestorCents = 0;
        const ancestorsAbove = Math.max(0, uplineDepth - (i + 1));
        let affRowTotalCents = 0;
        if (net.affiliateEnabled && stepCents > 0 && affRateBps > 0 && ancestorsAbove > 0) {
          affPerAncestorCents = Number((BigInt(stepCents) * BigInt(affRateBps)) / 10000n);
          affRowTotalCents = affPerAncestorCents * ancestorsAbove;
        }
        stepTotalCents += stepCents;
        affiliateTotalCents += affRowTotalCents;
        stepRows.push({
          level: i + 1,
          rate,
          stepCents,
          affPerAncestorCents,
          ancestorsAbove,
          affRowTotalCents
        });
      }
    }
    const networkTotalCents = stepTotalCents + affiliateTotalCents;

    const rewardsEnabled = input.rewardsEnabled === true;
    const purchasePts = rewardsEnabled ? round2((Number(input.purchaseRewardPoints) || 0) * qty) : 0;
    const salesPts = rewardsEnabled ? round2((Number(input.salesRewardPoints) || 0) * qty) : 0;
    const totalPts = round2(purchasePts + salesPts);
    const pointVal = Math.max(0, Number(rewardPointValue) || 0);
    const purchasePtsValueCents = toCents(purchasePts * pointVal);
    const salesPtsValueCents = toCents(salesPts * pointVal);
    const totalRewardsValueCents = purchasePtsValueCents + salesPtsValueCents;

    const totalCashCommCents = dispatchTotalCents + regionalTotalCents + directRankTotalCents + networkTotalCents;
    const totalWithRewardsCents = totalCashCommCents + totalRewardsValueCents;
    const netRemainingCents = taxableCents - totalCashCommCents;
    const grossRemainingCents = grossCents - totalCashCommCents;
    const profitAfterCostCents = taxableCents - totalCashCommCents - costCents;

    const pctOfNet = cents => (taxableCents > 0 ? (cents / taxableCents) * 100 : 0);

    return {
      qty,
      unitPriceCents,
      subtotalCents,
      taxableCents,
      vatCents,
      grossCents,
      vatRate: Number(input.vatRate) || 0,
      vatIncluded,
      totalBv: fromCents(totalBvCents),
      costCents,
      dispatchUnitCents,
      dispatchTotalCents,
      countryUnitCents,
      provinceUnitCents,
      districtUnitCents,
      cityUnitCents,
      countryTotalCents,
      provinceTotalCents,
      districtTotalCents,
      cityTotalCents,
      regionalTotalCents,
      rankBreakdown,
      directRankTotalCents,
      selectedRankLabel,
      networkBaseCents,
      basis,
      stepTotalCents,
      affiliateTotalCents,
      networkTotalCents,
      stepRows,
      rewardsEnabled,
      purchasePts,
      salesPts,
      totalPts,
      pointVal,
      purchasePtsValueCents,
      salesPtsValueCents,
      totalRewardsValueCents,
      totalCashCommCents,
      totalWithRewardsCents,
      netRemainingCents,
      grossRemainingCents,
      profitAfterCostCents,
      commPctOfNet: pctOfNet(totalCashCommCents),
      pctOfNet
    };
  }

  function buildProductDraft(product, channel, quantity, ranks, networkPolicy, pointValue, selectedRankMode = 'max', simulateNetwork = null) {
    const qty = Math.max(1, Math.min(10000, Math.floor(Number(quantity) || 1)));
    const netData = networkPolicy?.data || {};
    const stepOn = simulateNetwork === null ? Boolean(netData.stepEnabled) : Boolean(simulateNetwork);
    const affOn = simulateNetwork === null
      ? Boolean(netData.affiliateEnabled)
      : (Boolean(simulateNetwork) && Number(netData.affiliateRate || 0) > 0);
    const rankMap = new Map((product?.rankCommissions || []).map(r => [Number(r.rankId), Number(r.amount || 0)]));
    return {
      productId: product ? Number(product.id) : null,
      name: product ? product.name : 'Manual Custom Product',
      channel,
      quantity: qty,
      price: product ? channelUnitPrice(product, channel, qty) : 1000,
      originalPrice: product ? Number(product.originalPrice ?? product.price ?? 0) : 1000,
      costPrice: 0,
      bv: product ? Number(product.bv || 0) : 500,
      vatRate: product ? Number(product.vatRate ?? 13) : 13,
      vatIncluded: product ? product.vatIncluded !== false : true,
      dispatchCommission: product ? Number(product.dispatchCommission || 0) : 0,
      regionalCommissions: {
        country: Number(product?.regionalCommissions?.country || 0),
        province: Number(product?.regionalCommissions?.province || 0),
        district: Number(product?.regionalCommissions?.district || 0),
        city: Number(product?.regionalCommissions?.city || 0)
      },
      rankCommissions: ranks.map(r => ({ rankId: Number(r.id), amount: rankMap.get(Number(r.id)) ?? 0 })),
      selectedRankMode,
      rewardsEnabled: product ? Boolean(product.rewardsEnabled) : false,
      purchaseRewardPoints: product && product.rewardsEnabled ? Number(product.purchaseRewardPoints || 0) : 0,
      salesRewardPoints: product && product.rewardsEnabled ? Number(product.salesRewardPoints || 0) : 0,
      pointValue: Number(pointValue || 1),
      network: {
        stepEnabled: stepOn,
        affiliateEnabled: affOn,
        basis: netData.basis === 'net_sales' ? 'net_sales' : 'bv',
        bvPointValue: Number(netData.bvPointValue || 1),
        uplineDepth: Math.max(5, Array.isArray(netData.steps) ? netData.steps.length : 5),
        affiliateRate: Number(netData.affiliateRate || 0),
        steps: Array.isArray(netData.steps) && netData.steps.length
          ? netData.steps.map(s => ({ rate: Number(s.rate || 0) }))
          : [{ rate: 0 }]
      }
    };
  }

  window.mountCommissionCalculation = async ({ main, api, esc, money, toast }) => {
    let data = await api('commission-calculation');
    let tab = 'single';

    // Tab 1 state
    let singleProductId = data.products[0]?.id ? String(data.products[0].id) : '';
    let singleSearch = '';
    let singleDraft = buildProductDraft(
      data.products[0] || null,
      'retail',
      1,
      data.ranks,
      data.networkPolicy,
      data.rewardRedemption?.pointValue ?? 1,
      'max'
    );

    // Tab 2 (Excel) state
    let sheetSearch = '';
    let sheetCategory = '';
    let sheetStatus = '';
    let sheetChannel = 'retail';
    let sheetRankMode = 'max';
    let sheetNetworkMode = 'live';
    let sheetUplineDepth = Math.max(5, data.networkPolicy?.data?.steps?.length || 5);
    let sheetEdits = new Map(); // productId -> partial overrides

    // Tab 3 (Proposal) state
    const brandInit = data.branding || {};
    let proposalRole = 'dispatch';
    const currentDateLabel = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Kathmandu'
    });
    let proposalState = {
      partnerName: 'Authorized Partner / Applicant',
      partnerContact: '',
      territory: PROPOSAL_TYPES[0].defaultTerritory,
      referenceNo: 'DLS-PROP-' + new Date().getFullYear() + '-01',
      proposalDate: currentDateLabel,
      monthlyUnits: PROPOSAL_TYPES[0].defaultUnits,
      customRatePerUnit: '',
      investmentNote: PROPOSAL_TYPES[0].investmentNote,
      customNotes: 'All commissions are calculated as per official company product configurations and settled upon verified payment and order dispatch.',
      companyName: brandInit.siteName || 'Dynamic Life Success',
      companyTagline: brandInit.tagline || 'Products, people and shared progress.',
      companyPhone: brandInit.phone || '',
      companyEmail: brandInit.email || '',
      companyAddress: brandInit.address || '',
      showAllProducts: true,
      productSort: 'id-asc'
    };

    function renderShell() {
      const liveNet = data.networkPolicy?.data || {};
      document.body.classList.toggle('cc-print-proposal', tab === 'proposal');
      main.innerHTML = `
        <div class="page-heading">
          <div>
            <span class="eyebrow">FINANCE &amp; DISTRIBUTION SIMULATOR</span>
            <h1>Commission Calculation</h1>
            <p>Check exact commission distribution on a single sale, review all products in an Excel-style sheet, or generate ready-to-present partner proposals.</p>
          </div>
          <div class="actions">
            <span class="commission-policy-version">Network Policy v${esc(data.networkPolicy?.version ?? 1)} · ${liveNet.stepEnabled ? 'Step ON' : 'Step OFF'}${liveNet.affiliateEnabled ? ' · Affiliate ON' : ''}</span>
            <button type="button" class="button" id="cc-refresh">↻ Refresh Data</button>
          </div>
        </div>
        <nav class="cms-tabs" aria-label="Commission calculation views">
          <button type="button" data-cc-tab="single" aria-selected="${tab === 'single'}">Single Sale &amp; Manual Calculator</button>
          <button type="button" data-cc-tab="sheet" aria-selected="${tab === 'sheet'}">All Products Sheet (Excel View)</button>
          <button type="button" data-cc-tab="proposal" aria-selected="${tab === 'proposal'}">Proposal</button>
        </nav>
        <div id="cc-body"></div>
      `;

      main.querySelectorAll('[data-cc-tab]').forEach(btn => {
        btn.onclick = () => {
          tab = btn.dataset.ccTab;
          renderShell();
        };
      });

      main.querySelector('#cc-refresh').onclick = async () => {
        const btn = main.querySelector('#cc-refresh');
        btn.disabled = true;
        try {
          const prevBrand = data.branding || {};
          data = await api('commission-calculation');
          const nextBrand = data.branding || {};
          if (proposalState.companyName === (prevBrand.siteName || 'Dynamic Life Success')) proposalState.companyName = nextBrand.siteName || 'Dynamic Life Success';
          if (proposalState.companyTagline === (prevBrand.tagline || 'Products, people and shared progress.')) proposalState.companyTagline = nextBrand.tagline || 'Products, people and shared progress.';
          if (proposalState.companyPhone === (prevBrand.phone || '')) proposalState.companyPhone = nextBrand.phone || '';
          if (proposalState.companyEmail === (prevBrand.email || '')) proposalState.companyEmail = nextBrand.email || '';
          if (proposalState.companyAddress === (prevBrand.address || '')) proposalState.companyAddress = nextBrand.address || '';
          toast('Products and commission policy refreshed');
          renderShell();
        } catch (err) {
          toast(err.message || 'Unable to refresh data');
          btn.disabled = false;
        }
      };

      const body = main.querySelector('#cc-body');
      if (tab === 'sheet') {
        renderSheetTab(body);
      } else if (tab === 'proposal') {
        renderProposalTab(body);
      } else {
        renderSingleTab(body);
      }
    }

    function renderSingleTab(container) {
      const products = data.products || [];
      const ranks = data.ranks || [];
      const liveNet = data.networkPolicy?.data || {};
      const q = singleSearch.trim().toLowerCase();
      const filteredProducts = q
        ? products.filter(p => (p.name || '').toLowerCase().includes(q) || (p.category || '').toLowerCase().includes(q) || String(p.id) === q)
        : products;

      container.innerHTML = `
        <section class="panel cc-toolbar-panel">
          <div class="cc-top-controls">
            <label class="cc-search-field">Filter product list
              <input type="search" id="cc-product-filter" value="${esc(singleSearch)}" placeholder="Type product name or ID…">
            </label>
            <label class="cc-product-select-field">Select product (or Custom Manual)
              <select id="cc-product-select">
                <option value="" ${singleProductId === '' ? 'selected' : ''}>— Manual Custom Entry —</option>
                ${filteredProducts.map(p => `<option value="${p.id}" ${String(p.id) === String(singleProductId) ? 'selected' : ''}>#${p.id} · ${esc(p.name)} (${formatRs(channelUnitPrice(p, singleDraft.channel, singleDraft.quantity))} · BV ${formatNum(p.bv)})</option>`).join('')}
              </select>
            </label>
            <label>Sales channel
              <select id="cc-channel">
                ${Object.entries(CHANNEL_LABELS).map(([k, label]) => `<option value="${k}" ${singleDraft.channel === k ? 'selected' : ''}>${esc(label)}</option>`).join('')}
              </select>
            </label>
            <label>Seller / Referrer rank
              <select id="cc-seller-rank">
                <option value="max" ${singleDraft.selectedRankMode === 'max' ? 'selected' : ''}>Highest Active Rank</option>
                <option value="none" ${singleDraft.selectedRankMode === 'none' ? 'selected' : ''}>None / Self Purchase</option>
                ${ranks.map(r => `<option value="${r.id}" ${String(singleDraft.selectedRankMode) === String(r.id) ? 'selected' : ''}>${esc(r.name)}${r.status !== 'Active' ? ' (Inactive)' : ''}</option>`).join('')}
              </select>
            </label>
            <div class="cc-top-actions">
              <button type="button" class="button" id="cc-reset-product">Reset to Product</button>
              <button type="button" class="button" id="cc-clear-manual">Manual Blank</button>
            </div>
          </div>
        </section>

        <div class="cc-workspace-grid">
          <section class="panel cc-inputs-panel">
            <div class="section-head">
              <div>
                <span class="panel-kicker">MANUAL SIMULATION INPUTS</span>
                <h2 id="cc-draft-title">${esc(singleDraft.name)}</h2>
              </div>
              <span class="badge ${singleProductId ? 'good' : 'pending'}">${singleProductId ? 'Product #' + esc(singleProductId) : 'Manual Mode'}</span>
            </div>

            <div class="cc-form-body">
              <div class="cc-input-group">
                <h3>1. Price, VAT &amp; Quantity</h3>
                <div class="form-grid">
                  <label>Quantity
                    <input type="number" data-field="quantity" min="1" max="10000" step="1" value="${esc(singleDraft.quantity)}">
                  </label>
                  <label>Selling Price / unit (Rs.)
                    <input type="number" data-field="price" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.price)}">
                  </label>
                  <label>Product Cost / unit (Optional Rs.)
                    <input type="number" data-field="costPrice" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.costPrice)}">
                  </label>
                  <label>BV Points / unit
                    <input type="number" data-field="bv" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.bv)}">
                  </label>
                  <label>VAT Rate (%)
                    <input type="number" data-field="vatRate" min="0" max="100" step="0.01" value="${esc(singleDraft.vatRate)}">
                  </label>
                  <label class="toggle-field cc-inline-toggle">
                    <input type="checkbox" role="switch" data-field="vatIncluded" ${singleDraft.vatIncluded ? 'checked' : ''}>
                    <span>VAT included in price</span>
                  </label>
                </div>
              </div>

              <div class="cc-input-group">
                <h3>2. Dispatch &amp; Regional Commissions (Rs. / unit)</h3>
                <div class="form-grid">
                  <label>Dispatch Center / unit
                    <input type="number" data-field="dispatchCommission" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.dispatchCommission)}">
                  </label>
                  <label>Country Coordinator / unit
                    <input type="number" data-region="country" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.regionalCommissions.country)}">
                  </label>
                  <label>Province Coordinator / unit
                    <input type="number" data-region="province" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.regionalCommissions.province)}">
                  </label>
                  <label>District Coordinator / unit
                    <input type="number" data-region="district" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.regionalCommissions.district)}">
                  </label>
                  <label>City Franchise / unit
                    <input type="number" data-region="city" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.regionalCommissions.city)}">
                  </label>
                </div>
              </div>

              <div class="cc-input-group">
                <h3>3. Rank-Based Direct Commission (Rs. / unit)</h3>
                <div class="form-grid">
                  ${ranks.map(r => {
                    const amt = singleDraft.rankCommissions.find(x => Number(x.rankId) === Number(r.id))?.amount ?? 0;
                    return `<label>${esc(r.name)}
                      <input type="number" data-rank-amount="${r.id}" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(amt)}">
                    </label>`;
                  }).join('') || '<p class="muted">No affiliate ranks configured.</p>'}
                </div>
              </div>

              <div class="cc-input-group">
                <div class="cc-group-head">
                  <h3>4. Network Upline Commissions (Step &amp; Affiliate)</h3>
                  ${!liveNet.stepEnabled ? '<button type="button" class="button" id="cc-enable-sim-network">Simulate Network ON</button>' : ''}
                </div>
                <div class="form-grid">
                  <label class="toggle-field cc-inline-toggle">
                    <input type="checkbox" role="switch" data-net="stepEnabled" ${singleDraft.network.stepEnabled ? 'checked' : ''}>
                    <span>Step Commission ON</span>
                  </label>
                  <label class="toggle-field cc-inline-toggle">
                    <input type="checkbox" role="switch" data-net="affiliateEnabled" ${singleDraft.network.affiliateEnabled ? 'checked' : ''}>
                    <span>Affiliate Commission ON</span>
                  </label>
                  <label>Calculation Basis
                    <select data-net="basis">
                      <option value="bv" ${singleDraft.network.basis === 'bv' ? 'selected' : ''}>Product BV × Point Value</option>
                      <option value="net_sales" ${singleDraft.network.basis === 'net_sales' ? 'selected' : ''}>Net Sales (Excl. VAT)</option>
                    </select>
                  </label>
                  <label>BV Point Value (Rs. / BV)
                    <input type="number" data-net="bvPointValue" min="0.01" max="1000000" step="0.01" value="${esc(singleDraft.network.bvPointValue)}">
                  </label>
                  <label>Upline Chain Depth
                    <input type="number" data-net="uplineDepth" min="0" max="1000" step="1" value="${esc(singleDraft.network.uplineDepth)}">
                  </label>
                  <label>Affiliate Rate (% of Step)
                    <input type="number" data-net="affiliateRate" min="0" max="100" step="0.01" value="${esc(singleDraft.network.affiliateRate)}">
                  </label>
                </div>
                <div class="cc-steps-editor">
                  <div class="cc-steps-head">
                    <span>Step Percentages (Level 1 = Direct Binary Parent)</span>
                    <button type="button" class="button" id="cc-add-step">+ Add Step</button>
                  </div>
                  <div id="cc-steps-list" class="cc-steps-list"></div>
                </div>
              </div>

              <div class="cc-input-group">
                <h3>5. Reward Points</h3>
                <div class="form-grid">
                  <label class="toggle-field cc-inline-toggle">
                    <input type="checkbox" role="switch" data-field="rewardsEnabled" ${singleDraft.rewardsEnabled ? 'checked' : ''}>
                    <span>Reward Points Enabled</span>
                  </label>
                  <label>1 Reward Point Value (Rs.)
                    <input type="number" data-field="pointValue" min="0" max="1000" step="0.01" value="${esc(singleDraft.pointValue)}">
                  </label>
                  <label>Purchase Reward Points / unit
                    <input type="number" data-field="purchaseRewardPoints" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.purchaseRewardPoints)}">
                  </label>
                  <label>Sales Referral Points / unit
                    <input type="number" data-field="salesRewardPoints" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(singleDraft.salesRewardPoints)}">
                  </label>
                </div>
              </div>
            </div>
          </section>

          <section class="panel cc-results-panel">
            <div class="section-head">
              <div>
                <span class="panel-kicker">LIVE SALE BREAKDOWN</span>
                <h2>Where Commissions Go</h2>
              </div>
              <button type="button" class="button" id="cc-export-single">↓ Export Breakdown CSV</button>
            </div>
            <div id="cc-single-output"></div>
          </section>
        </div>
      `;

      const stepsList = container.querySelector('#cc-steps-list');
      function renderStepInputs() {
        stepsList.innerHTML = singleDraft.network.steps.map((s, idx) => `
          <div class="cc-step-chip">
            <span>Step ${idx + 1}</span>
            <input type="number" data-step-idx="${idx}" min="0" max="100" step="0.01" value="${esc(s.rate)}" aria-label="Step ${idx + 1} percentage">
            <span>%</span>
            ${singleDraft.network.steps.length > 1 ? `<button type="button" class="icon-button" data-remove-step="${idx}" aria-label="Remove step ${idx + 1}">×</button>` : ''}
          </div>
        `).join('');

        stepsList.querySelectorAll('[data-step-idx]').forEach(inp => {
          inp.oninput = () => {
            const i = Number(inp.dataset.stepIdx);
            singleDraft.network.steps[i].rate = Math.max(0, Math.min(100, Number(inp.value) || 0));
            renderSingleOutput();
          };
        });
        stepsList.querySelectorAll('[data-remove-step]').forEach(btn => {
          btn.onclick = () => {
            if (singleDraft.network.steps.length <= 1) return;
            singleDraft.network.steps.splice(Number(btn.dataset.removeStep), 1);
            renderStepInputs();
            renderSingleOutput();
          };
        });
      }

      function renderSingleOutput() {
        const res = computeSaleBreakdown(singleDraft, ranks, singleDraft.pointValue);
        const out = container.querySelector('#cc-single-output');
        const netSales = fromCents(res.taxableCents);
        const grossTotal = fromCents(res.grossCents);
        const vatAmt = fromCents(res.vatCents);
        const totalCash = fromCents(res.totalCashCommCents);
        const remaining = fromCents(res.netRemainingCents);
        const rewardsRs = fromCents(res.totalRewardsValueCents);
        const profitRs = fromCents(res.profitAfterCostCents);

        // Build proportional SVG bar segments (based on Net Sales if positive)
        const segments = [
          { label: 'Dispatch', cents: res.dispatchTotalCents, color: '#0ea5e9' },
          { label: 'Regional', cents: res.regionalTotalCents, color: '#8b5cf6' },
          { label: 'Direct Rank', cents: res.directRankTotalCents, color: '#f59e0b' },
          { label: 'Network Step', cents: res.stepTotalCents, color: '#10b981' },
          { label: 'Network Affiliate', cents: res.affiliateTotalCents, color: '#059669' },
          { label: 'Remaining Net', cents: Math.max(0, res.netRemainingCents), color: '#183253' }
        ];
        const totalBarCents = segments.reduce((n, s) => n + s.cents, 0) || 1;
        let cursorX = 0;
        const barRects = segments.map(seg => {
          const w = (seg.cents / totalBarCents) * 1000;
          const rect = w > 0.5 ? `<rect x="${cursorX.toFixed(2)}" y="0" width="${w.toFixed(2)}" height="22" fill="${seg.color}"><title>${esc(seg.label)}: ${esc(formatRs(fromCents(seg.cents)))}</title></rect>` : '';
          cursorX += w;
          return rect;
        }).join('');

        const rows = [
          {
            group: 'Tax',
            name: 'VAT (' + res.vatRate + '% ' + (res.vatIncluded ? 'included' : 'added') + ')',
            basis: res.vatIncluded ? 'Extracted from gross' : 'Added on net',
            perUnit: fromCents(res.vatCents) / res.qty,
            total: vatAmt,
            pct: res.pctOfNet(res.vatCents),
            cls: 'cc-row-muted'
          },
          {
            group: 'Operations',
            name: 'Dispatch Center Commission',
            basis: 'Fixed / unit',
            perUnit: fromCents(res.dispatchUnitCents),
            total: fromCents(res.dispatchTotalCents),
            pct: res.pctOfNet(res.dispatchTotalCents)
          },
          {
            group: 'Regional',
            name: 'Country Coordinator / Franchise',
            basis: 'Fixed / unit',
            perUnit: fromCents(res.countryUnitCents),
            total: fromCents(res.countryTotalCents),
            pct: res.pctOfNet(res.countryTotalCents)
          },
          {
            group: 'Regional',
            name: 'Province Coordinator / Franchise',
            basis: 'Fixed / unit',
            perUnit: fromCents(res.provinceUnitCents),
            total: fromCents(res.provinceTotalCents),
            pct: res.pctOfNet(res.provinceTotalCents)
          },
          {
            group: 'Regional',
            name: 'District Coordinator / Franchise',
            basis: 'Fixed / unit',
            perUnit: fromCents(res.districtUnitCents),
            total: fromCents(res.districtTotalCents),
            pct: res.pctOfNet(res.districtTotalCents)
          },
          {
            group: 'Regional',
            name: 'City Franchise Partner',
            basis: 'Fixed / unit',
            perUnit: fromCents(res.cityUnitCents),
            total: fromCents(res.cityTotalCents),
            pct: res.pctOfNet(res.cityTotalCents)
          },
          {
            group: 'Direct Sales',
            name: 'Affiliate Rank Direct (' + res.selectedRankLabel + ')',
            basis: 'Fixed / unit',
            perUnit: fromCents(res.directRankTotalCents) / res.qty,
            total: fromCents(res.directRankTotalCents),
            pct: res.pctOfNet(res.directRankTotalCents)
          },
          {
            group: 'Network',
            name: 'Step Commission (' + (singleDraft.network.stepEnabled ? res.stepRows.length + ' levels' : 'OFF') + ')',
            basis: (res.basis === 'bv' ? 'BV × ' + formatRs(singleDraft.network.bvPointValue) : 'Net Sales') + ' · Base ' + formatRs(fromCents(res.networkBaseCents)),
            perUnit: fromCents(res.stepTotalCents) / res.qty,
            total: fromCents(res.stepTotalCents),
            pct: res.pctOfNet(res.stepTotalCents)
          },
          {
            group: 'Network',
            name: 'Affiliate Upline Commission (' + (singleDraft.network.affiliateEnabled ? singleDraft.network.affiliateRate + '% of Step' : 'OFF') + ')',
            basis: 'Flat % per ancestor above Step',
            perUnit: fromCents(res.affiliateTotalCents) / res.qty,
            total: fromCents(res.affiliateTotalCents),
            pct: res.pctOfNet(res.affiliateTotalCents)
          }
        ];

        out.innerHTML = `
          <div class="cc-kpi-grid">
            <div class="cc-kpi">
              <small>Gross Sale (Incl. VAT)</small>
              <strong>${formatRs(grossTotal)}</strong>
              <span>Net: ${formatRs(netSales)} · VAT: ${formatRs(vatAmt)}</span>
            </div>
            <div class="cc-kpi cc-kpi-accent">
              <small>Total Cash Commissions</small>
              <strong>${formatRs(totalCash)}</strong>
              <span>${formatPct(res.commPctOfNet)} of Net Sales</span>
            </div>
            <div class="cc-kpi ${res.netRemainingCents < 0 ? 'cc-kpi-danger' : 'cc-kpi-good'}">
              <small>Remaining After Commissions</small>
              <strong>${formatRs(remaining)}</strong>
              <span>${res.costCents > 0 ? 'After Cost Profit: ' + formatRs(profitRs) : formatPct(res.pctOfNet(res.netRemainingCents)) + ' of Net Sales'}</span>
            </div>
            <div class="cc-kpi">
              <small>Reward Points Value</small>
              <strong>${formatNum(res.totalPts)} pts</strong>
              <span>Worth ${formatRs(rewardsRs)} (@ ${formatRs(res.pointVal)}/pt)</span>
            </div>
          </div>

          <div class="cc-bar-box">
            <div class="cc-bar-head">
              <strong>Net Sales Distribution Share (${formatRs(netSales)})</strong>
              ${res.netRemainingCents < 0 ? '<span class="badge bad">Over-allocated by ' + formatRs(Math.abs(remaining)) + '</span>' : '<span class="badge good">Balanced</span>'}
            </div>
            <svg class="cc-bar-svg" viewBox="0 0 1000 22" preserveAspectRatio="none" role="img" aria-label="Commission distribution breakdown bar">
              ${barRects}
            </svg>
            <div class="cc-legend">
              ${segments.map(s => `<span><i class="cc-dot cc-dot-${s.label.toLowerCase().replace(/[^a-z]+/g, '-')}"></i>${esc(s.label)}: ${formatRs(fromCents(s.cents))}</span>`).join('')}
            </div>
          </div>

          <div class="table-scroll">
            <table class="cc-breakdown-table">
              <thead>
                <tr>
                  <th>Bucket</th>
                  <th>Distribution Recipient / Field</th>
                  <th>Basis</th>
                  <th>Per Unit</th>
                  <th>Total (×${res.qty})</th>
                  <th>% of Net</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr class="${r.cls || ''}">
                    <td><span class="badge">${esc(r.group)}</span></td>
                    <td><strong>${esc(r.name)}</strong></td>
                    <td class="muted">${esc(r.basis)}</td>
                    <td class="cc-num">${formatRs(r.perUnit)}</td>
                    <td class="cc-num"><strong>${formatRs(r.total)}</strong></td>
                    <td class="cc-num">${formatPct(r.pct)}</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot>
                <tr class="cc-total-row">
                  <td colspan="3"><strong>Total Cash Commission Distributed</strong></td>
                  <td class="cc-num"><strong>${formatRs(totalCash / res.qty)}</strong></td>
                  <td class="cc-num"><strong>${formatRs(totalCash)}</strong></td>
                  <td class="cc-num"><strong>${formatPct(res.commPctOfNet)}</strong></td>
                </tr>
                <tr class="cc-remaining-row">
                  <td colspan="3"><strong>Company Remaining (Net Sales − Cash Commissions)</strong></td>
                  <td class="cc-num"><strong>${formatRs(remaining / res.qty)}</strong></td>
                  <td class="cc-num"><strong>${formatRs(remaining)}</strong></td>
                  <td class="cc-num"><strong>${formatPct(res.pctOfNet(res.netRemainingCents))}</strong></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="cc-sub-panels">
            <div class="cc-sub-card">
              <h3>Reward Points (Separate Non-Cash Balance)</h3>
              <p class="muted">${res.rewardsEnabled ? 'Earned when order is Paid and Delivered.' : 'Currently OFF for this simulation (enable toggle on left to preview).'}</p>
              <div class="table-scroll">
                <table>
                  <thead><tr><th>Reward Type</th><th>Points</th><th>Rs. Value</th></tr></thead>
                  <tbody>
                    <tr><td>Buyer Purchase Points</td><td class="cc-num">${formatNum(res.purchasePts)} pts</td><td class="cc-num">${formatRs(fromCents(res.purchasePtsValueCents))}</td></tr>
                    <tr><td>Referrer / Sharer Sales Points</td><td class="cc-num">${formatNum(res.salesPts)} pts</td><td class="cc-num">${formatRs(fromCents(res.salesPtsValueCents))}</td></tr>
                    <tr class="cc-total-row"><td><strong>Total Cash + Reward Value</strong></td><td class="cc-num"><strong>${formatNum(res.totalPts)} pts</strong></td><td class="cc-num"><strong>${formatRs(fromCents(res.totalWithRewardsCents))}</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="cc-sub-card">
              <h3>Affiliate Rank Payout Comparison</h3>
              <p class="muted">Only one rank commission pays per sale (based on the referrer's rank).</p>
              <div class="table-scroll">
                <table>
                  <thead><tr><th>Affiliate Rank</th><th>Per Unit</th><th>Total (×${res.qty})</th><th>Total Comm. If This Rank</th></tr></thead>
                  <tbody>
                    ${res.rankBreakdown.map(rb => {
                      const rankTotal = fromCents(rb.totalCents);
                      const hypotheticalCash = fromCents(res.dispatchTotalCents + res.regionalTotalCents + res.networkTotalCents + rb.totalCents);
                      return `<tr>
                        <td><strong>${esc(rb.name)}</strong>${rb.status !== 'Active' ? ' <small class="muted">(Inactive)</small>' : ''}</td>
                        <td class="cc-num">${formatRs(fromCents(rb.unitCents))}</td>
                        <td class="cc-num">${formatRs(rankTotal)}</td>
                        <td class="cc-num">${formatRs(hypotheticalCash)}</td>
                      </tr>`;
                    }).join('') || '<tr><td colspan="4" class="muted">No affiliate ranks configured.</td></tr>'}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="cc-sub-card">
            <h3>Network Upline Step-by-Step Breakdown</h3>
            ${res.stepRows.length ? `
              <div class="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Step</th>
                      <th>Step %</th>
                      <th>Step Recipient Gets</th>
                      <th>Affiliate / Ancestor</th>
                      <th>Ancestors Above</th>
                      <th>Total Affiliate Paid</th>
                      <th>Step + Affiliate Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${res.stepRows.map(sr => `
                      <tr>
                        <td>Step ${sr.level}</td>
                        <td class="cc-num">${sr.rate.toFixed(2)}%</td>
                        <td class="cc-num">${formatRs(fromCents(sr.stepCents))}</td>
                        <td class="cc-num">${formatRs(fromCents(sr.affPerAncestorCents))}</td>
                        <td class="cc-num">${sr.ancestorsAbove}</td>
                        <td class="cc-num">${formatRs(fromCents(sr.affRowTotalCents))}</td>
                        <td class="cc-num"><strong>${formatRs(fromCents(sr.stepCents + sr.affRowTotalCents))}</strong></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            ` : '<p class="muted">No network payouts for the current switches/depth (turn Step Commission ON and set Upline Depth &gt; 0 to preview).</p>'}
          </div>
        `;

        const exportBtn = container.querySelector('#cc-export-single');
        if (exportBtn) {
          exportBtn.onclick = () => {
            const csvRows = [
              { Item: singleDraft.name, Channel: CHANNEL_LABELS[singleDraft.channel], Quantity: res.qty, Bucket: 'Summary', Field: 'Gross Sale (Incl. VAT)', PerUnit: (grossTotal / res.qty).toFixed(2), Total: grossTotal.toFixed(2), PercentOfNet: res.pctOfNet(res.grossCents).toFixed(2) },
              { Item: singleDraft.name, Channel: CHANNEL_LABELS[singleDraft.channel], Quantity: res.qty, Bucket: 'Summary', Field: 'Net Sales (Excl. VAT)', PerUnit: (netSales / res.qty).toFixed(2), Total: netSales.toFixed(2), PercentOfNet: '100.00' },
              ...rows.map(r => ({
                Item: singleDraft.name,
                Channel: CHANNEL_LABELS[singleDraft.channel],
                Quantity: res.qty,
                Bucket: r.group,
                Field: r.name,
                PerUnit: r.perUnit.toFixed(2),
                Total: r.total.toFixed(2),
                PercentOfNet: r.pct.toFixed(2)
              })),
              { Item: singleDraft.name, Channel: CHANNEL_LABELS[singleDraft.channel], Quantity: res.qty, Bucket: 'Total', Field: 'Total Cash Commission', PerUnit: (totalCash / res.qty).toFixed(2), Total: totalCash.toFixed(2), PercentOfNet: res.commPctOfNet.toFixed(2) },
              { Item: singleDraft.name, Channel: CHANNEL_LABELS[singleDraft.channel], Quantity: res.qty, Bucket: 'Total', Field: 'Remaining Net Sales', PerUnit: (remaining / res.qty).toFixed(2), Total: remaining.toFixed(2), PercentOfNet: res.pctOfNet(res.netRemainingCents).toFixed(2) }
            ];
            downloadCsv(csvRows, 'commission-breakdown-' + (singleProductId || 'manual'));
          };
        }
      }

      // Bind top controls
      container.querySelector('#cc-product-filter').oninput = e => {
        singleSearch = e.target.value;
        const select = container.querySelector('#cc-product-select');
        const qVal = singleSearch.trim().toLowerCase();
        const matches = qVal
          ? products.filter(p => (p.name || '').toLowerCase().includes(qVal) || (p.category || '').toLowerCase().includes(qVal) || String(p.id) === qVal)
          : products;
        select.innerHTML = `<option value="">— Manual Custom Entry —</option>` +
          matches.map(p => `<option value="${p.id}" ${String(p.id) === String(singleProductId) ? 'selected' : ''}>#${p.id} · ${esc(p.name)} (${formatRs(channelUnitPrice(p, singleDraft.channel, singleDraft.quantity))} · BV ${formatNum(p.bv)})</option>`).join('');
      };

      const loadSelectedProduct = (idStr, preserveNet = true) => {
        singleProductId = idStr;
        const found = products.find(p => String(p.id) === String(idStr)) || null;
        const next = buildProductDraft(
          found,
          singleDraft.channel,
          singleDraft.quantity,
          ranks,
          data.networkPolicy,
          singleDraft.pointValue,
          singleDraft.selectedRankMode
        );
        if (preserveNet) next.network = singleDraft.network;
        singleDraft = next;
        renderSingleTab(container);
      };

      container.querySelector('#cc-product-select').onchange = e => loadSelectedProduct(e.target.value, true);
      container.querySelector('#cc-channel').onchange = e => {
        singleDraft.channel = e.target.value;
        if (singleProductId) {
          const found = products.find(p => String(p.id) === String(singleProductId));
          if (found) singleDraft.price = channelUnitPrice(found, singleDraft.channel, singleDraft.quantity);
        }
        renderSingleTab(container);
      };
      container.querySelector('#cc-seller-rank').onchange = e => {
        singleDraft.selectedRankMode = e.target.value;
        renderSingleOutput();
      };
      container.querySelector('#cc-reset-product').onclick = () => loadSelectedProduct(singleProductId, false);
      container.querySelector('#cc-clear-manual').onclick = () => {
        singleProductId = '';
        singleDraft = buildProductDraft(
          null,
          singleDraft.channel,
          1,
          ranks,
          data.networkPolicy,
          data.rewardRedemption?.pointValue ?? 1,
          singleDraft.selectedRankMode
        );
        renderSingleTab(container);
      };

      // Bind left form inputs without re-rendering left panel (keeps focus smooth)
      container.querySelectorAll('[data-field]').forEach(el => {
        const key = el.dataset.field;
        const evt = el.type === 'checkbox' ? 'change' : 'input';
        el.addEventListener(evt, () => {
          if (el.type === 'checkbox') singleDraft[key] = el.checked;
          else singleDraft[key] = Number(el.value) || 0;
          if (key === 'quantity' && singleProductId && singleDraft.channel === 'wholesale') {
            const found = products.find(p => String(p.id) === String(singleProductId));
            if (found) {
              const p = channelUnitPrice(found, 'wholesale', Math.max(1, Number(singleDraft.quantity) || 1));
              singleDraft.price = p;
              container.querySelector('[data-field="price"]').value = p;
            }
          }
          renderSingleOutput();
        });
      });

      container.querySelectorAll('[data-region]').forEach(el => {
        el.oninput = () => {
          singleDraft.regionalCommissions[el.dataset.region] = Math.max(0, Number(el.value) || 0);
          renderSingleOutput();
        };
      });

      container.querySelectorAll('[data-rank-amount]').forEach(el => {
        el.oninput = () => {
          const rankId = Number(el.dataset.rankAmount);
          const entry = singleDraft.rankCommissions.find(r => r.rankId === rankId);
          if (entry) entry.amount = Math.max(0, Number(el.value) || 0);
          renderSingleOutput();
        };
      });

      container.querySelectorAll('[data-net]').forEach(el => {
        const key = el.dataset.net;
        const evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
        el.addEventListener(evt, () => {
          if (el.type === 'checkbox') singleDraft.network[key] = el.checked;
          else if (el.tagName === 'SELECT') singleDraft.network[key] = el.value;
          else singleDraft.network[key] = Number(el.value) || 0;
          renderSingleOutput();
        });
      });

      const simBtn = container.querySelector('#cc-enable-sim-network');
      if (simBtn) {
        simBtn.onclick = () => {
          singleDraft.network.stepEnabled = true;
          singleDraft.network.affiliateEnabled = Number(singleDraft.network.affiliateRate || 0) > 0;
          container.querySelector('[data-net="stepEnabled"]').checked = true;
          container.querySelector('[data-net="affiliateEnabled"]').checked = singleDraft.network.affiliateEnabled;
          renderSingleOutput();
        };
      }

      container.querySelector('#cc-add-step').onclick = () => {
        if (singleDraft.network.steps.length >= 100) return;
        singleDraft.network.steps.push({ rate: 0 });
        renderStepInputs();
        renderSingleOutput();
      };

      renderStepInputs();
      renderSingleOutput();
    }

    function renderSheetTab(container) {
      const products = data.products || [];
      const ranks = data.ranks || [];
      const categories = [...new Set(products.map(p => p.category).filter(Boolean))].sort();
      const pointVal = Number(data.rewardRedemption?.pointValue ?? 1);

      function getRowDraft(p) {
        const base = buildProductDraft(
          p,
          sheetChannel,
          1,
          ranks,
          {
            ...data.networkPolicy,
            data: {
              ...(data.networkPolicy?.data || {}),
              ...(sheetNetworkMode === 'sim_on' ? { stepEnabled: true, affiliateEnabled: Number(data.networkPolicy?.data?.affiliateRate || 0) > 0 } : {})
            }
          },
          pointVal,
          sheetRankMode
        );
        base.network.uplineDepth = sheetUplineDepth;
        const ov = sheetEdits.get(p.id);
        if (!ov) return base;
        return {
          ...base,
          ...ov,
          regionalCommissions: { ...base.regionalCommissions, ...(ov.regionalCommissions || {}) },
          rankCommissions: base.rankCommissions.map(rc => ({
            ...rc,
            amount: ov.rankMap && ov.rankMap[rc.rankId] !== undefined ? ov.rankMap[rc.rankId] : rc.amount
          }))
        };
      }

      function filterProducts() {
        const q = sheetSearch.trim().toLowerCase();
        return products.filter(p => {
          if (sheetCategory && p.category !== sheetCategory) return false;
          if (sheetStatus && p.status !== sheetStatus) return false;
          if (q && !(p.name || '').toLowerCase().includes(q) && !(p.category || '').toLowerCase().includes(q) && String(p.id) !== q) return false;
          return true;
        }).sort((a, b) => Number(a.id) - Number(b.id));
      }

      container.innerHTML = `
        <section class="panel cc-sheet-panel">
          <div class="cc-sheet-toolbar">
            <label>Search product
              <input type="search" id="cc-sheet-search" value="${esc(sheetSearch)}" placeholder="Search name, category or ID…">
            </label>
            <label>Category
              <select id="cc-sheet-category">
                <option value="">All categories</option>
                ${categories.map(c => `<option value="${esc(c)}" ${sheetCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
              </select>
            </label>
            <label>Status
              <select id="cc-sheet-status">
                <option value="">All statuses</option>
                <option value="Active" ${sheetStatus === 'Active' ? 'selected' : ''}>Active</option>
                <option value="Inactive" ${sheetStatus === 'Inactive' ? 'selected' : ''}>Inactive</option>
              </select>
            </label>
            <label>Channel Price
              <select id="cc-sheet-channel">
                ${Object.entries(CHANNEL_LABELS).map(([k, l]) => `<option value="${k}" ${sheetChannel === k ? 'selected' : ''}>${esc(l)}</option>`).join('')}
              </select>
            </label>
            <label>Seller Rank
              <select id="cc-sheet-rank">
                <option value="max" ${sheetRankMode === 'max' ? 'selected' : ''}>Highest Active Rank</option>
                <option value="none" ${sheetRankMode === 'none' ? 'selected' : ''}>None / Self</option>
                ${ranks.map(r => `<option value="${r.id}" ${String(sheetRankMode) === String(r.id) ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}
              </select>
            </label>
            <label>Network Mode
              <select id="cc-sheet-netmode">
                <option value="live" ${sheetNetworkMode === 'live' ? 'selected' : ''}>Live Policy (${data.networkPolicy?.data?.stepEnabled ? 'ON' : 'OFF'})</option>
                <option value="sim_on" ${sheetNetworkMode === 'sim_on' ? 'selected' : ''}>Simulate Network ON</option>
              </select>
            </label>
            <label>Upline Depth
              <input type="number" id="cc-sheet-depth" min="0" max="1000" step="1" value="${esc(sheetUplineDepth)}">
            </label>
            <div class="cc-sheet-actions">
              <button type="button" class="button" id="cc-sheet-reset" ${sheetEdits.size ? '' : 'disabled'}>Reset Edits (${sheetEdits.size})</button>
              <button type="button" class="primary" id="cc-sheet-export">↓ Export Excel (.csv)</button>
            </div>
          </div>

          <div class="cc-sheet-note">
            <span>Tip: Click any highlighted cell (Price, VAT%, BV, Dispatch, Regional, Rank, Points) to type a manual value and check live distribution immediately.</span>
            <span id="cc-sheet-count"></span>
          </div>

          <div class="cc-excel-wrap">
            <table class="cc-excel-table" id="cc-excel-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th class="cc-sticky-col">Product</th>
                  <th>Category</th>
                  <th>MRP</th>
                  <th>Sales Price</th>
                  <th>VAT %</th>
                  <th>VAT Incl.</th>
                  <th>Net Sales</th>
                  <th>VAT Amt</th>
                  <th>BV</th>
                  <th>Dispatch</th>
                  <th>Country</th>
                  <th>Province</th>
                  <th>District</th>
                  <th>City</th>
                  <th>Regional Tot.</th>
                  ${ranks.map(r => `<th class="cc-rank-col">${esc(r.name)}</th>`).join('')}
                  <th>Direct Rank</th>
                  <th>Step Comm.</th>
                  <th>Affiliate</th>
                  <th>Network Tot.</th>
                  <th>Buy Pts</th>
                  <th>Sale Pts</th>
                  <th>Reward Rs.</th>
                  <th>Total Cash Comm.</th>
                  <th>Comm. %</th>
                  <th>Net Remaining</th>
                  <th>Check</th>
                </tr>
              </thead>
              <tbody id="cc-excel-tbody"></tbody>
              <tfoot id="cc-excel-tfoot"></tfoot>
            </table>
          </div>
        </section>
      `;

      const tbody = container.querySelector('#cc-excel-tbody');
      const tfoot = container.querySelector('#cc-excel-tfoot');
      const countEl = container.querySelector('#cc-sheet-count');
      const resetBtn = container.querySelector('#cc-sheet-reset');

      function updateFooter(visibleProducts) {
        const totals = {
          mrp: 0, price: 0, netSales: 0, vat: 0, bv: 0,
          dispatch: 0, country: 0, province: 0, district: 0, city: 0, regional: 0,
          ranks: Object.fromEntries(ranks.map(r => [r.id, 0])),
          direct: 0, step: 0, affiliate: 0, network: 0,
          buyPts: 0, salePts: 0, rewardRs: 0, totalComm: 0, remaining: 0
        };
        for (const p of visibleProducts) {
          const d = getRowDraft(p);
          const res = computeSaleBreakdown(d, ranks, pointVal);
          totals.mrp += Number(d.originalPrice || 0);
          totals.price += fromCents(res.unitPriceCents);
          totals.netSales += fromCents(res.taxableCents);
          totals.vat += fromCents(res.vatCents);
          totals.bv += res.totalBv;
          totals.dispatch += fromCents(res.dispatchTotalCents);
          totals.country += fromCents(res.countryTotalCents);
          totals.province += fromCents(res.provinceTotalCents);
          totals.district += fromCents(res.districtTotalCents);
          totals.city += fromCents(res.cityTotalCents);
          totals.regional += fromCents(res.regionalTotalCents);
          for (const rb of res.rankBreakdown) totals.ranks[rb.rankId] += fromCents(rb.totalCents);
          totals.direct += fromCents(res.directRankTotalCents);
          totals.step += fromCents(res.stepTotalCents);
          totals.affiliate += fromCents(res.affiliateTotalCents);
          totals.network += fromCents(res.networkTotalCents);
          totals.buyPts += res.purchasePts;
          totals.salePts += res.salesPts;
          totals.rewardRs += fromCents(res.totalRewardsValueCents);
          totals.totalComm += fromCents(res.totalCashCommCents);
          totals.remaining += fromCents(res.netRemainingCents);
        }
        const avgPct = totals.netSales > 0 ? (totals.totalComm / totals.netSales) * 100 : 0;
        tfoot.innerHTML = `
          <tr class="cc-excel-total-row">
            <td>Σ</td>
            <td class="cc-sticky-col"><strong>Totals (${visibleProducts.length} products)</strong></td>
            <td></td>
            <td class="cc-num">${formatNum(totals.mrp)}</td>
            <td class="cc-num">${formatNum(totals.price)}</td>
            <td></td>
            <td></td>
            <td class="cc-num"><strong>${formatNum(totals.netSales)}</strong></td>
            <td class="cc-num">${formatNum(totals.vat)}</td>
            <td class="cc-num">${formatNum(totals.bv)}</td>
            <td class="cc-num">${formatNum(totals.dispatch)}</td>
            <td class="cc-num">${formatNum(totals.country)}</td>
            <td class="cc-num">${formatNum(totals.province)}</td>
            <td class="cc-num">${formatNum(totals.district)}</td>
            <td class="cc-num">${formatNum(totals.city)}</td>
            <td class="cc-num"><strong>${formatNum(totals.regional)}</strong></td>
            ${ranks.map(r => `<td class="cc-num">${formatNum(totals.ranks[r.id])}</td>`).join('')}
            <td class="cc-num"><strong>${formatNum(totals.direct)}</strong></td>
            <td class="cc-num">${formatNum(totals.step)}</td>
            <td class="cc-num">${formatNum(totals.affiliate)}</td>
            <td class="cc-num"><strong>${formatNum(totals.network)}</strong></td>
            <td class="cc-num">${formatNum(totals.buyPts)}</td>
            <td class="cc-num">${formatNum(totals.salePts)}</td>
            <td class="cc-num">${formatNum(totals.rewardRs)}</td>
            <td class="cc-num cc-cell-highlight"><strong>${formatNum(totals.totalComm)}</strong></td>
            <td class="cc-num"><strong>${formatPct(avgPct)}</strong></td>
            <td class="cc-num ${totals.remaining < 0 ? 'cc-cell-danger' : 'cc-cell-good'}"><strong>${formatNum(totals.remaining)}</strong></td>
            <td></td>
          </tr>
        `;
      }

      function updateRowCalculatedCells(tr, product) {
        const d = getRowDraft(product);
        const res = computeSaleBreakdown(d, ranks, pointVal);
        const set = (col, txt, cls) => {
          const td = tr.querySelector(`[data-col="${col}"]`);
          if (!td) return;
          td.textContent = txt;
          if (cls !== undefined) td.className = cls;
        };
        set('netSales', formatNum(fromCents(res.taxableCents)), 'cc-num');
        set('vatAmt', formatNum(fromCents(res.vatCents)), 'cc-num');
        set('regionalTotal', formatNum(fromCents(res.regionalTotalCents)), 'cc-num cc-cell-bold');
        set('directRank', formatNum(fromCents(res.directRankTotalCents)), 'cc-num cc-cell-bold');
        set('stepComm', formatNum(fromCents(res.stepTotalCents)), 'cc-num');
        set('affComm', formatNum(fromCents(res.affiliateTotalCents)), 'cc-num');
        set('netTotal', formatNum(fromCents(res.networkTotalCents)), 'cc-num cc-cell-bold');
        set('rewardRs', formatNum(fromCents(res.totalRewardsValueCents)), 'cc-num');
        set('totalComm', formatNum(fromCents(res.totalCashCommCents)), 'cc-num cc-cell-highlight');
        set('commPct', formatPct(res.commPctOfNet), 'cc-num');
        set('remaining', formatNum(fromCents(res.netRemainingCents)), 'cc-num ' + (res.netRemainingCents < 0 ? 'cc-cell-danger' : 'cc-cell-good'));
        tr.classList.toggle('cc-row-edited', sheetEdits.has(product.id));
        resetBtn.disabled = sheetEdits.size === 0;
        resetBtn.textContent = 'Reset Edits (' + sheetEdits.size + ')';
      }

      function drawRows() {
        const visible = filterProducts();
        countEl.textContent = `Showing ${visible.length} of ${products.length} products (1 unit per row)`;
        if (!visible.length) {
          tbody.innerHTML = `<tr><td colspan="${27 + ranks.length}" class="empty">No matching products found.</td></tr>`;
          updateFooter([]);
          return;
        }

        tbody.innerHTML = visible.map(p => {
          const d = getRowDraft(p);
          const res = computeSaleBreakdown(d, ranks, pointVal);
          const isEdited = sheetEdits.has(p.id);
          return `
            <tr data-pid="${p.id}" class="${isEdited ? 'cc-row-edited' : ''}">
              <td class="muted">${p.id}</td>
              <td class="cc-sticky-col">
                <div class="cc-excel-product">
                  <strong>${esc(p.name)}</strong>
                  <small class="badge ${p.status === 'Active' ? 'good' : 'bad'}">${esc(p.status)}</small>
                </div>
              </td>
              <td>${esc([p.category, p.subcategory].filter(Boolean).join(' / ') || '—')}</td>
              <td class="cc-num">${formatNum(d.originalPrice)}</td>
              <td class="cc-cell-edit"><input type="number" data-edit="price" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(d.price)}" aria-label="${esc(p.name)} sales price"></td>
              <td class="cc-cell-edit"><input type="number" data-edit="vatRate" min="0" max="100" step="0.01" value="${esc(d.vatRate)}" aria-label="${esc(p.name)} VAT %"></td>
              <td class="cc-cell-check"><input type="checkbox" data-edit="vatIncluded" ${d.vatIncluded ? 'checked' : ''} aria-label="${esc(p.name)} VAT included"></td>
              <td class="cc-num" data-col="netSales">${formatNum(fromCents(res.taxableCents))}</td>
              <td class="cc-num" data-col="vatAmt">${formatNum(fromCents(res.vatCents))}</td>
              <td class="cc-cell-edit"><input type="number" data-edit="bv" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(d.bv)}" aria-label="${esc(p.name)} BV"></td>
              <td class="cc-cell-edit"><input type="number" data-edit="dispatchCommission" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(d.dispatchCommission)}" aria-label="${esc(p.name)} dispatch commission"></td>
              <td class="cc-cell-edit"><input type="number" data-edit-reg="country" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(d.regionalCommissions.country)}" aria-label="${esc(p.name)} country commission"></td>
              <td class="cc-cell-edit"><input type="number" data-edit-reg="province" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(d.regionalCommissions.province)}" aria-label="${esc(p.name)} province commission"></td>
              <td class="cc-cell-edit"><input type="number" data-edit-reg="district" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(d.regionalCommissions.district)}" aria-label="${esc(p.name)} district commission"></td>
              <td class="cc-cell-edit"><input type="number" data-edit-reg="city" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(d.regionalCommissions.city)}" aria-label="${esc(p.name)} city commission"></td>
              <td class="cc-num cc-cell-bold" data-col="regionalTotal">${formatNum(fromCents(res.regionalTotalCents))}</td>
              ${ranks.map(r => {
                const amt = d.rankCommissions.find(x => Number(x.rankId) === Number(r.id))?.amount ?? 0;
                return `<td class="cc-cell-edit"><input type="number" data-edit-rank="${r.id}" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(amt)}" aria-label="${esc(p.name)} ${esc(r.name)} commission"></td>`;
              }).join('')}
              <td class="cc-num cc-cell-bold" data-col="directRank">${formatNum(fromCents(res.directRankTotalCents))}</td>
              <td class="cc-num" data-col="stepComm">${formatNum(fromCents(res.stepTotalCents))}</td>
              <td class="cc-num" data-col="affComm">${formatNum(fromCents(res.affiliateTotalCents))}</td>
              <td class="cc-num cc-cell-bold" data-col="netTotal">${formatNum(fromCents(res.networkTotalCents))}</td>
              <td class="cc-cell-edit"><input type="number" data-edit="purchaseRewardPoints" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(d.purchaseRewardPoints)}" aria-label="${esc(p.name)} buy reward points"></td>
              <td class="cc-cell-edit"><input type="number" data-edit="salesRewardPoints" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(d.salesRewardPoints)}" aria-label="${esc(p.name)} sales reward points"></td>
              <td class="cc-num" data-col="rewardRs">${formatNum(fromCents(res.totalRewardsValueCents))}</td>
              <td class="cc-num cc-cell-highlight" data-col="totalComm">${formatNum(fromCents(res.totalCashCommCents))}</td>
              <td class="cc-num" data-col="commPct">${formatPct(res.commPctOfNet)}</td>
              <td class="cc-num ${res.netRemainingCents < 0 ? 'cc-cell-danger' : 'cc-cell-good'}" data-col="remaining">${formatNum(fromCents(res.netRemainingCents))}</td>
              <td><button type="button" class="button cc-open-calc" data-open-single="${p.id}">Calc →</button></td>
            </tr>
          `;
        }).join('');

        tbody.querySelectorAll('tr[data-pid]').forEach(tr => {
          const pid = Number(tr.dataset.pid);
          const product = products.find(p => Number(p.id) === pid);
          const ensureEdit = () => {
            if (!sheetEdits.has(pid)) sheetEdits.set(pid, {});
            return sheetEdits.get(pid);
          };

          tr.querySelectorAll('[data-edit]').forEach(el => {
            const key = el.dataset.edit;
            const evt = el.type === 'checkbox' ? 'change' : 'input';
            el.addEventListener(evt, () => {
              const ov = ensureEdit();
              ov[key] = el.type === 'checkbox' ? el.checked : (Number(el.value) || 0);
              if (key === 'purchaseRewardPoints' || key === 'salesRewardPoints') {
                ov.rewardsEnabled = true;
              }
              updateRowCalculatedCells(tr, product);
              updateFooter(filterProducts());
            });
          });

          tr.querySelectorAll('[data-edit-reg]').forEach(el => {
            el.oninput = () => {
              const ov = ensureEdit();
              ov.regionalCommissions = { ...(ov.regionalCommissions || {}), [el.dataset.editReg]: Number(el.value) || 0 };
              updateRowCalculatedCells(tr, product);
              updateFooter(filterProducts());
            };
          });

          tr.querySelectorAll('[data-edit-rank]').forEach(el => {
            el.oninput = () => {
              const ov = ensureEdit();
              ov.rankMap = { ...(ov.rankMap || {}), [Number(el.dataset.editRank)]: Number(el.value) || 0 };
              updateRowCalculatedCells(tr, product);
              updateFooter(filterProducts());
            };
          });

          tr.querySelector('[data-open-single]').onclick = () => {
            singleProductId = String(pid);
            singleDraft = getRowDraft(product);
            tab = 'single';
            renderShell();
          };
        });

        updateFooter(visible);
      }

      container.querySelector('#cc-sheet-search').oninput = e => { sheetSearch = e.target.value; drawRows(); };
      container.querySelector('#cc-sheet-category').onchange = e => { sheetCategory = e.target.value; drawRows(); };
      container.querySelector('#cc-sheet-status').onchange = e => { sheetStatus = e.target.value; drawRows(); };
      container.querySelector('#cc-sheet-channel').onchange = e => { sheetChannel = e.target.value; drawRows(); };
      container.querySelector('#cc-sheet-rank').onchange = e => { sheetRankMode = e.target.value; drawRows(); };
      container.querySelector('#cc-sheet-netmode').onchange = e => { sheetNetworkMode = e.target.value; drawRows(); };
      container.querySelector('#cc-sheet-depth').oninput = e => { sheetUplineDepth = Math.max(0, Math.min(1000, Math.floor(Number(e.target.value) || 0))); drawRows(); };
      container.querySelector('#cc-sheet-reset').onclick = () => {
        sheetEdits.clear();
        drawRows();
        toast('All manual sheet edits reset');
      };

      container.querySelector('#cc-sheet-export').onclick = () => {
        const visible = filterProducts();
        const rows = visible.map(p => {
          const d = getRowDraft(p);
          const res = computeSaleBreakdown(d, ranks, pointVal);
          const rankCols = Object.fromEntries(ranks.map(r => {
            const rb = res.rankBreakdown.find(x => x.rankId === Number(r.id));
            return ['Rank: ' + r.name, fromCents(rb?.totalCents || 0).toFixed(2)];
          }));
          return {
            ID: p.id,
            Product: p.name,
            Category: [p.category, p.subcategory].filter(Boolean).join(' / '),
            Status: p.status,
            Channel: CHANNEL_LABELS[sheetChannel],
            MRP: Number(d.originalPrice || 0).toFixed(2),
            SalesPrice: fromCents(res.unitPriceCents).toFixed(2),
            VATPercent: res.vatRate,
            VATIncluded: res.vatIncluded ? 'Yes' : 'No',
            NetSales: fromCents(res.taxableCents).toFixed(2),
            VATAmount: fromCents(res.vatCents).toFixed(2),
            BV: res.totalBv.toFixed(2),
            DispatchCommission: fromCents(res.dispatchTotalCents).toFixed(2),
            CountryCommission: fromCents(res.countryTotalCents).toFixed(2),
            ProvinceCommission: fromCents(res.provinceTotalCents).toFixed(2),
            DistrictCommission: fromCents(res.districtTotalCents).toFixed(2),
            CityCommission: fromCents(res.cityTotalCents).toFixed(2),
            RegionalTotal: fromCents(res.regionalTotalCents).toFixed(2),
            ...rankCols,
            SelectedDirectRank: res.selectedRankLabel,
            DirectRankCommission: fromCents(res.directRankTotalCents).toFixed(2),
            NetworkStepCommission: fromCents(res.stepTotalCents).toFixed(2),
            NetworkAffiliateCommission: fromCents(res.affiliateTotalCents).toFixed(2),
            NetworkTotal: fromCents(res.networkTotalCents).toFixed(2),
            PurchaseRewardPoints: res.purchasePts.toFixed(2),
            SalesRewardPoints: res.salesPts.toFixed(2),
            RewardPointsValueRs: fromCents(res.totalRewardsValueCents).toFixed(2),
            TotalCashCommission: fromCents(res.totalCashCommCents).toFixed(2),
            CommissionPercentOfNet: res.commPctOfNet.toFixed(2),
            NetRemaining: fromCents(res.netRemainingCents).toFixed(2)
          };
        });
        downloadCsv(rows, 'all-products-commission-sheet');
      };

      drawRows();
    }

    function roleCommissionForProduct(product, roleKey) {
      if (roleKey === 'dispatch') return safePositiveOrZero(product?.dispatchCommission);
      return safePositiveOrZero(product?.regionalCommissions?.[roleKey]);
    }

    function roleDefaultCommission(roleKey) {
      const defs = data.productCommissionDefaults || {};
      if (roleKey === 'dispatch') return safePositiveOrZero(defs.dispatchCommission);
      return safePositiveOrZero(defs.regionalCommissions?.[roleKey]);
    }

    function renderProposalTab(container) {
      const products = (data.products || []).filter(p => p.status === 'Active');
      const allProducts = products.length ? products : (data.products || []);
      const ranks = (data.ranks || []).filter(r => r.status === 'Active');
      const net = data.networkPolicy?.data || {};
      const logoSrc = safeLogoUrl(data.branding?.logoUrl);

      function getRoleSummary(roleKey) {
        const rates = allProducts.map(p => roleCommissionForProduct(p, roleKey));
        const nonZeroRates = rates.filter(r => r > 0);
        const avgCatalogRate = nonZeroRates.length
          ? nonZeroRates.reduce((sum, n) => sum + n, 0) / nonZeroRates.length
          : (rates.length ? rates.reduce((sum, n) => sum + n, 0) / rates.length : 0);
        const defaultRate = roleDefaultCommission(roleKey);
        const hasManualOverride = proposalState.customRatePerUnit !== '' && Number.isFinite(Number(proposalState.customRatePerUnit));
        const effectiveRate = hasManualOverride
          ? safePositiveOrZero(proposalState.customRatePerUnit)
          : (avgCatalogRate > 0 ? round2(avgCatalogRate) : round2(defaultRate));
        return { avgCatalogRate: round2(avgCatalogRate), defaultRate: round2(defaultRate), effectiveRate, hasManualOverride };
      }

      container.innerHTML = `
        <section class="cc-proposal-boxes" aria-label="Select proposal category">
          ${PROPOSAL_TYPES.map(pt => {
            const summary = getRoleSummary(pt.key);
            const selected = proposalRole === pt.key;
            return `
              <button type="button" class="cc-proposal-box ${selected ? 'is-selected' : ''}" data-proposal-role="${pt.key}" aria-pressed="${selected}">
                <span class="cc-proposal-box-kicker">${esc(pt.kicker)}</span>
                <strong>${esc(pt.title)}</strong>
                <p>${esc(pt.shortDesc)}</p>
                <div class="cc-proposal-box-rate">
                  <span>Avg / Unit</span>
                  <b>${formatRs(summary.avgCatalogRate || summary.defaultRate)}</b>
                </div>
              </button>
            `;
          }).join('')}
        </section>

        <section class="panel cc-proposal-controls">
          <div class="section-head">
            <div>
              <span class="panel-kicker">CUSTOMIZE PROPOSAL DETAILS</span>
              <h2>Personalize &amp; Export</h2>
            </div>
            <div class="actions">
              <button type="button" class="button" id="cc-prop-copy">Copy Summary</button>
              <button type="button" class="primary" id="cc-prop-print">Print / Save PDF</button>
            </div>
          </div>
          <div class="cc-proposal-form-grid">
            <label>Prepared For (Partner / Firm Name)
              <input type="text" data-prop="partnerName" maxlength="140" value="${esc(proposalState.partnerName)}">
            </label>
            <label>Partner Phone / Email (Optional)
              <input type="text" data-prop="partnerContact" maxlength="140" value="${esc(proposalState.partnerContact)}" placeholder="e.g. +977-98XXXXXXXX">
            </label>
            <label>Assigned Territory / Location
              <input type="text" data-prop="territory" maxlength="160" value="${esc(proposalState.territory)}">
            </label>
            <label>Proposal Reference #
              <input type="text" data-prop="referenceNo" maxlength="60" value="${esc(proposalState.referenceNo)}">
            </label>
            <label>Projected Monthly Sales (Units)
              <input type="number" data-prop="monthlyUnits" min="1" max="1000000" step="1" value="${esc(proposalState.monthlyUnits)}">
            </label>
            <label>Override Rate / Unit (Optional Rs.)
              <input type="number" data-prop="customRatePerUnit" min="0" max="${MAX_AMOUNT}" step="0.01" value="${esc(proposalState.customRatePerUnit)}" placeholder="Auto from products">
            </label>
            <label>Company Name
              <input type="text" data-prop="companyName" maxlength="140" value="${esc(proposalState.companyName)}">
            </label>
            <label>Company Phone
              <input type="text" data-prop="companyPhone" maxlength="80" value="${esc(proposalState.companyPhone)}" placeholder="+977-...">
            </label>
            <label>Company Email
              <input type="text" data-prop="companyEmail" maxlength="120" value="${esc(proposalState.companyEmail)}" placeholder="info@company.com">
            </label>
            <label>Company Address
              <input type="text" data-prop="companyAddress" maxlength="200" value="${esc(proposalState.companyAddress)}" placeholder="Office address">
            </label>
            <label class="cc-prop-wide">Investment / Deposit Note
              <input type="text" data-prop="investmentNote" maxlength="300" value="${esc(proposalState.investmentNote)}">
            </label>
            <label class="cc-prop-wide">Additional Terms / Notes
              <textarea data-prop="customNotes" rows="2" maxlength="1000">${esc(proposalState.customNotes)}</textarea>
            </label>
            <label>Product List Order
              <select data-prop-select="productSort">
                <option value="id-asc" ${proposalState.productSort === 'id-asc' ? 'selected' : ''}>1 → Last (Small to Large ID)</option>
                <option value="price-asc" ${proposalState.productSort === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                <option value="rate-asc" ${proposalState.productSort === 'rate-asc' ? 'selected' : ''}>Commission: Low to High</option>
                <option value="name-asc" ${proposalState.productSort === 'name-asc' ? 'selected' : ''}>Name: A → Z</option>
                <option value="id-desc" ${proposalState.productSort === 'id-desc' ? 'selected' : ''}>Latest Added First</option>
              </select>
            </label>
            <label class="toggle-field cc-inline-toggle">
              <input type="checkbox" role="switch" data-prop-check="showAllProducts" ${proposalState.showAllProducts ? 'checked' : ''}>
              <span>Show all catalog products in schedule</span>
            </label>
          </div>
        </section>

        <article class="cc-proposal-doc" id="cc-proposal-doc"></article>
      `;

      function drawDocument() {
        const pt = PROPOSAL_TYPES.find(x => x.key === proposalRole) || PROPOSAL_TYPES[0];
        const summary = getRoleSummary(pt.key);
        const monthlyUnits = Math.max(1, Math.floor(Number(proposalState.monthlyUnits) || pt.defaultUnits));
        const unitRate = summary.effectiveRate;
        const monthlyIncome = round2(monthlyUnits * unitRate);
        const quarterlyIncome = round2(monthlyIncome * 3);
        const annualIncome = round2(monthlyIncome * 12);
        const stepTotalPct = Array.isArray(net.steps)
          ? net.steps.reduce((sum, s) => sum + (Number(s.rate) || 0), 0)
          : 0;
        const tierMultipliers = [
          { name: 'Starter Milestone', mult: 0.5 },
          { name: 'Target Plan', mult: 1 },
          { name: 'Growth Plan', mult: 2 },
          { name: 'Scale Plan', mult: 4 }
        ];
        const sortedProducts = [...allProducts].sort((a, b) => {
          if (proposalState.productSort === 'price-asc') return Number(a.price || 0) - Number(b.price || 0) || Number(a.id) - Number(b.id);
          if (proposalState.productSort === 'rate-asc') return roleCommissionForProduct(a, pt.key) - roleCommissionForProduct(b, pt.key) || Number(a.id) - Number(b.id);
          if (proposalState.productSort === 'name-asc') return String(a.name || '').localeCompare(String(b.name || '')) || Number(a.id) - Number(b.id);
          if (proposalState.productSort === 'id-desc') return Number(b.id) - Number(a.id);
          return Number(a.id) - Number(b.id);
        });
        const scheduleProducts = proposalState.showAllProducts ? sortedProducts : sortedProducts.slice(0, 12);

        const doc = container.querySelector('#cc-proposal-doc');
        doc.innerHTML = `
          <div class="cc-doc-header">
            <div class="cc-doc-brand">
              <img class="cc-doc-logo" src="${esc(logoSrc)}" alt="${esc(proposalState.companyName)} logo">
              <div>
                <strong>${esc(proposalState.companyName)}</strong>
                ${proposalState.companyTagline ? `<p>${esc(proposalState.companyTagline)}</p>` : ''}
              </div>
            </div>
            <div class="cc-doc-contact">
              ${proposalState.companyAddress ? `<div><span>Address:</span> ${esc(proposalState.companyAddress)}</div>` : ''}
              ${proposalState.companyPhone ? `<div><span>Phone:</span> ${esc(proposalState.companyPhone)}</div>` : ''}
              ${proposalState.companyEmail ? `<div><span>Email:</span> ${esc(proposalState.companyEmail)}</div>` : ''}
              <div><span>Website:</span> ${esc(location.origin)}</div>
              <div><span>Ref #:</span> <b>${esc(proposalState.referenceNo)}</b> · <span>Date:</span> ${esc(proposalState.proposalDate)}</div>
            </div>
          </div>

          <section class="cc-doc-hero">
            <div class="cc-doc-hero-main">
              <span class="cc-doc-badge">OFFICIAL BUSINESS PROPOSAL · ${esc(pt.kicker)}</span>
              <h2>${esc(pt.headline)}</h2>
              <p>${esc(pt.overview)}</p>
            </div>
            <div class="cc-doc-meta-box">
              <div><small>Prepared For</small><strong>${esc(proposalState.partnerName || 'Authorized Partner')}</strong></div>
              ${proposalState.partnerContact ? `<div><small>Partner Contact</small><span>${esc(proposalState.partnerContact)}</span></div>` : ''}
              <div><small>Assigned Territory</small><strong>${esc(proposalState.territory || pt.defaultTerritory)}</strong></div>
              <div><small>Currency &amp; Market</small><span>NPR (Nepal)</span></div>
            </div>
          </section>

          <section class="cc-doc-kpis">
            <div class="cc-doc-kpi">
              <small>${summary.hasManualOverride ? 'Projected Rate / Unit' : 'Catalog Avg Commission / Unit'}</small>
              <strong>${formatRs(unitRate)}</strong>
              <span>Default setting: ${formatRs(summary.defaultRate)} / unit</span>
            </div>
            <div class="cc-doc-kpi cc-doc-kpi-accent">
              <small>Projected Monthly Income</small>
              <strong>${formatRs(monthlyIncome)}</strong>
              <span>At ${formatNum(monthlyUnits)} units / month</span>
            </div>
            <div class="cc-doc-kpi">
              <small>Projected Quarterly Income</small>
              <strong>${formatRs(quarterlyIncome)}</strong>
              <span>3 months sustained volume</span>
            </div>
            <div class="cc-doc-kpi cc-doc-kpi-good">
              <small>Projected Annual Income</small>
              <strong>${formatRs(annualIncome)}</strong>
              <span>12 months territory projection</span>
            </div>
          </section>

          <section class="cc-doc-two-col">
            <div class="cc-doc-card">
              <span class="cc-doc-section-kicker">VALUE PROPOSITION</span>
              <h3>Key Benefits for Partner</h3>
              <ul class="cc-doc-list">
                ${pt.benefits.map(b => `<li>${esc(b)}</li>`).join('')}
              </ul>
            </div>
            <div class="cc-doc-card">
              <span class="cc-doc-section-kicker">PLATFORM CAPABILITIES</span>
              <h3>Included Features &amp; Tools</h3>
              <ul class="cc-doc-list">
                ${pt.features.map(f => `<li>${esc(f)}</li>`).join('')}
              </ul>
            </div>
          </section>

          <section class="cc-doc-section">
            <div class="cc-doc-section-head">
              <div>
                <span class="cc-doc-section-kicker">INCOME PLAN &amp; PROJECTIONS</span>
                <h3>Monthly &amp; Annual Earning Roadmap</h3>
              </div>
              <span class="cc-doc-pill">Base Rate: ${formatRs(unitRate)} / unit</span>
            </div>
            <div class="table-scroll">
              <table class="cc-doc-table">
                <thead>
                  <tr>
                    <th>Volume Milestone</th>
                    <th>Monthly Units</th>
                    <th>Commission / Unit</th>
                    <th>Monthly Income</th>
                    <th>Quarterly Income</th>
                    <th>Annual Income</th>
                  </tr>
                </thead>
                <tbody>
                  ${tierMultipliers.map(t => {
                    const units = Math.max(1, Math.round(monthlyUnits * t.mult));
                    const m = round2(units * unitRate);
                    return `<tr class="${t.mult === 1 ? 'cc-doc-row-highlight' : ''}">
                      <td><strong>${esc(t.name)}</strong></td>
                      <td class="cc-num">${formatNum(units)} units</td>
                      <td class="cc-num">${formatRs(unitRate)}</td>
                      <td class="cc-num"><strong>${formatRs(m)}</strong></td>
                      <td class="cc-num">${formatRs(m * 3)}</td>
                      <td class="cc-num"><strong>${formatRs(m * 12)}</strong></td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </section>

          <section class="cc-doc-section">
            <div class="cc-doc-section-head">
              <div>
                <span class="cc-doc-section-kicker">LIVE PRODUCT COMMISSION SCHEDULE</span>
                <h3>Per-Product ${esc(pt.title)} Commission (${allProducts.length} Catalog Products)</h3>
              </div>
              <span class="cc-doc-pill">Showing ${scheduleProducts.length} of ${allProducts.length} products</span>
            </div>
            <div class="table-scroll">
              <table class="cc-doc-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Sales Price</th>
                    <th>BV</th>
                    <th>${esc(pt.title)} / Unit</th>
                    <th>100 Units Payout</th>
                  </tr>
                </thead>
                <tbody>
                  ${scheduleProducts.map((p, idx) => {
                    const rate = roleCommissionForProduct(p, pt.key);
                    return `<tr>
                      <td class="muted">${idx + 1}</td>
                      <td><strong>${esc(p.name)}</strong></td>
                      <td>${esc(p.category || '—')}</td>
                      <td class="cc-num">${formatRs(p.price)}</td>
                      <td class="cc-num">${formatNum(p.bv)}</td>
                      <td class="cc-num"><strong>${formatRs(rate)}</strong></td>
                      <td class="cc-num">${formatRs(rate * 100)}</td>
                    </tr>`;
                  }).join('') || '<tr><td colspan="7" class="muted">No products found in catalog yet.</td></tr>'}
                </tbody>
              </table>
            </div>
          </section>

          <section class="cc-doc-section">
            <span class="cc-doc-section-kicker">ADDITIONAL EARNING OPPORTUNITIES</span>
            <h3>Complete Multi-Stream Compensation Ecosystem</h3>
            <div class="cc-doc-streams">
              <div class="cc-doc-stream">
                <strong>1. Direct Sales Rank Commission</strong>
                <p>Earn extra fixed per-unit direct commissions whenever orders come through your referral or shared product links.</p>
                <div class="cc-doc-tags">
                  ${ranks.map(r => `<span>${esc(r.name)}</span>`).join('') || '<span>Configured Affiliate Ranks</span>'}
                </div>
              </div>
              <div class="cc-doc-stream">
                <strong>2. Network Binary Step &amp; Affiliate Income</strong>
                <p>Current policy: ${net.stepEnabled ? 'Active' : 'Configured'} (${Array.isArray(net.steps) ? net.steps.length : 0} steps totaling ${stepTotalPct.toFixed(2)}% on ${net.basis === 'net_sales' ? 'Net Sales' : 'BV × ' + formatRs(net.bvPointValue || 1)}${net.affiliateEnabled ? ' + ' + Number(net.affiliateRate || 0).toFixed(2) + '% Affiliate bonus' : ''}).</p>
              </div>
              <div class="cc-doc-stream">
                <strong>3. Reward Points &amp; Rank Matching</strong>
                <p>Members earn Purchase &amp; Sales Reward Points (1 pt = ${formatRs(data.rewardRedemption?.pointValue ?? 1)}) redeemable in Discount Panel, plus one-time Rank Matching wallet awards.</p>
              </div>
            </div>
          </section>

          <section class="cc-doc-two-col">
            <div class="cc-doc-card">
              <span class="cc-doc-section-kicker">ONBOARDING PROCESS</span>
              <h3>4-Step Activation Roadmap</h3>
              <ol class="cc-doc-steps">
                <li><strong>Application &amp; KYC Verification:</strong> Submit partner identity, contact and territory details.</li>
                <li><strong>Territory &amp; Agreement Approval:</strong> Head office approves your assigned zone and agreement terms.</li>
                <li><strong>Portal &amp; Stock Activation:</strong> Receive dedicated credentials, pricing panels and stock/commission setup.</li>
                <li><strong>Launch &amp; Automated Payouts:</strong> Start fulfilling/coordinating orders and withdraw commissions seamlessly.</li>
              </ol>
            </div>
            <div class="cc-doc-card">
              <span class="cc-doc-section-kicker">COMMERCIAL TERMS</span>
              <h3>Investment &amp; Policy Notes</h3>
              <p class="cc-doc-note-block"><strong>Investment / Setup Requirement:</strong><br>${esc(proposalState.investmentNote)}</p>
              <p class="cc-doc-note-block"><strong>Terms &amp; Settlement Notes:</strong><br>${esc(proposalState.customNotes)}</p>
            </div>
          </section>

          <div class="cc-doc-footer">
            <div class="cc-doc-sign">
              <div class="cc-doc-sign-line"></div>
              <strong>Authorized Signatory</strong>
              <span>${esc(proposalState.companyName)}</span>
              <small>${esc([proposalState.companyPhone, proposalState.companyEmail].filter(Boolean).join(' · ') || 'Head Office')}</small>
            </div>
            <div class="cc-doc-sign">
              <div class="cc-doc-sign-line"></div>
              <strong>Partner / Applicant Acceptance</strong>
              <span>${esc(proposalState.partnerName || 'Partner Signature')}</span>
              <small>${esc(proposalState.territory || pt.defaultTerritory)}</small>
            </div>
          </div>
        `;
        const logoImg = doc.querySelector('.cc-doc-logo');
        if (logoImg) {
          logoImg.addEventListener('error', () => {
            if (!logoImg.dataset.fallbackApplied) {
              logoImg.dataset.fallbackApplied = '1';
              logoImg.src = '/brand/logo.jpg';
            }
          });
        }
      }

      container.querySelectorAll('[data-proposal-role]').forEach(btn => {
        btn.onclick = () => {
          const nextKey = btn.dataset.proposalRole;
          const prevType = PROPOSAL_TYPES.find(x => x.key === proposalRole);
          const nextType = PROPOSAL_TYPES.find(x => x.key === nextKey);
          proposalRole = nextKey;
          if (nextType) {
            if (!proposalState.territory || proposalState.territory === prevType?.defaultTerritory) {
              proposalState.territory = nextType.defaultTerritory;
            }
            if (!proposalState.investmentNote || proposalState.investmentNote === prevType?.investmentNote) {
              proposalState.investmentNote = nextType.investmentNote;
            }
            if (!proposalState.monthlyUnits || Number(proposalState.monthlyUnits) === prevType?.defaultUnits) {
              proposalState.monthlyUnits = nextType.defaultUnits;
            }
            proposalState.customRatePerUnit = '';
          }
          renderProposalTab(container);
        };
      });

      container.querySelectorAll('[data-prop]').forEach(el => {
        const key = el.dataset.prop;
        el.addEventListener('input', () => {
          proposalState[key] = el.value;
          drawDocument();
        });
      });

      container.querySelectorAll('[data-prop-check]').forEach(el => {
        const key = el.dataset.propCheck;
        el.addEventListener('change', () => {
          proposalState[key] = el.checked;
          drawDocument();
        });
      });

      container.querySelectorAll('[data-prop-select]').forEach(el => {
        const key = el.dataset.propSelect;
        el.addEventListener('change', () => {
          proposalState[key] = el.value;
          drawDocument();
        });
      });

      container.querySelector('#cc-prop-print').onclick = () => {
        document.body.classList.add('cc-print-proposal');
        window.print();
      };

      container.querySelector('#cc-prop-copy').onclick = async () => {
        const pt = PROPOSAL_TYPES.find(x => x.key === proposalRole) || PROPOSAL_TYPES[0];
        const summary = getRoleSummary(pt.key);
        const units = Math.max(1, Math.floor(Number(proposalState.monthlyUnits) || pt.defaultUnits));
        const monthly = round2(units * summary.effectiveRate);
        const text = [
          `${proposalState.companyName} — ${pt.headline}`,
          `Ref: ${proposalState.referenceNo} | Date: ${proposalState.proposalDate}`,
          `Prepared For: ${proposalState.partnerName} (${proposalState.territory})`,
          `Rate / Unit: ${formatRs(summary.effectiveRate)} | Monthly (${units} units): ${formatRs(monthly)} | Annual: ${formatRs(monthly * 12)}`,
          '',
          'Key Benefits:',
          ...pt.benefits.map(b => `- ${b}`),
          '',
          `Contact: ${[proposalState.companyPhone, proposalState.companyEmail, proposalState.companyAddress].filter(Boolean).join(' | ')}`
        ].join('\n');
        try {
          await navigator.clipboard.writeText(text);
          toast('Proposal summary copied to clipboard');
        } catch {
          toast('Unable to copy automatically; use Print / Save PDF');
        }
      };

      drawDocument();
    }

    function downloadCsv(rows, name) {
      if (!rows.length) return toast('No records to export');
      const keys = [...new Set(rows.flatMap(Object.keys))];
      const quote = v => '"' + String(v ?? '').replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"';
      const blob = new Blob(
        ['\uFEFF' + [keys, ...rows.map(r => keys.map(k => r[k]))].map(row => row.map(quote).join(',')).join('\r\n')],
        { type: 'text/csv;charset=utf-8' }
      );
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name + '.csv';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }

    renderShell();
  };
})();
