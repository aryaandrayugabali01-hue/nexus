import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

const tabs = ['dashboard','deposits','withdrawals','trading','wallet','users','accounts','invites','mou'];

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

test('Admin bottom navigation uses Dashboard, Pengguna, Notifikasi, Trade, Lainnya', () => {
  const start = APP_HTML.indexOf('aria-label="Menu Admin"');
  const end = APP_HTML.indexOf('nx-admin-more-menu', start);
  const bottom = APP_HTML.slice(start, end);
  const labels = ['Dashboard','Pengguna','Notifikasi','Trade','Lainnya'];
  const positions = labels.map(label => bottom.indexOf(label));
  assert.ok(positions.every(position => position >= 0));
  assert.deepEqual(positions, [...positions].sort((a,b) => a-b));
  for (const tab of ['deposits','withdrawals','wallet','accounts','invites','mou']) {
    assert.ok(APP_HTML.includes('data-admin-tab="' + tab + '"'), 'missing Lainnya item: ' + tab);
  }
  assert.ok(!APP_HTML.includes('data-admin-tab="audit"'));
  assert.ok(!APP_HTML.includes('data-admin-panel="audit"'));
});

test('Trade settlement queue refreshes on tab entry and while Admin stays open', () => {
  assert.ok(APP_HTML.includes('function refreshAdminTrades(showError=false)'));
  assert.ok(APP_HTML.includes("if(state.adminTab==='trading')await refreshAdminTrades(true)"));
  assert.ok(APP_HTML.includes('function startAdminTradeSync()'));
  assert.ok(APP_HTML.includes('},15000)'));
  assert.ok(APP_HTML.includes('id="admin-trade-settlement-queue"'));
  assert.ok(APP_HTML.includes("api('/api/admin/trades')"));
});

test('Admin notification bell and dashboard alert include pending Trade settlements', () => {
  assert.ok(APP_HTML.includes("kind:'Trade · perlu settlement Admin'"));
  assert.ok(APP_HTML.includes("tab:'trading'"));
  assert.ok(APP_HTML.includes('pendingTradeCount=(t.trades||[]).length'));
  assert.ok(APP_HTML.includes("adminTransactionNoticeMarkup(pendingDepositCount,pendingWithdrawalCount,pendingTradeCount)"));
  assert.ok(APP_HTML.includes("['openPositions','Settlement','▥',String(pendingTradeCount),'Trade menunggu Admin']"));
});
