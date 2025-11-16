/*
  CryptoDemo – Prototype HTML/CSS/JS (no backend)
  - Navigation: Home, Crypto, Historique, Transaction
  - Networks modal: Orange, Moov, Wave
  - 15 cryptos loaded from data/cryptos.json (fallback inline if fetch fails)
  - Buy flow with modal input, persisted in localStorage
  - History with countdown (1 day = 60s in Demo mode) and auto-completion + gain
  - Transactions (Deposit/Withdraw) simulated, with auto confirm
  - Theme toggle (dark/light), Demo/Real mode toggle
  - Export CSV
*/

// -----------------------------
// Config & State
// -----------------------------
const DEFAULT_DAY_MS_DEMO = 60 * 1000; // 1 min => 1 day
const DEFAULT_DAY_MS_REAL = 24 * 60 * 60 * 1000; // 24h => 1 day

const KEYS = {
  buys: 'buys',
  txs: 'transactions',
  settings: 'settings',
};

const settings = loadSettings();
let DAY_MS = settings.demoMode ? DEFAULT_DAY_MS_DEMO : DEFAULT_DAY_MS_REAL;

const state = {
  cryptos: [],
  page: 'home',
  pendingBuyCryptoId: null,
};

// Ensure appStart for progress computations
if (!settings.appStart) {
  settings.appStart = Date.now();
  saveSettings();
}

// -----------------------------
// Boot
// -----------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Theme
  applyTheme(settings.theme);
  // Toggles UI
  document.getElementById('themeToggle').checked = settings.theme === 'light';
  document.getElementById('modeToggle').checked = settings.demoMode;

  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  // Navigation
  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.page));
  });

  // Networks modal
  const networksBtn = document.getElementById('networksBtn');
  const networksDialog = document.getElementById('networksDialog');
  const closeNetworks = document.getElementById('closeNetworks');
  networksBtn.addEventListener('click', () => networksDialog.showModal());
  closeNetworks.addEventListener('click', () => networksDialog.close());

  // Buy modal controls
  document.getElementById('buyCancel').addEventListener('click', closeBuyModal);
  document.getElementById('buyConfirm').addEventListener('click', confirmBuy);

  // Alert modal control
  document.getElementById('alertOk').addEventListener('click', () => {
    document.getElementById('alertDialog').close();
  });

  // Toggles
  document.getElementById('themeToggle').addEventListener('change', (e) => {
    const light = e.target.checked;
    settings.theme = light ? 'light' : 'dark';
    saveSettings();
    applyTheme(settings.theme);
  });
  document.getElementById('modeToggle').addEventListener('change', (e) => {
    const demo = e.target.checked;
    settings.demoMode = demo;
    DAY_MS = settings.demoMode ? DEFAULT_DAY_MS_DEMO : DEFAULT_DAY_MS_REAL;
    saveSettings();
  });

  // Load data then render
  loadCryptos().then(() => {
    navigate('home');
    startTickers();
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
    }
  });
});

// -----------------------------
// Persistence
// -----------------------------
function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.settings)) || { theme: 'dark', demoMode: true };
  } catch {
    return { theme: 'dark', demoMode: true };
  }
}
function saveSettings() {
  localStorage.setItem(KEYS.settings, JSON.stringify(settings));
}
function loadBuys() {
  try { return JSON.parse(localStorage.getItem(KEYS.buys)) || []; } catch { return []; }
}
function saveBuys(buys) {
  localStorage.setItem(KEYS.buys, JSON.stringify(buys));
}
function loadTxs() {
  try { return JSON.parse(localStorage.getItem(KEYS.txs)) || []; } catch { return []; }
}
function saveTxs(txs) {
  localStorage.setItem(KEYS.txs, JSON.stringify(txs));
}

// -----------------------------
// Data
// -----------------------------
async function loadCryptos() {
  try {
    const res = await fetch('data/cryptos.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('network');
    const list = await res.json();
    state.cryptos = list;
  } catch (e) {
    // Fallback inline
    state.cryptos = [
      { id: 'btc', name: 'Bitcoin', priceStart: 10000, priceEnd: 25000, durationDays: 10, icon: '₿' },
      { id: 'eth', name: 'Ethereum', priceStart: 5000, priceEnd: 11000, durationDays: 8, icon: 'Ξ' },
      { id: 'bnb', name: 'BNB', priceStart: 3000, priceEnd: 6500, durationDays: 7, icon: '🟡' },
      { id: 'ada', name: 'Cardano', priceStart: 1200, priceEnd: 2800, durationDays: 9, icon: 'A' },
      { id: 'sol', name: 'Solana', priceStart: 2500, priceEnd: 5500, durationDays: 10, icon: '◎' },
      { id: 'xrp', name: 'Ripple', priceStart: 800, priceEnd: 1900, durationDays: 6, icon: '✕' },
      { id: 'doge', name: 'Dogecoin', priceStart: 300, priceEnd: 900, durationDays: 5, icon: 'Ð' },
      { id: 'dot', name: 'Polkadot', priceStart: 1100, priceEnd: 2600, durationDays: 12, icon: '•' },
      { id: 'avax', name: 'Avalanche', priceStart: 900, priceEnd: 2100, durationDays: 11, icon: 'A' },
      { id: 'link', name: 'Chainlink', priceStart: 1400, priceEnd: 3100, durationDays: 9, icon: '⛓️' },
      { id: 'ltc', name: 'Litecoin', priceStart: 1600, priceEnd: 3500, durationDays: 8, icon: 'Ł' },
      { id: 'uni', name: 'Uniswap', priceStart: 700, priceEnd: 1700, durationDays: 7, icon: 'U' },
      { id: 'luna', name: 'Terra', priceStart: 1000, priceEnd: 2300, durationDays: 10, icon: '🌕' },
      { id: 'xlm', name: 'Stellar', priceStart: 500, priceEnd: 1200, durationDays: 6, icon: '✦' },
      { id: 'algo', name: 'Algorand', priceStart: 650, priceEnd: 1500, durationDays: 8, icon: 'Ɐ' },
    ];
  }
}

// -----------------------------
// UI Helpers
// -----------------------------
function applyTheme(theme) {
  if (theme === 'light') document.documentElement.classList.add('light');
  else document.documentElement.classList.remove('light');
}
function el(tag, opts = {}) {
  const e = document.createElement(tag);
  if (opts.className) e.className = opts.className;
  if (opts.text) e.textContent = String(opts.text);
  if (opts.html) e.innerHTML = opts.html; // used only for trusted static SVG if needed
  if (opts.attrs) Object.entries(opts.attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}
function fmtAmount(n) {
  return new Intl.NumberFormat('fr-FR').format(n);
}
function pct(n) { return Math.max(0, Math.min(100, n)); }
function showAlert(msg) {
  const d = document.getElementById('alertDialog');
  document.getElementById('alertMessage').textContent = msg;
  d.showModal();
}
function openBuyModal(crypto) {
  state.pendingBuyCryptoId = crypto.id;
  document.getElementById('buyTitle').textContent = `Acheter ${crypto.name}`;
  document.getElementById('buyAmount').value = '';
  document.getElementById('buyDialog').showModal();
}
function closeBuyModal() {
  state.pendingBuyCryptoId = null;
  document.getElementById('buyDialog').close();
}

// -----------------------------
// Animations (reveal on scroll)
// -----------------------------
let revealObserver = null;
function initRevealObserver() {
  if (revealObserver) return;
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
}
function applyRevealAnimations() {
  initRevealObserver();
  const targets = document.querySelectorAll('.card, .kpi, .table tbody tr');
  targets.forEach(el => {
    el.classList.remove('show');
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
}

// -----------------------------
// Navigation
// -----------------------------
function navigate(page) {
  state.page = page;
  updateActiveTab(page);
  switch (page) {
    case 'home': renderHome(); break;
    case 'crypto': renderCrypto(); break;
    case 'history': renderHistory(); break;
    case 'transaction': renderTransaction(); break;
  }
}

function updateActiveTab(page){
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(t => {
    const isActive = t.dataset.page === page;
    t.classList.toggle('active', isActive);
    if (isActive) t.setAttribute('aria-current','page');
    else t.removeAttribute('aria-current');
  });
}

// -----------------------------
// Pages
// -----------------------------
function renderHome() {
  const app = document.getElementById('app');
  app.innerHTML = '';

  const hero = el('section', { className: 'card' });
  const h = el('div', { className: 'row' });
  const left = el('div', { className: 'col' });
  const title = el('div', { className: 'title', text: 'Simulez vos achats de cryptos' });
  const subtitle = el('div', { className: 'subtitle', text: 'Prototype démo — 1 jour = 60 secondes (mode démo activable). Sans backend.' });
  const ctas = el('div', { className: 'row' });
  const c1 = el('button', { className: 'btn primary', text: 'Voir les cryptos' });
  c1.addEventListener('click', () => navigate('crypto'));
  const c2 = el('button', { className: 'btn ghost', text: 'Historique' });
  c2.addEventListener('click', () => navigate('history'));
  left.append(title, subtitle, el('div', { className: 'row', }), ctas);
  ctas.append(c1, c2);
  const right = el('div', { className: 'col' });
  right.append(el('div', { className: 'badge', text: '⚠️ Démo non financière' }));
  h.append(left, right);
  hero.append(h);

  const kpis = el('div', { className: 'kpis' });
  const buys = loadBuys();
  const txs = loadTxs();
  const totalInvesti = buys.reduce((s, b) => s + (b.amount || 0), 0);
  const gains = buys.filter(b => b.completed).reduce((s, b) => s + (b.gain || 0), 0);
  kpis.append(
    kpi('Achats', String(buys.length)),
    kpi('Montant investi', fmtAmount(totalInvesti) + ' FCFA'),
    kpi('Gains cumulés', fmtAmount(gains) + ' FCFA'),
  );

  app.append(hero, kpis);
  applyRevealAnimations();
}
function kpi(label, value) {
  const div = el('div', { className: 'kpi' });
  div.append(el('div', { className: 'subtitle', text: label }), el('div', { className: 'value', text: value }));
  return div;
}

function renderCrypto() {
  const app = document.getElementById('app');
  app.innerHTML = '';

  const header = el('div', { className: 'header' });
  header.append(el('div', { className: 'title', text: 'Cryptos' }));

  const sortRow = el('div', { className: 'row' });
  const sortSel = el('select');
  ;['Tri par défaut','Rendement décroissant','Durée croissante','Durée décroissante'].forEach((t,i)=>{
    const o = el('option', { text: t }); o.value = String(i); sortSel.append(o);
  });
  sortSel.addEventListener('change', () => renderCrypto());
  sortRow.append(el('div', { className: 'subtitle', text: 'Trier' }), sortSel);

  const grid = el('div', { className: 'grid' });

  let list = [...state.cryptos];
  const mode = sortSel.value || '0';
  if (mode === '1') list.sort((a,b)=> (b.priceEnd/b.priceStart) - (a.priceEnd/a.priceStart));
  if (mode === '2') list.sort((a,b)=> a.durationDays - b.durationDays);
  if (mode === '3') list.sort((a,b)=> b.durationDays - a.durationDays);

  list.forEach(c => grid.append(cryptoCard(c)));

  app.append(header, sortRow, grid);
  applyRevealAnimations();
}

function cryptoCard(c) {
  const card = el('div', { className: 'card crypto-card' });
  const top = el('div', { className: 'row' });
  const left = el('div', { className: 'row' });
  const ic = el('div', { className: 'icon', text: c.icon || '◼' });
  const name = el('div', { className: 'col' });
  name.append(el('div', { className: 'name', text: c.name }), el('div', { className: 'meta', text: `Durée ${c.durationDays} jours` }));
  left.append(ic, name);

  const right = el('div', { className: 'col', style: 'align-items:flex-end' });
  const yieldPct = Math.round((c.priceEnd / c.priceStart - 1) * 100);
  right.append(
    el('div', { className: 'subtitle', text: `${fmtAmount(c.priceStart)} → ${fmtAmount(c.priceEnd)} FCFA` }),
    el('div', { className: 'badge', text: `Rendement attendu: ${yieldPct}%` }),
  );

  top.append(left, right);
  card.append(top);

  // Progress vs app start
  const now = Date.now();
  const elapsed = now - (settings.appStart || now);
  const progressPct = pct( (elapsed / (c.durationDays * DAY_MS)) * 100 );
  const prog = el('div', { className: 'progress' });
  const bar = el('span'); bar.style.width = `${progressPct}%`; prog.append(bar);
  card.append(prog);

  const actions = el('div', { className: 'row' });
  const buyBtn = el('button', { className: 'btn small primary', text: 'Acheter' });
  buyBtn.addEventListener('click', () => openBuyModal(c));
  actions.append(buyBtn);
  card.append(actions);

  return card;
}

function renderHistory() {
  const app = document.getElementById('app');
  app.innerHTML = '';

  const header = el('div', { className: 'header' });
  header.append(el('div', { className: 'title', text: 'Historique des achats' }));
  const exportBtn = el('button', { className: 'btn', text: 'Exporter CSV' });
  exportBtn.addEventListener('click', exportCSV);
  header.append(el('div', { className: 'actions' }));
  header.lastChild.append(exportBtn);

  const table = el('table', { className: 'table' });
  const thead = el('thead');
  thead.innerHTML = `<tr>
    <th>Crypto</th>
    <th>Date d’achat</th>
    <th>Montant (FCFA)</th>
    <th>Durée</th>
    <th>Jours restants</th>
    <th>Statut</th>
    <th>Gain</th>
    <th>Action</th>
  </tr>`;
  const tbody = el('tbody');

  const buys = loadBuys();
  buys.forEach(b => {
    const tr = el('tr');
    const c = state.cryptos.find(x => x.id === b.cryptoId) || { name: b.cryptoId };
    const date = new Date(b.dateAchat);

    const remainingMs = (b.dateFin || 0) - Date.now();
    const daysRemaining = Math.max(0, Math.ceil(remainingMs / DAY_MS));
    const status = remainingMs <= 0 ? 'Terminé' : 'En cours';

    // If finished but not marked completed yet -> compute
    if (remainingMs <= 0 && !b.completed) {
      b.completed = true;
      b.completedAt = Date.now();
      b.gain = computeGain(b);
      saveBuys(buys);
    }

    tr.append(
      td(c.name),
      td(date.toLocaleString('fr-FR')),
      td(fmtAmount(b.amount)),
      td(`${b.durationDays} j`),
      td(String(daysRemaining)),
      td(status),
      td(b.completed ? fmtAmount(Math.round(b.gain || 0)) + ' FCFA' : '—'),
    );

    const actionCell = td('');
    if (b.completed && !b.paidOut) {
      const w = el('button', { className: 'btn small', text: 'Retirer' });
      w.addEventListener('click', () => withdrawPayout(b));
      actionCell.append(w);
    } else if (b.paidOut) {
      actionCell.append(el('span', { className: 'badge', text: 'Retiré' }));
    } else {
      actionCell.append(el('span', { className: 'muted', text: '—' }));
    }
    tr.append(actionCell);

    tbody.append(tr);
  });

  table.append(thead, tbody);
  app.append(header, table);
  applyRevealAnimations();
}

function renderTransaction() {
  const app = document.getElementById('app');
  app.innerHTML = '';

  const header = el('div', { className: 'header' });
  header.append(el('div', { className: 'title', text: 'Transactions' }));

  const card = el('div', { className: 'card' });

  const form = el('div', { className: 'form' });
  const typeSel = el('select');
  ;[['deposit','Déposer'],['withdraw','Retirer']].forEach(([v,t])=>{ const o=el('option',{text:t}); o.value=v; typeSel.append(o); });
  const amt = el('input', { attrs: { type: 'number', min: '100', step: '100', placeholder: '1000' }, className: 'input' });
  const net = el('select');
  ;['Orange','Moov','Wave'].forEach(n=>{ const o=el('option',{text:n}); o.value=n; net.append(o); });
  const confirm = el('button', { className: 'btn primary', text: 'Confirmer' });
  confirm.addEventListener('click', () => {
    const amount = Number(amt.value);
    if (!Number.isFinite(amount) || amount <= 0) { showAlert('Montant invalide'); return; }
    addTransaction({ type: typeSel.value, amount, network: net.value });
  });

  form.append(
    labelWrap('Type', typeSel),
    labelWrap('Montant (FCFA)', amt),
    labelWrap('Réseau', net),
    confirm,
  );

  card.append(form);

  const listCard = el('div', { className: 'card' });
  listCard.append(el('div', { className: 'title', text: 'Transactions récentes' }));

  const table = el('table', { className: 'table' });
  const thead = el('thead');
  thead.innerHTML = `<tr>
    <th>ID</th>
    <th>Type</th>
    <th>Montant</th>
    <th>Réseau</th>
    <th>Statut</th>
    <th>Date</th>
  </tr>`;
  const tbody = el('tbody');
  loadTxs().slice().reverse().forEach(tx => {
    const tr = el('tr');
    tr.append(
      td(tx.id),
      td(tx.type === 'deposit' ? 'Dépôt' : 'Retrait'),
      td(fmtAmount(tx.amount) + ' FCFA'),
      td(tx.network),
      td(tx.status),
      td(new Date(tx.createdAt).toLocaleString('fr-FR')),
    );
    tbody.append(tr);
  });
  table.append(thead, tbody);

  app.append(header, card, listCard, table);
  applyRevealAnimations();
}

function labelWrap(text, element) {
  const l = el('label');
  l.textContent = text + ' ';
  l.append(element);
  return l;
}
function td(text) { return el('td', { text }); }

// -----------------------------
// Actions
// -----------------------------
function confirmBuy() {
  const id = state.pendingBuyCryptoId;
  const crypto = state.cryptos.find(c => c.id === id);
  if (!crypto) { showAlert('Crypto introuvable'); return; }
  const amount = Number(document.getElementById('buyAmount').value);
  if (!Number.isFinite(amount) || amount < 100) { showAlert('Montant invalide (>= 100)'); return; }

  const now = Date.now();
  const entry = {
    id: 'b_' + now,
    cryptoId: crypto.id,
    dateAchat: now,
    amount: Math.round(amount),
    priceStart: crypto.priceStart,
    priceEnd: crypto.priceEnd,
    durationDays: crypto.durationDays,
    dateFin: now + crypto.durationDays * DAY_MS,
  };
  const buys = loadBuys();
  buys.push(entry);
  saveBuys(buys);
  closeBuyModal();
  showAlert('Achat enregistré');
  if (state.page === 'history') renderHistory();
}

function computeGain(buy) {
  const ratio = buy.priceEnd / buy.priceStart;
  const gain = buy.amount * (ratio - 1);
  return Math.round(gain);
}

function withdrawPayout(buy) {
  if (!buy.completed) { showAlert('Investissement non terminé'); return; }
  // Add a withdraw transaction, then mark paidOut
  addTransaction({ type: 'withdraw', amount: Math.max(0, Math.round(buy.gain || 0)), network: 'Orange' }, () => {
    const buys = loadBuys();
    const found = buys.find(b => b.id === buy.id);
    if (found) { found.paidOut = true; saveBuys(buys); }
    renderHistory();
  });
}

function addTransaction({ type, amount, network }, onConfirmed) {
  const now = Date.now();
  const tx = {
    id: 't_' + now,
    type,
    amount: Math.round(amount),
    network,
    status: 'en attente',
    createdAt: now,
  };
  const txs = loadTxs();
  txs.push(tx);
  saveTxs(txs);
  showAlert('Transaction créée');
  if (state.page === 'transaction') renderTransaction();

  // Auto confirm after delay
  setTimeout(() => {
    const list = loadTxs();
    const f = list.find(t => t.id === tx.id);
    if (f) { f.status = 'confirmé'; saveTxs(list); }
    if (state.page === 'transaction') renderTransaction();
    if (onConfirmed) onConfirmed();
  }, settings.demoMode ? 2000 : 4000);
}

// -----------------------------
// Timers
// -----------------------------
let tickerId = null;
function startTickers() {
  if (tickerId) clearInterval(tickerId);
  tickerId = setInterval(() => {
    // Update History view live
    if (state.page === 'history') renderHistory();
    // Update Crypto progress bars live as well
    if (state.page === 'crypto') renderCrypto();
  }, 1000);
}

// -----------------------------
// Export CSV
// -----------------------------
function exportCSV() {
  const buys = loadBuys();
  const rows = [
    ['id','crypto','dateAchat','montant','prixInitial','prixFinal','dureeJours','joursRestants','statut','gain'],
  ];
  buys.forEach(b => {
    const c = state.cryptos.find(x => x.id === b.cryptoId) || { name: b.cryptoId };
    const remainingMs = (b.dateFin || 0) - Date.now();
    const daysRemaining = Math.max(0, Math.ceil(remainingMs / DAY_MS));
    const status = remainingMs <= 0 ? 'Terminé' : 'En cours';
    rows.push([
      b.id,
      c.name,
      new Date(b.dateAchat).toISOString(),
      String(b.amount),
      String(b.priceStart),
      String(b.priceEnd),
      String(b.durationDays),
      String(daysRemaining),
      status,
      String(b.completed ? Math.round(b.gain || 0) : 0),
    ]);
  });
  const csv = rows.map(r => r.map(field => '"' + String(field).replaceAll('"','""') + '"').join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = el('a', { attrs: { href: url, download: 'historique.csv' } });
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
