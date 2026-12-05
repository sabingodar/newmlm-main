(() => {
  const paths={dashboard:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',products:'m12 3 9 5-9 5-9-5 9-5 M3 8v9l9 5 9-5V8 M12 13v9 M7.5 5.5l9 5',orders:'M6 3h12v19l-3-2-3 2-3-2-3 2V3 M9 7h6 M9 11h6 M9 15h3',plans:'M4 5h16v14H4z M4 9h16 M8 15h3',deposits:'M12 3v12 m-5-5 5 5 5-5 M4 15v6h16v-6',withdrawals:'M12 16V4 m-5 5 5-5 5 5 M4 15v6h16v-6',ranks:'m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6',pins:'M15 10a5 5 0 1 0-5 5 L3 22 M6 19l-2-2 M9 16l-2-2',leads:'M4 4h16v12H4z M8 20h8 M12 16v4 M7 12l3-3 3 2 4-5',tickets:'M4 14v-3a8 8 0 0 1 16 0v3 M4 12H2v6h5v-6H4 M20 12h2v6h-5v-6h3 M19 18c0 3-3 3-7 3',centers:'m3 10 9-7 9 7 M5 9v12h14V9 M9 21v-7h6v7',tasks:'M9 3h6v4H9z M9 5H5v16h14V5h-4 M8 13l2 2 5-5',reports:'M4 3v18h17 M8 17v-5 M13 17V7 M18 17v-8',settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1 1-3','commission-calculation':'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2 M8 7h8 M8 11h2 M12 11h4 M8 15h2 M12 15h4',archive:'M3 3h18v5H3z M5 8v13h14V8 M9 12h6',arrow:'M4 12h16 m-6-6 6 6-6 6',refresh:'M20 7v5h-5 M4 17v-5h5 M6 6a8 8 0 0 1 14 6 M18 18a8 8 0 0 1-14-6',calendar:'M4 5h16v16H4z M8 2v6 M16 2v6 M4 10h16'};
  const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]||paths.ranks}"/></svg>`;
  window.businessIcons=Object.fromEntries(Object.keys(paths).map(k=>[k,icon(k)]));
  window.businessIcons.affiliates=icon('ranks');
  window.bindWorkspaceMenuSearch = sidebar => {
    const nav = sidebar.querySelector('nav');
    const groups = [...nav.querySelectorAll('.nav-group')].map(group => ({
      group,
      label: group.querySelector('.nav-label').textContent.toLowerCase(),
      items: [...group.querySelectorAll('a, button')].map(link => ({
        link,
        label: link.textContent.trim().toLowerCase()
      }))
    }));
    const search = document.createElement('div');
    search.className = 'workspace-menu-search';
    search.innerHTML = '<input type="search" placeholder="Search menu" aria-label="Search menu"><p role="status" hidden>No matching menu items.</p>';
    nav.before(search);
    search.querySelector('input').addEventListener('input', event => {
      const query = event.target.value.trim().toLowerCase();
      let hasMatches = false;
      for (const {group, label, items} of groups) {
        const matchesGroup = label.includes(query);
        let visible = false;
        for (const item of items) {
          item.link.hidden = !matchesGroup && !item.label.includes(query);
          visible ||= !item.link.hidden;
        }
        group.hidden = !visible;
        hasMatches ||= visible;
      }
      search.querySelector('[role=status]').hidden = hasMatches;
      nav.scrollTop = 0;
    });
  };
  window.businessNavigation=(labels)=>[
    ['WORKSPACE',['dashboard','users','products','orders']],
    ['FINANCE & NETWORK',['payment-settings','reward-settings','commission-settings','commission-calculation','deposits','withdrawals','plans','ranks','affiliates','pins']],
    ['OPERATIONS',['stock-transfers','dispatch-stock','dispatch-commissions','leads','tickets','dispatch-center','service-centers','tasks']],
    ['ADMINISTRATION',['manage-admins','benefits','reports','settings','archive']]
  ].filter(([,keys])=>keys.some(k=>!window.adminCanView||window.adminCanView(k))).map(([title,keys])=>`<div class="nav-group"><span class="nav-label">${title}</span>${keys.filter(k=>!window.adminCanView||window.adminCanView(k)).map(k=>`<a href="/admin/${k}" data-nav="${k}"><span>${icon(k==='affiliates'?'ranks':['dispatch-center','service-centers'].includes(k)?'centers':k==='manage-admins'?'users':k==='commission-settings'?'settings':k==='benefits'?'pins':k)}</span>${labels[k]}</a>`).join('')}</div>`).join('');
  window.businessDashboard=(d,esc,money)=>{
    const date=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kathmandu'});
    const max=Math.max(d.approvedDeposits,d.approvedWithdrawals,1),depositWidth=Math.max(0,d.approvedDeposits/max*430),withdrawWidth=Math.max(0,d.approvedWithdrawals/max*430);
    const stats=[['Total members',d.counts.users,'users','Your growing community'],['Products',d.counts.products,'products','Across your catalogue'],['Total orders',d.counts.orders,'orders',`${d.pendingOrders} awaiting confirmation`],['Pending approvals',d.pendingDeposits+d.pendingWithdrawals,'deposits','Deposits & withdrawals']];
    const statusClass=s=>['Confirmed','Delivered','Approved'].includes(s)?'good':['Cancelled','Rejected'].includes(s)?'bad':'pending';
    return `<section class="executive-heading"><div><div class="executive-kicker"><span></span> DYNAMIC LIFE SUCCESS / ADMINISTRATION</div><h1>Business overview<span>.</span></h1><p>A clear picture of your business. Every detail, connected.</p></div><div class="executive-tools"><span class="executive-date">${icon('calendar')}${esc(date)}</span><button class="button" id="refresh-dashboard">${icon('refresh')} Refresh</button></div></section>
      <section class="executive-banner"><div class="banner-copy"><span class="eyebrow">DYNAMIC BUSINESS. INFINITE SUCCESS.</span><h2>Moving forward.<br><span>Growing together.</span></h2><p>Your members, commerce and financial activity.<br>One workspace to keep it all in perspective.</p><a href="/admin/orders" data-go="orders" class="banner-link">Manage your business ${icon('arrow')}</a></div><div class="banner-graphic" aria-hidden="true"><svg viewBox="0 0 440 240" fill="none"><circle cx="330" cy="130" r="112"/><circle cx="330" cy="130" r="82"/><circle cx="330" cy="130" r="52"/><path d="M20 240 150 110l68 55L363 20 M250 20h113v113"/><path d="M80 240 210 110l68 55L423 20"/></svg><span class="banner-caption">BUILT ON PEOPLE. DRIVEN BY PROGRESS.</span></div></section>
      <div class="executive-stats">${stats.map(([title,value,key,note],i)=>`<a href="/admin/${key}" data-go="${key}" class="executive-stat"><div class="stat-top"><span>${esc(title)}</span><span class="stat-icon stat-icon-${i}">${icon(key)}</span></div><strong>${Number(value||0).toLocaleString('en-NP')}</strong><div class="stat-bottom"><small>${esc(note)}</small>${icon('arrow')}</div></a>`).join('')}</div>
      <div class="executive-columns"><section class="panel finance-panel"><div class="section-head"><div><span class="panel-kicker">FINANCIAL SNAPSHOT</span><h2>Capital in motion</h2></div><span class="period-label">All-time · NPR</span></div><div class="finance-totals"><div><span><i class="legend-dot blue"></i>Approved deposits</span><strong>${money(d.approvedDeposits)}</strong></div><div><span><i class="legend-dot gold"></i>Approved withdrawals</span><strong>${money(d.approvedWithdrawals)}</strong></div></div><div class="comparison-chart"><svg viewBox="0 0 500 112" role="img" aria-label="All-time approved deposits ${esc(money(d.approvedDeposits))}; approved withdrawals ${esc(money(d.approvedWithdrawals))}"><path class="chart-grid" d="M25 5v94 M135 5v94 M245 5v94 M355 5v94 M465 5v94"/><rect class="chart-track" x="25" y="20" width="430" height="21" rx="3"/><rect class="chart-deposit" x="25" y="20" width="${depositWidth}" height="21" rx="3"/><rect class="chart-track" x="25" y="66" width="430" height="21" rx="3"/><rect class="chart-withdraw" x="25" y="66" width="${withdrawWidth}" height="21" rx="3"/></svg></div><div class="finance-foot"><span>Approved records · all time</span><a href="/admin/reports" data-go="reports">View activity ${icon('arrow')}</a></div></section>
      <section class="panel attention-panel"><div class="section-head"><div><span class="panel-kicker">YOUR NEXT STEPS</span><h2>Needs your attention</h2></div><span class="attention-dot"></span></div><div class="attention-list">${[['orders',d.pendingOrders,'Orders to confirm','Review new customer orders'],['deposits',d.pendingDeposits,'Deposits to review','Check payment references'],['products',d.lowStock,'Stock to check','Products with 5 units or less']].map(([key,count,title,note])=>`<a href="/admin/${key}" data-go="${key}"><span class="attention-icon">${icon(key)}</span><div><strong>${title}</strong><small>${note}</small></div><b>${count}</b>${icon('arrow')}</a>`).join('')}</div><div class="support-summary">${icon('tickets')}<span>${d.openTickets} open support tickets</span><a href="/admin/tickets" data-go="tickets">Open support ${icon('arrow')}</a></div></section></div>
      <section class="panel executive-orders"><div class="section-head"><div><span class="panel-kicker">COMMERCE</span><h2>Recent orders</h2></div><a href="/admin/orders" data-go="orders" class="section-link">View all orders ${icon('arrow')}</a></div><div class="table-scroll"><table><thead><tr><th>ORDER REFERENCE</th><th>CUSTOMER</th><th>AMOUNT</th><th>STATUS</th><th>DATE</th><th><span class="visually-hidden">Action</span></th></tr></thead><tbody>${d.recentOrders.length?d.recentOrders.map(o=>{const customer=String(o.customer||'').split('\n');return `<tr><td class="order-reference">${esc(o.legacyOrder||`#${o.id}`)}</td><td><span class="customer-name">${esc(customer[0])}</span>${customer[1]?`<small class="customer-id">${esc(customer[1])}</small>`:''}</td><td class="order-amount">${money(o.amount)}</td><td><span class="badge ${statusClass(o.status)}"><i></i>${esc(o.status)}</span></td><td class="order-date">${esc(o.legacyDate||o.created?.slice(0,10))}</td><td><a class="order-open" href="/admin/orders" data-go="orders" aria-label="Open orders for ${esc(o.legacyOrder||o.id)}">${icon('arrow')}</a></td></tr>`;}).join(''):'<tr><td colspan="6"><div class="empty">Your recent orders will appear here.</div></td></tr>'}</tbody></table></div></section>
      <section class="workspace-shortcuts"><div><span class="panel-kicker">KEEP BUSINESS MOVING</span><h2>Everything you need. Within reach.</h2></div><div>${[['users','Members'],['products','Inventory'],['leads','CRM leads'],['reports','Reports']].map(([k,title])=>`<a href="/admin/${k}" data-go="${k}">${icon(k)}${title}${icon('arrow')}</a>`).join('')}</div></section>`;
  };
})();
