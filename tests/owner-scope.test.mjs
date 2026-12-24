import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const worker = readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('Owner has read-only transaction monitoring, wallet reconciliation, proof viewing and system pause/resume', () => {
  for (const marker of [
    "path === '/api/owner/activity'",
    "path === '/api/owner/audit'",
    "path === '/api/owner/wallets'",
    "path==='/api/owner/system'",
    "/api/owner/deposits/",
    "/api/owner/withdrawals/",
    'owner-system-form',
    'owner-data-table',
    'owner-data-ip',
    'x.userIp',
    'x.reviewerIp',
    'data-owner-proof=',
    'data-owner-withdrawal-proof='
  ]) assert.ok(worker.includes(marker) || ui.includes(marker), 'missing Owner capability marker: ' + marker);
  assert.doesNotMatch(worker, /api\/owner\/users/);
  assert.doesNotMatch(worker, /api\/owner\/roles/);
  assert.doesNotMatch(ui, /owner-role-form|data-owner-user-status/);
  assert.doesNotMatch(ui, /Pengelolaan Role|Daftar Pengguna/);
});

test('Owner monitoring includes User and Admin IP/location and transaction proof visibility', () => {
  for (const marker of [
    'userIp: row.user_ip',
    'reviewerIp: row.reviewer_ip',
    'userCity: row.user_city',
    'reviewerCity: row.reviewer_city',
    'DEPOSIT_REQUESTED',
    'DEPOSIT_APPROVED',
    'WITHDRAWAL_REQUESTED',
    'WITHDRAWAL_APPROVED'
  ]) assert.ok(worker.includes(marker), 'missing audit mapping: ' + marker);
  assert.ok(ui.includes('owner-data-ip'));
  assert.ok(ui.includes('x.userIp'));
  assert.ok(ui.includes('x.reviewerIp'));
  assert.ok(ui.includes('data-owner-proof='));
  assert.ok(ui.includes('data-owner-withdrawal-proof='));
  assert.ok(ui.includes('Belum diunggah'));
  assert.ok(worker.includes("completed.status='APPROVED'"));
  assert.ok(worker.includes('payout_proof_data_url'));
  assert.ok(worker.includes('WITHDRAWAL_PAYOUT_PROOF_ATTACHED'));
});

test('Admin retains only the required operations sections and removes manual balance and account list panels', () => {
  const tabs = ['dashboard','transactions','trading','users','mou'];
  for (const tab of tabs) {
    assert.ok(ui.includes("['" + tab + "'"), 'Admin tab removed: ' + tab);
    assert.ok(ui.includes('data-admin-panel="' + tab + '"'), 'Admin panel removed: ' + tab);
  }
  assert.ok(!ui.includes('data-admin-panel="wallet"'));
  assert.ok(!ui.includes('data-admin-panel="accounts"'));
  assert.ok(!ui.includes('data-admin-panel="invites"'));
  assert.ok(!ui.includes('data-admin-tab="wallet"'));
  assert.ok(!ui.includes('data-admin-tab="accounts"'));
  assert.ok(!ui.includes('data-admin-tab="invites"'));
  assert.ok(!ui.includes('data-admin-panel="audit"'));
  assert.ok(!ui.includes('data-admin-tab="audit"'));
  for (const route of [
    "path === '/api/admin/overview'",
    "path === '/api/admin/accounts'",
    "path === '/api/admin/users'",
    "path === '/api/admin/deposits'",
    "path === '/api/admin/withdrawals'",
    "path === '/api/admin/positions'",
    "path === '/api/admin/wallet/adjust'",
    "path==='/api/admin/audit'"
  ]) assert.ok(worker.includes(route), 'Admin route removed: ' + route);
  assert.ok(worker.includes('ADMIN_WALLET_ADJUSTMENT_DISABLED'));
  assert.ok(worker.includes('ACCOUNT_DETAILS_MOVED_TO_USER_DETAIL'));
  assert.ok(worker.includes('ADMIN_USER_DETAIL_VIEWED'));
  assert.ok(ui.includes('class="nx-admin-invite-inline"'));
  assert.ok(ui.includes('inv.allowedCodes'));
  assert.ok(!ui.includes('nx-admin-invite-footer'));
});

test('Global pause blocks User and Admin mutations, while Owner can resume', () => {
  assert.ok(worker.includes("if(paused&&method!=='GET'&&!pauseExemptPaths.includes(path)&&!ownerResume)"));
  assert.ok(worker.includes("const ownerResume=path==='/api/owner/system'&&method==='POST'"));
  for (const authPath of ['/api/auth/login','/api/auth/logout','/api/admin/login','/api/admin/logout','/api/owner/login','/api/owner/logout']) {
    assert.ok(worker.includes("'" + authPath + "'"));
  }
});

test('Owner transaction table shows approval time, city, small IP text and modal proof', () => {
  assert.match(ui, /owner-data-table/);
  assert.match(ui, /owner-data-time/);
  assert.match(ui, /owner-data-city/);
  assert.match(ui, /owner-data-ip/);
  assert.match(ui, /x\.reviewedAt/);
  assert.match(ui, /x\.userIp/);
  assert.match(ui, /x\.reviewerIp/);
  assert.match(ui, /showOwnerProofModal\(proofData\.proofDataUrl/);
  assert.match(ui, /owner-proof-modal-backdrop/);
  assert.match(ui, /data-owner-proof-close/);
  assert.match(ui, /data-owner-page-index/);
});

test('Owner and Admin transaction notifications poll counts without rerendering the full page', () => {
  assert.match(ui, /admin-transaction-alert/);
  assert.match(ui, /owner-transaction-alert/);
  assert.match(ui, /pollAdminTransactionNotifications/);
  assert.match(ui, /pollOwnerTransactionNotifications/);
  assert.doesNotMatch(ui, /setInterval\(\(\)=>\{if\(state\.user\)refresh\(\{background:true\}\)/);
  assert.match(ui, /updateTradeMarketElements/);
});

test('Owner wallet reconciliation remains read-only and Admin cannot manually change balances', () => {
  for (const marker of [
    "path === '/api/owner/wallets' && method === 'GET'",
    'FROM (SELECT user_id,asset FROM wallets UNION SELECT user_id,asset FROM ledger) k',
    'COALESCE(l.available_delta,0) AS ledger_available_units',
    'COALESCE(l.locked_delta,0) AS ledger_locked_units',
    'availableDiff: formatAssetUnits',
    'lockedDiff: formatAssetUnits',
    'synchronized: available===ledgerAvailable && locked===ledgerLocked'
  ]) assert.ok(worker.includes(marker), 'missing Owner wallet reconciliation marker: ' + marker);
  assert.ok(worker.includes('ADMIN_WALLET_ADJUSTMENT_DISABLED'));
  assert.ok(worker.includes("path === '/api/admin/wallet/adjust' && method === 'POST'"));
});

test('Owner activity feed is limited to Admin actions and important transaction states', () => {
  const start = worker.indexOf("if (path === '/api/owner/audit' && method === 'GET')");
  const end = worker.indexOf("return fail('Endpoint admin tidak ditemukan.'", start);
  const route = worker.slice(start, end);
  assert.ok(start >= 0 && end > start);
  for (const action of [
    'ADMIN_LOGIN','ADMIN_LOGOUT','USER_FROZEN','USER_UNFROZEN',
    'DEPOSIT_REQUESTED','DEPOSIT_APPROVED','DEPOSIT_REJECTED',
    'WITHDRAWAL_REQUESTED','WITHDRAWAL_APPROVED','WITHDRAWAL_REJECTED',
    'TRADE_OPENED','TRADE_SETTLED','EXCHANGE_EXECUTED'
  ]) assert.ok(route.includes("'" + action + "'"), 'missing selected Owner activity: ' + action);
  for (const excluded of ['USER_LOGIN','USER_LOGOUT','USER_REGISTERED','OWNER_LOGIN','OWNER_LOGOUT','SYSTEM_PAUSED','SYSTEM_RESUMED','MOU_SIGNED']) {
    assert.ok(!route.includes("'" + excluded + "'"), 'unexpected activity included: ' + excluded);
  }
  assert.match(route, /ROW_NUMBER\(\) OVER/);
  assert.match(route, /filters = \['event_rank=1'\]/);
  assert.match(route, /LIMIT \? OFFSET \?/);
  assert.match(route, /current_status/);
  assert.ok(ui.includes("api('/api/owner/audit?'+auditParams.toString())"));
  assert.match(ui, /ownerPanel\('activity',auditPanel\)/);
  assert.match(ui, /ownerAuditOffset/);
  assert.match(ui, /MENUNGGU SETTLEMENT/);
  assert.match(ui, /DITOLAK/);
  assert.match(ui, /Aktivitas Admin & Transaksi Penting/);
});

test('Owner Activity filters by category and current transaction status before pagination', () => {
  const start = worker.indexOf("if (path === '/api/owner/audit' && method === 'GET')");
  const end = worker.indexOf("return fail('Endpoint admin tidak ditemukan.'", start);
  const route = worker.slice(start, end);
  for (const marker of [
    "['all','admin','deposit','withdraw','trade','exchange']",
    "['all','pending','approved','rejected','settlement_pending','completed']",
    "COALESCE(d.status,w.status)='PENDING'",
    "COALESCE(d.status,w.status)='APPROVED'",
    "COALESCE(d.status,w.status)='REJECTED'",
    "p.status='OPEN'",
    "COUNT(*) AS total",
    "LIMIT ? OFFSET ?"
  ]) assert.ok(route.includes(marker), 'missing Owner activity filter marker: ' + marker);
  for (const marker of [
    'owner-audit-filter-form',
    'ownerAuditType',
    'ownerAuditStatus',
    'data-owner-audit-reset',
    "api('/api/owner/audit?'+auditParams.toString())"
  ]) assert.ok(ui.includes(marker), 'missing Owner activity UI marker: ' + marker);
});
