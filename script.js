// ── DATA STORE ──────────────────────────────────────────────────────────────
let transactions = JSON.parse(localStorage.getItem('ss_tx') || '[]');
let goals = JSON.parse(localStorage.getItem('ss_goals') || '[]');

// Seed demo data if empty
if (transactions.length === 0) {
  const now = new Date();
  const y = now.getFullYear(), m = now.getMonth();
  const d = (dd, mo=m) => new Date(y, mo, dd).toISOString().split('T')[0];
  transactions = [
    {id:1, type:'income',  desc:'Monthly Salary',   category:'Income',        amount:45000, date:d(1),  merchant:'Employer'},
    {id:2, type:'expense', desc:'Swiggy dinner',     category:'Food',          amount:380,   date:d(2),  merchant:'Swiggy'},
    {id:3, type:'expense', desc:'Electricity bill',  category:'Bills',         amount:1200,  date:d(3),  merchant:'TSSPDCL'},
    {id:4, type:'expense', desc:'Uber to office',    category:'Transport',     amount:145,   date:d(4),  merchant:'Uber'},
    {id:5, type:'expense', desc:'Amazon order',      category:'Shopping',      amount:2100,  date:d(5),  merchant:'Amazon'},
    {id:6, type:'expense', desc:'Gym membership',    category:'Health',        amount:999,   date:d(6),  merchant:'Cult Fit'},
    {id:7, type:'expense', desc:'Netflix subscription', category:'Entertainment', amount:649, date:d(8), merchant:'Netflix'},
    {id:8, type:'expense', desc:'Zomato lunch',      category:'Food',          amount:250,   date:d(9),  merchant:'Zomato'},
    {id:9, type:'expense', desc:'Mobile recharge',   category:'Bills',         amount:299,   date:d(10), merchant:'Airtel'},
    {id:10,type:'expense', desc:'SIP Investment',    category:'Savings',       amount:5000,  date:d(10), merchant:'Zerodha'},
    {id:11,type:'expense', desc:'Medicine',          category:'Health',        amount:450,   date:d(12), merchant:'Apollo Pharmacy'},
    {id:12,type:'expense', desc:'Petrol',            category:'Transport',     amount:800,   date:d(14), merchant:'HP Petrol'},
    {id:13,type:'income',  desc:'Freelance project', category:'Income',        amount:8000,  date:d(15), merchant:'Client'},
    {id:14,type:'expense', desc:'Myntra clothes',    category:'Shopping',      amount:1800,  date:d(16), merchant:'Myntra'},
    {id:15,type:'expense', desc:'Pizza Hut',         category:'Food',          amount:620,   date:d(18), merchant:'Pizza Hut'},
    {id:16,type:'expense', desc:'Internet bill',     category:'Bills',         amount:699,   date:d(20), merchant:'Jio'},
    {id:17,type:'expense', desc:'Movie tickets',     category:'Entertainment', amount:500,   date:d(22), merchant:'PVR'},
    {id:18,type:'expense', desc:'Grocery - BigBazaar',category:'Food',         amount:1200,  date:d(23), merchant:'Big Bazaar'},
    // previous month
    {id:19,type:'income',  desc:'Salary',            category:'Income',        amount:45000, date:d(1,m-1),  merchant:'Employer'},
    {id:20,type:'expense', desc:'Rent',              category:'Bills',         amount:9000,  date:d(2,m-1),  merchant:'Landlord'},
    {id:21,type:'expense', desc:'Swiggy food',       category:'Food',          amount:1800,  date:d(5,m-1),  merchant:'Swiggy'},
    {id:22,type:'expense', desc:'Transport',         category:'Transport',     amount:1200,  date:d(8,m-1),  merchant:'Uber/Ola'},
    {id:23,type:'expense', desc:'Shopping',          category:'Shopping',      amount:3200,  date:d(12,m-1), merchant:'Amazon'},
    {id:24,type:'expense', desc:'Bills',             category:'Bills',         amount:2000,  date:d(15,m-1), merchant:'Utilities'},
    {id:25,type:'expense', desc:'SIP',               category:'Savings',       amount:5000,  date:d(1,m-1),  merchant:'Zerodha'},
  ];
  save();
}

if (goals.length === 0) {
  goals = [
    {id:1, name:'Emergency Fund', target:100000, saved:32000, deadline:'2025-12-31'},
    {id:2, name:'Laptop Upgrade', target:80000, saved:45000, deadline:'2025-09-30'},
    {id:3, name:'Vacation – Goa', target:25000, saved:18000, deadline:'2025-06-30'},
  ];
  localStorage.setItem('ss_goals', JSON.stringify(goals));
}

function save() {
  localStorage.setItem('ss_tx', JSON.stringify(transactions));
}

let nextId = transactions.length ? Math.max(...transactions.map(t=>t.id)) + 1 : 1;

// ── CATEGORY CONFIG ──────────────────────────────────────────────────────────
const CAT_META = {
  Food:          { icon:'🍔', color:'#f97316', cls:'cat-food' },
  Transport:     { icon:'🚗', color:'#3b82f6', cls:'cat-transport' },
  Shopping:      { icon:'🛍️', color:'#a855f7', cls:'cat-shopping' },
  Bills:         { icon:'💡', color:'#ef4444', cls:'cat-bills' },
  Health:        { icon:'💊', color:'#10b981', cls:'cat-health' },
  Entertainment: { icon:'🎬', color:'#f59e0b', cls:'cat-entertainment' },
  Savings:       { icon:'💰', color:'#06b6d4', cls:'cat-savings' },
  Income:        { icon:'💵', color:'#34d399', cls:'cat-income' },
  Other:         { icon:'📦', color:'#6b7280', cls:'cat-other' },
};

// ── AUTO-CLASSIFY ────────────────────────────────────────────────────────────
const RULES = [
  { keywords: ['swiggy','zomato','pizza','burger','restaurant','cafe','food','lunch','dinner','breakfast','chai','tea','coffee','grocer','big bazaar','dmart','blinkit','instamart'], cat:'Food' },
  { keywords: ['uber','ola','petrol','diesel','bus','metro','auto','taxi','train','rapido','fuel','hp petrol'], cat:'Transport' },
  { keywords: ['amazon','flipkart','myntra','mall','cloth','shirt','jeans','shoes','dress','meesho','ajio','nykaa'], cat:'Shopping' },
  { keywords: ['electricity','internet','mobile','water','rent','maintenance','bill','airtel','jio','bsnl','tata sky','netflix subscription','wifi','tsspdcl'], cat:'Bills' },
  { keywords: ['hospital','medicine','pharmacy','doctor','gym','cult','healthify','apollo','medplus','dentist','clinic','health'], cat:'Health' },
  { keywords: ['netflix','spotify','hotstar','prime','movie','cinema','game','pvr','inox','entertainment','concert'], cat:'Entertainment' },
  { keywords: ['fd','savings','investment','deposit','sip','zerodha','groww','mutual fund','ppf','nps','rd'], cat:'Savings' },
];

function classify(desc) {
  const lower = desc.toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some(k => lower.includes(k))) return rule.cat;
  }
  return 'Other';
}

function autoClassify() {
  const desc = document.getElementById('tx-desc').value;
  if (document.getElementById('tx-type').value === 'income') return;
  const cat = classify(desc);
  document.getElementById('tx-cat').value = cat;
}

function onTypeChange() {
  const isIncome = document.getElementById('tx-type').value === 'income';
  const catSel = document.getElementById('tx-cat');
  if (isIncome) {
    catSel.innerHTML = '<option value="Income">Income</option>';
  } else {
    catSel.innerHTML = ['Food','Transport','Shopping','Bills','Health','Entertainment','Savings','Other']
      .map(c=>`<option>${c}</option>`).join('');
  }
}

// ── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = n => '₹' + Number(n).toLocaleString('en-IN', {minimumFractionDigits:0});

function getMonthTxs(mo, yr) {
  return transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === mo && d.getFullYear() === yr;
  });
}

function currentMonthTxs() {
  const n = new Date();
  return getMonthTxs(n.getMonth(), n.getFullYear());
}

function expenseSum(txs) { return txs.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0); }
function incomeSum(txs)  { return txs.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0); }

function catTotals(txs) {
  const m = {};
  txs.filter(t=>t.type==='expense').forEach(t => { m[t.category] = (m[t.category]||0) + t.amount; });
  return m;
}

function txBadge(tx) {
  const m = CAT_META[tx.category] || CAT_META.Other;
  return `<span class="cat-pill ${m.cls}">${tx.category}</span>`;
}

function txHTML(tx, showDel=false) {
  const m = CAT_META[tx.category] || CAT_META.Other;
  const amtCls = tx.type === 'income' ? 'income' : 'expense';
  const sign   = tx.type === 'income' ? '+' : '-';
  const d = new Date(tx.date).toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'});
  return `
    <div class="tx-item">
      <div class="tx-icon" style="background:${m.color}22">${m.icon}</div>
      <div class="tx-info">
        <div class="tx-name">${tx.desc}</div>
        <div class="tx-meta">${d} · ${tx.merchant || ''} ${txBadge(tx)}</div>
      </div>
      <div class="tx-amount ${amtCls}">${sign}${fmt(tx.amount)}</div>
      ${showDel ? `<button class="del-btn" onclick="delTx(${tx.id})">✕</button>` : ''}
    </div>`;
}

// ── ADD TRANSACTION ───────────────────────────────────────────────────────────
function addTransaction() {
  const type   = document.getElementById('tx-type').value;
  const amount = parseFloat(document.getElementById('tx-amount').value);
  const desc   = document.getElementById('tx-desc').value.trim();
  const cat    = document.getElementById('tx-cat').value;
  const date   = document.getElementById('tx-date').value || new Date().toISOString().split('T')[0];
  const merchant = document.getElementById('tx-merchant').value.trim();

  if (!desc || !amount || amount <= 0) { showToast('Fill description & amount!', true); return; }

  transactions.unshift({ id: nextId++, type, desc, category: type==='income'?'Income':cat, amount, date, merchant });
  save();
  clearForm();
  showToast('Transaction saved!');
  renderAll();
}

function clearForm() {
  ['tx-amount','tx-desc','tx-merchant'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('tx-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('tx-type').value = 'expense';
  onTypeChange();
}

function delTx(id) {
  transactions = transactions.filter(t => t.id !== id);
  save();
  renderAll();
  showToast('Deleted');
}

// ── CHARTS ───────────────────────────────────────────────────────────────────
let charts = {};

function destroyChart(id) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}

function renderBarChart() {
  destroyChart('bar');
  const months = [];
  const expData = [], incData = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const mo = (now.getMonth() - i + 12) % 12;
    const yr = now.getFullYear() - (now.getMonth() - i < 0 ? 1 : 0);
    const txs = getMonthTxs(mo, yr);
    months.push(new Date(yr, mo).toLocaleString('default', {month:'short'}));
    expData.push(expenseSum(txs));
    incData.push(incomeSum(txs));
  }
  const ctx = document.getElementById('barChart').getContext('2d');
  charts['bar'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [
        { label:'Income',  data: incData, backgroundColor:'rgba(52,211,153,0.7)', borderRadius:6 },
        { label:'Expense', data: expData, backgroundColor:'rgba(248,113,113,0.7)', borderRadius:6 },
      ]
    },
    options: { plugins:{legend:{labels:{color:'#e8eaf2',font:{family:'DM Sans'}}}}, scales:{x:{ticks:{color:'#7880a0'},grid:{color:'#252a3a'}}, y:{ticks:{color:'#7880a0', callback:v=>'₹'+v.toLocaleString('en-IN')},grid:{color:'#252a3a'}}}, responsive:true }
  });
}

function renderDoughnut() {
  destroyChart('doughnut');
  const txs = currentMonthTxs();
  const totals = catTotals(txs);
  const labels = Object.keys(totals);
  const values = Object.values(totals);
  const colors = labels.map(l => CAT_META[l]?.color || '#6b7280');
  const ctx = document.getElementById('doughnutChart').getContext('2d');
  charts['doughnut'] = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets:[{ data:values, backgroundColor:colors, borderWidth:0, hoverOffset:8 }] },
    options: { plugins:{legend:{position:'right',labels:{color:'#e8eaf2',font:{family:'DM Sans'},boxWidth:12}}}, cutout:'65%', responsive:true }
  });
}

function renderCatBar(mo, yr) {
  destroyChart('catbar');
  const txs = getMonthTxs(mo, yr);
  const totals = catTotals(txs);
  const sorted = Object.entries(totals).sort((a,b)=>b[1]-a[1]);
  const ctx = document.getElementById('catBarChart').getContext('2d');
  charts['catbar'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sorted.map(([k])=>k),
      datasets:[{ data: sorted.map(([,v])=>v), backgroundColor: sorted.map(([k])=>CAT_META[k]?.color||'#6b7280'), borderRadius:8 }]
    },
    options: { indexAxis:'y', plugins:{legend:{display:false}}, scales:{x:{ticks:{color:'#7880a0',callback:v=>'₹'+v.toLocaleString('en-IN')},grid:{color:'#252a3a'}},y:{ticks:{color:'#e8eaf2'},grid:{color:'#252a3a'}}}, responsive:true }
  });
}

function renderLine(mo, yr) {
  destroyChart('line');
  const txs = getMonthTxs(mo, yr).filter(t=>t.type==='expense');
  const daysInMonth = new Date(yr, mo+1, 0).getDate();
  const dailyMap = {};
  txs.forEach(t => {
    const day = new Date(t.date).getDate();
    dailyMap[day] = (dailyMap[day]||0) + t.amount;
  });
  const labels = Array.from({length:daysInMonth},(_,i)=>i+1);
  const data   = labels.map(d=>dailyMap[d]||0);
  const ctx = document.getElementById('lineChart').getContext('2d');
  charts['line'] = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets:[{ label:'Daily Spend', data, borderColor:'#5b8af4', backgroundColor:'rgba(91,138,244,0.1)', fill:true, tension:0.4, pointRadius:3, pointBackgroundColor:'#5b8af4' }] },
    options: { plugins:{legend:{display:false}}, scales:{x:{ticks:{color:'#7880a0'},grid:{color:'#252a3a'}},y:{ticks:{color:'#7880a0',callback:v=>'₹'+v.toLocaleString('en-IN')},grid:{color:'#252a3a'}}}, responsive:true }
  });
}

function renderCompare() {
  destroyChart('compare');
  const now = new Date();
  const months = [];
  const data6 = [];
  for (let i=5;i>=0;i--) {
    const mo = (now.getMonth()-i+12)%12;
    const yr = now.getFullYear() - (now.getMonth()-i<0?1:0);
    months.push(new Date(yr,mo).toLocaleString('default',{month:'short'}));
    data6.push(expenseSum(getMonthTxs(mo,yr)));
  }
  const ctx = document.getElementById('compareChart').getContext('2d');
  charts['compare'] = new Chart(ctx, {
    type:'line',
    data:{ labels:months, datasets:[{ label:'Expenses', data:data6, borderColor:'#a78bfa', backgroundColor:'rgba(167,139,250,0.1)', fill:true, tension:0.4, pointRadius:5, pointBackgroundColor:'#a78bfa' }] },
    options:{ plugins:{legend:{labels:{color:'#e8eaf2',font:{family:'DM Sans'}}}}, scales:{x:{ticks:{color:'#7880a0'},grid:{color:'#252a3a'}},y:{ticks:{color:'#7880a0',callback:v=>'₹'+v.toLocaleString('en-IN')},grid:{color:'#252a3a'}}}, responsive:true }
  });
}

// ── RENDER FUNCTIONS ──────────────────────────────────────────────────────────
function renderStats() {
  const now = new Date();
  const curr = currentMonthTxs();
  const prev = getMonthTxs((now.getMonth()-1+12)%12, now.getFullYear()-(now.getMonth()===0?1:0));
  const inc = incomeSum(curr), exp = expenseSum(curr);
  const prevExp = expenseSum(prev);
  const net = inc - exp;
  const diff = prevExp ? ((exp - prevExp)/prevExp*100).toFixed(1) : 0;
  const diffClass = diff > 0 ? 'down' : 'up';
  const diffSign  = diff > 0 ? '↑' : '↓';

  document.getElementById('stats-grid').innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Total Income</div>
      <div class="stat-value green">${fmt(inc)}</div>
      <div class="stat-sub">This month</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Total Expenses</div>
      <div class="stat-value red">${fmt(exp)}</div>
      <div class="stat-sub"><span class="${diffClass}">${diffSign} ${Math.abs(diff)}%</span> vs last month</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Net Balance</div>
      <div class="stat-value ${net>=0?'green':'red'}">${fmt(Math.abs(net))}</div>
      <div class="stat-sub">${net>=0?'Surplus':'Deficit'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Transactions</div>
      <div class="stat-value blue">${curr.length}</div>
      <div class="stat-sub">This month</div>
    </div>`;

  document.getElementById('current-month-label').textContent =
    now.toLocaleString('default',{month:'long',year:'numeric'});
}

function renderRecentTx() {
  const el = document.getElementById('recent-tx');
  const recent = [...transactions].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,5);
  el.innerHTML = recent.length ? recent.map(t=>txHTML(t)).join('') : '<div class="empty"><div class="emoji">📭</div><p>No transactions yet</p></div>';
}

function renderInsights() {
  const txs = currentMonthTxs();
  const totals = catTotals(txs);
  const sorted = Object.entries(totals).sort((a,b)=>b[1]-a[1]);
  const totalExp = expenseSum(txs);
  const items = [];

  if (sorted.length) {
    const [topCat, topAmt] = sorted[0];
    items.push({ icon: CAT_META[topCat]?.icon||'📦', title:`Highest: ${topCat}`, desc:`${fmt(topAmt)} (${(topAmt/totalExp*100).toFixed(0)}% of total spending)`, bg:'rgba(91,138,244,0.1)' });
  }

  const savTx = txs.filter(t=>t.category==='Savings');
  const savAmt = savTx.reduce((s,t)=>s+t.amount,0);
  const inc = incomeSum(txs);
  if (inc > 0) {
    const pct = (savAmt/inc*100).toFixed(0);
    const good = pct >= 20;
    items.push({ icon: good?'🎯':'⚠️', title:`Savings Rate: ${pct}%`, desc: good ? 'Great job! You are saving well this month.' : 'Try to save at least 20% of your income.', bg: good?'rgba(52,211,153,0.1)':'rgba(251,191,36,0.1)' });
  }

  const now = new Date();
  const dayOfMonth = now.getDate();
  if (totalExp > 0 && dayOfMonth > 0) {
    const dailyAvg = (totalExp / dayOfMonth).toFixed(0);
    items.push({ icon:'📊', title:`Daily Average: ${fmt(dailyAvg)}`, desc:`Projected monthly expense: ${fmt(dailyAvg * new Date(now.getFullYear(), now.getMonth()+1, 0).getDate())}`, bg:'rgba(167,139,250,0.1)' });
  }

  if (sorted.length >= 2) {
    const [,a] = sorted[0]; const [,b] = sorted[1];
    if (a > b*2) items.push({ icon:'🔍', title:'Spending Imbalance', desc:`${sorted[0][0]} spending is more than 2× your second-highest category.`, bg:'rgba(248,113,113,0.1)' });
  }

  const el = document.getElementById('insights-list');
  el.innerHTML = items.slice(0,4).map(i=>`
    <div class="insight-item">
      <div class="insight-icon" style="background:${i.bg}">${i.icon}</div>
      <div class="insight-text">
        <div class="insight-title">${i.title}</div>
        <div class="insight-desc">${i.desc}</div>
      </div>
    </div>`).join('') || '<div class="empty"><p>Add transactions to see insights</p></div>';
}

function renderTransactions() {
  const catF  = document.getElementById('filter-cat').value;
  const typeF = document.getElementById('filter-type').value;
  let txs = [...transactions].sort((a,b)=>new Date(b.date)-new Date(a.date));
  if (catF)  txs = txs.filter(t=>t.category===catF);
  if (typeF) txs = txs.filter(t=>t.type===typeF);
  const el = document.getElementById('all-tx');
  el.innerHTML = txs.length ? txs.map(t=>txHTML(t,true)).join('') : '<div class="empty"><div class="emoji">🔍</div><p>No transactions match this filter</p></div>';
}

// ── ANALYTICS ────────────────────────────────────────────────────────────────
let selectedMo, selectedYr;
function initAnalytics() {
  const now = new Date();
  selectedMo = now.getMonth(); selectedYr = now.getFullYear();
  const btns = document.getElementById('month-btns');
  btns.innerHTML = '';
  for (let i=5;i>=0;i--) {
    const mo = (now.getMonth()-i+12)%12;
    const yr = now.getFullYear()-(now.getMonth()-i<0?1:0);
    const label = new Date(yr,mo).toLocaleString('default',{month:'long',year:'numeric'});
    const btn = document.createElement('button');
    btn.className='month-btn'+(i===0?' active':'');
    btn.textContent=label;
    btn.onclick=()=>{
      document.querySelectorAll('.month-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      selectedMo=mo; selectedYr=yr;
      renderAnalyticsContent();
    };
    btns.appendChild(btn);
  }
  renderAnalyticsContent();
}

function renderAnalyticsContent() {
  const txs = getMonthTxs(selectedMo, selectedYr);
  const inc = incomeSum(txs), exp = expenseSum(txs), net = inc - exp;
  const catTot = catTotals(txs);
  const topCat = Object.entries(catTot).sort((a,b)=>b[1]-a[1])[0];

  document.getElementById('analytics-stats').innerHTML = `
    <div class="stat-card"><div class="stat-label">Income</div><div class="stat-value green">${fmt(inc)}</div></div>
    <div class="stat-card"><div class="stat-label">Expenses</div><div class="stat-value red">${fmt(exp)}</div></div>
    <div class="stat-card"><div class="stat-label">Net</div><div class="stat-value ${net>=0?'green':'red'}">${fmt(Math.abs(net))}</div></div>
    <div class="stat-card"><div class="stat-label">Top Category</div><div class="stat-value blue" style="font-size:18px">${topCat?topCat[0]:'—'}</div><div class="stat-sub">${topCat?fmt(topCat[1]):''}</div></div>`;

  renderCatBar(selectedMo, selectedYr);
  renderLine(selectedMo, selectedYr);
  renderCompare();
}

// ── GOALS ────────────────────────────────────────────────────────────────────
function renderGoals() {
  const el = document.getElementById('goals-list');
  if (!goals.length) { el.innerHTML = '<div class="empty"><div class="emoji">🎯</div><p>No goals yet. Add one!</p></div>'; return; }
  el.innerHTML = goals.map(g => {
    const pct = Math.min(100, (g.saved / g.target * 100)).toFixed(0);
    const rem = g.target - g.saved;
    const deadline = g.deadline ? new Date(g.deadline).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}) : '—';
    const colors = ['#5b8af4','#34d399','#f59e0b','#a78bfa','#f87171'];
    const color = colors[g.id % colors.length];
    return `
      <div class="goal-item">
        <div class="goal-header">
          <div>
            <div class="goal-name">${g.name}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px">Target: ${fmt(g.target)} · Due: ${deadline}</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="goal-pct">${pct}%</div>
            <button class="del-btn" onclick="delGoal(${g.id})">✕</button>
          </div>
        </div>
        <div class="progress-bar-wrap">
          <div class="progress-bar" style="width:${pct}%;background:${color}"></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:8px;font-size:12px;color:var(--text-muted)">
          <span>Saved: <b style="color:var(--text)">${fmt(g.saved)}</b></span>
          <span>Remaining: <b style="color:var(--text)">${fmt(rem)}</b></span>
        </div>
      </div>`;
  }).join('');
}

function addGoal() {
  const name     = document.getElementById('goal-name').value.trim();
  const target   = parseFloat(document.getElementById('goal-target').value);
  const saved    = parseFloat(document.getElementById('goal-saved').value) || 0;
  const deadline = document.getElementById('goal-deadline').value;
  if (!name || !target) { showToast('Fill name & target!', true); return; }
  const maxId = goals.length ? Math.max(...goals.map(g=>g.id)) + 1 : 1;
  goals.push({ id: maxId, name, target, saved, deadline });
  localStorage.setItem('ss_goals', JSON.stringify(goals));
  ['goal-name','goal-target','goal-saved','goal-deadline'].forEach(id => document.getElementById(id).value='');
  renderGoals();
  showToast('Goal added!');
}

function delGoal(id) {
  goals = goals.filter(g=>g.id!==id);
  localStorage.setItem('ss_goals', JSON.stringify(goals));
  renderGoals();
}

// ── PAGE NAVIGATION ───────────────────────────────────────────────────────────
function showPage(name, el) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  if (el) el.classList.add('active');

  if (name === 'dashboard') { renderStats(); renderRecentTx(); renderInsights(); setTimeout(()=>{ renderBarChart(); renderDoughnut(); }, 50); }
  if (name === 'transactions') renderTransactions();
  if (name === 'analytics') setTimeout(initAnalytics, 50);
  if (name === 'goals') renderGoals();
}

// ── TOAST ─────────────────────────────────────────────────────────────────────
function showToast(msg, err=false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = err ? 'show error' : 'show';
  setTimeout(()=> t.className = '', 2500);
}

// ── RENDER ALL ────────────────────────────────────────────────────────────────
function renderAll() {
  renderStats(); renderRecentTx(); renderInsights();
  renderBarChart(); renderDoughnut();
  renderTransactions(); renderGoals();
}

// ── INIT ──────────────────────────────────────────────────────────────────────
document.getElementById('tx-date').value = new Date().toISOString().split('T')[0];
renderAll();
