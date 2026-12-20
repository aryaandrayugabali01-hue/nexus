import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

const tabs = ['dashboard','transactions','trading','users','mou'];

test('Admin console has ShariaEarn-style section tabs and working panels', () => {
  for (const tab of tabs) {
    assert.ok(APP_HTML.includes("['" + tab + "'"), 'missing Admin tab definition: ' + tab);
    assert.ok(APP_HTML.includes('data-admin-panel="' + tab + '"'), 'missing Admin panel: ' + tab);
  }
  assert.ok(APP_HTML.includes("data-admin-tab=\"'+item[0]+'\""));
  assert.ok(APP_HTML.includes('function applyAdminTab()'));
  assert.ok(APP_HTML.includes('panel.style.display=panel.dataset.adminPanel===active'));
  assert.ok(APP_HTML.includes('state.adminTab=b.dataset.adminTab'));
});


test('all-element Admin and navigation selectors use querySelectorAll', () => {
  assert.ok(APP_HTML.includes("const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];"));
  assert.ok(APP_HTML.includes("$$('[data-admin-panel]').forEach("));
  assert.ok(APP_HTML.includes("$$('[data-admin-tab]').forEach("));
  assert.ok(APP_HTML.includes("$$('[data-nav]').forEach("));
});

test('Admin uses a vertical hamburger sidebar while retaining the compact bottom navigation', () => {
  assert.ok(APP_HTML.includes('class="nx-global-menu-close" data-global-menu-close'));
  assert.ok(APP_HTML.includes('.nx-global-menu-admin .nx-admin-hamburger-grid{display:flex!important;flex-direction:column!important'));
  assert.ok(APP_HTML.includes('class="nx-admin-bottom"'));
  assert.ok(APP_HTML.includes('data-admin-tab="mou"'));
  assert.ok(!APP_HTML.includes('data-admin-more-toggle'));
  assert.ok(!APP_HTML.includes('nx-admin-more-menu'));
  const linksStart = APP_HTML.indexOf("const links=[['dashboard'");
  const linksEnd = APP_HTML.indexOf("nx-admin-hamburger-grid", linksStart);
  assert.ok(linksStart >= 0 && linksEnd > linksStart, 'Admin shared navigation array must exist');
  const links = APP_HTML.slice(linksStart, linksEnd);
  for (const tab of tabs) assert.ok(links.includes("['" + tab + "'"), 'missing Admin hamburger item: ' + tab);
  assert.ok(APP_HTML.includes("data-admin-tab=\"'+item[0]+'\""));
});


test('Admin bottom navigation opens MOU directly in the fifth position', () => {
  const start = APP_HTML.indexOf("html+='<nav class=\"nx-admin-bottom\"");
  const end = APP_HTML.indexOf("return html+'</div>';", start);
  assert.ok(start >= 0 && end > start, 'Admin bottom navigation markup must exist');
  const navigation = APP_HTML.slice(start, end);
  assert.ok(navigation.includes('data-admin-tab="mou"'));
  assert.ok(navigation.includes('<b>▧</b>MOU</button></nav>'));
  assert.ok(!navigation.includes('•••'));
  assert.ok(!navigation.includes('Lainnya'));
  assert.ok(!navigation.includes('nx-admin-more-menu'));
});

test('Trade settlement queue refreshes on tab entry and while Admin stays open', () => {
  assert.ok(APP_HTML.includes('function refreshAdminTrades(showError=false)'));
  assert.ok(APP_HTML.includes("if(state.adminTab==='trading')await refreshAdminTrades(true)"));
  assert.ok(APP_HTML.includes('function adminTradeQueueHasDirtyInput(queue)'));
  assert.ok(APP_HTML.includes('async function pollAdminTransactionNotifications()'));
  assert.ok(APP_HTML.includes('tradeQueue.innerHTML=adminTradeSettlementMarkup(tradeResponse.trades||[])'));
  assert.ok(APP_HTML.includes('},30000);'));
  assert.ok(!APP_HTML.includes('function startAdminTradeSync()'));
  assert.ok(APP_HTML.includes('id="admin-trade-settlement-queue"'));
  assert.ok(APP_HTML.includes("api('/api/admin/trades')"));
});

test('Admin dashboard uses the shared NEXUS header and compact screenshot-one layout', () => {
  assert.ok(APP_HTML.includes("adminArea=Boolean(state.user&&state.user.role==='admin'&&state.portal==='admin')"));
  assert.ok(APP_HTML.includes('if(globalHeader)globalHeader.hidden=false;'));
  assert.ok(APP_HTML.includes("classList.toggle('admin-portal-active',adminArea)"));
  assert.ok(APP_HTML.includes('class="nx-admin-global-bell '));
  assert.ok(APP_HTML.includes('data-admin-notifications-toggle'));
  assert.ok(APP_HTML.includes('.nx-global-brand img'));
  assert.ok(!APP_HTML.includes('class="nx-admin-toolbar"'));
  assert.ok(!APP_HTML.includes('CONTROL CENTER'));
  assert.ok(!APP_HTML.includes('ADMINISTRATION'));
  assert.ok(APP_HTML.includes('grid-template-columns:repeat(2,minmax(0,1fr))!important'));
  assert.ok(APP_HTML.includes('nx-admin-bottom'));
});

test('Admin transaction tab is one Excel-style table with IP area, proof popups and balance actions', () => {
  assert.equal((APP_HTML.match(/data-admin-panel="transactions"/g)||[]).length,1);
  assert.ok(!APP_HTML.includes('class="nx-admin-alert"'));
  assert.ok(!APP_HTML.includes('PEMBARUAN TRANSAKSI</small>'));
  assert.ok(APP_HTML.includes('class="nx-admin-transaction-table"'));
  for (const heading of ['No','Nama / No WA','Waktu Transaksi / Jumlah','Alamat User','Lihat Bukti','Setujui / Tolak']) assert.ok(APP_HTML.includes(heading));
  assert.ok(APP_HTML.includes('is-deposit') && APP_HTML.includes('is-withdrawal'));
  assert.ok(!APP_HTML.includes('Perkiraan berdasarkan IP saat transaksi'));
  assert.ok(APP_HTML.includes('data-admin-transaction-proof="deposit:'));
  assert.ok(APP_HTML.includes('data-admin-transaction-proof="withdraw:'));
  assert.ok(APP_HTML.includes('showOwnerProofModal(proofData.proofDataUrl'));
  assert.ok(APP_HTML.includes('showAdminTransactionDestinationModal'));
  assert.ok(APP_HTML.includes(`data-review="'+(deposit?'deposit':'withdrawal')+':approve:`));
  assert.ok(APP_HTML.includes(`data-review="'+(deposit?'deposit':'withdrawal')+':reject:`));
  assert.ok(!APP_HTML.includes('data-admin-tab="deposits"'));
  assert.ok(!APP_HTML.includes('data-admin-tab="withdrawals"'));
});

test('Admin notification bell includes pending Trade settlements without a dashboard status card', () => {
  assert.ok(APP_HTML.includes("kind:'Trade · perlu settlement Admin'"));
  assert.ok(APP_HTML.includes("tab:'trading'"));
  assert.ok(APP_HTML.includes('pendingTradeCount=(t.trades||[]).length'));
  assert.ok(APP_HTML.includes('data-admin-notifications-toggle'));
  assert.ok(APP_HTML.includes('state.adminNotificationItems=pendingItems'));
  assert.ok(APP_HTML.includes(".filter(x=>x.status==='SIGNED'&&!x.admin_acknowledged_at)"));
  assert.ok(!APP_HTML.includes("x.status==='PENDING_SIGNATURE'||(x.status==='SIGNED'&&!x.admin_acknowledged_at)"));
  assert.ok(APP_HTML.includes('adminPendingNotificationKeys'));
  assert.ok(APP_HTML.includes('newItems.length'));
  assert.ok(!APP_HTML.includes('id="admin-transaction-alert"'));
  assert.ok(!APP_HTML.includes('adminTransactionNoticeMarkup('));
  assert.ok(APP_HTML.includes("const pendingDestination=(pendingDepositCount+pendingWithdrawalCount)>0?'transactions':pendingTradeCount>0?'trading':'transactions'"));
  assert.ok(APP_HTML.includes("['pendingDeposits','Menunggu','◷',String(pendingDepositCount+pendingWithdrawalCount+pendingTradeCount),'Deposit · Withdrawal · Trade settlement',pendingDestination]"));
});


test('Admin removes standalone Saldo, Rekening and Undangan menus and shows compact invitation codes above bottom navigation', () => {
  for (const tab of ['wallet','accounts','invites']) {
    assert.ok(!APP_HTML.includes(`data-admin-tab="${tab}"`));
    assert.ok(!APP_HTML.includes(`data-admin-panel="${tab}"`));
  }
  assert.ok(APP_HTML.includes('class="nx-admin-invite-inline"'));
  assert.ok(!APP_HTML.includes('nx-admin-invite-footer'));
  assert.ok(APP_HTML.includes('inexus'));
  assert.ok(APP_HTML.includes('nexuslive'));
  assert.ok(APP_HTML.includes('inv.allowedCodes'));
  assert.ok(!APP_HTML.includes('admin-adjust-form'));
  assert.ok(!APP_HTML.includes("['wallet','Saldo']"));
  assert.ok(!APP_HTML.includes("['accounts','Rekening']"));
  assert.ok(!APP_HTML.includes("['invites','Undangan']"));
});


test('Admin dashboard statistics are clickable and open their matching panels', () => {
  assert.ok(APP_HTML.includes("data-admin-stat=\"'+x[0]+'\""));
  assert.ok(APP_HTML.includes("data-admin-stat-tab=\"'+x[5]+'\""));
  assert.ok(APP_HTML.includes("if(b.dataset.adminStatTab){"));
  assert.ok(APP_HTML.includes("'users'],['approvedDepositIdr','Deposit'"));
  assert.ok(APP_HTML.includes("'transactions'],['approvedWithdrawalIdr','Penarikan'"));
  assert.ok(APP_HTML.includes("pendingDestination"));
});

test('Admin transaction table has working horizontal arrows and visible pagination arrows', () => {
  assert.ok(APP_HTML.includes('class="nx-admin-table-scroll-controls"'));
  assert.ok(APP_HTML.includes('data-admin-table-scroll="left"'));
  assert.ok(APP_HTML.includes('data-admin-table-scroll="right"'));
  assert.ok(APP_HTML.includes("wrap.scrollBy({left:b.dataset.adminTableScroll==='right'?distance:-distance,behavior:'smooth'})"));
  assert.ok(APP_HTML.includes('>←</button>'));
  assert.ok(APP_HTML.includes('>→</button>'));
  assert.ok(APP_HTML.includes('.nx-admin-console .nx-list-pagination .owner-page-arrow{'));
  assert.ok(APP_HTML.includes('padding:8px 10px calc(136px + env(safe-area-inset-bottom))'));
});

test('Admin User tab uses the User label and User detail includes every activity source', () => {
  assert.ok(APP_HTML.includes("['users','♙','User']"));
  assert.ok(APP_HTML.includes('<h3>User</h3>'));
  assert.ok(APP_HTML.includes('data-admin-user-detail='));
  assert.ok(APP_HTML.includes("api('/api/admin/users/'+encodeURIComponent(userRow.dataset.adminUserDetail)+'/detail')"));
  assert.ok(APP_HTML.includes('function showAdminUserDetailModal(detail)'));
  for (const section of ['Detail Rekening','Saldo Wallet','Riwayat Deposit','Riwayat Penarikan','Riwayat Penukaran','Aktivitas Trading','Riwayat MOU','Notifikasi Akun','Mutasi Ledger','Aktivitas Akun & Audit']) {
    assert.ok(APP_HTML.includes(section));
  }
});
