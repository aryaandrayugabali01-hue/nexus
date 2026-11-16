import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { APP_HTML } from '../src/ui.js';

const worker = await readFile(new URL('../src/index.js', import.meta.url), 'utf8');
const ui = await readFile(new URL('../src/ui.js', import.meta.url), 'utf8');
const schema = await readFile(new URL('../migrations/0001_initial.sql', import.meta.url), 'utf8');
const idemSchema = await readFile(new URL('../migrations/0002_idempotency.sql', import.meta.url), 'utf8');

test('Nexus identity and independent Worker/D1 configuration', async () => {
  const config = await readFile(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
  assert.match(config, /"name":\s*"nexus"/);
  assert.match(config, /"database_name":\s*"nexustrade-db"/);
  assert.match(config, /nexustrade\.web\.id/);
  assert.doesNotMatch(config, /premiumdigital|shariaearn/i);
  assert.match(worker, /service:\s*'NexusTrade'/);
  assert.match(APP_HTML, /NEXUS/);
});

test('auth, wallet, market, exchange, trade and admin APIs exist', () => {
  for (const route of ['/api/health','/api/auth/register','/api/auth/login','/api/auth/logout','/api/wallet','/api/transactions','/api/deposits','/api/withdrawals','/api/exchange','/api/trading/open','/api/admin/overview','/api/owner/audit']) {
    assert.ok(worker.includes(route), `missing ${route}`);
  }
});

test('sandbox balance and non-real execution boundary are visible', () => {
  assert.match(APP_HTML, /MODE SIMULASI/);
  assert.match(APP_HTML, /10.000 USDT simulasi/);
  assert.match(worker, /realExecution:\s*false/);
});

test('wallet schema uses fixed-point integer units and immutable ledger', () => {
  assert.match(schema, /available_units INTEGER/);
  assert.match(schema, /locked_units INTEGER/);
  assert.match(schema, /ledger_no_update/);
  assert.match(schema, /ledger_no_delete/);
  assert.match(schema, /CREATE TABLE IF NOT EXISTS ledger/);
});

test('decimal parsing, 0.01 minimum margin and leverage cap', () => {
  assert.ok(worker.includes("replace(',', '.')"));
  assert.match(worker, /marginUnits < 1000000/);
  assert.match(worker, /leverage < 1 \|\| leverage > 10/);
});

test('mobile layout includes integrated trade and amount controls', () => {
  assert.match(APP_HTML, /id="margin-input" inputmode="decimal"/);
  assert.match(APP_HTML, /data-margin-step="\+"/);
  assert.ok(APP_HTML.includes("['0.01','1','5','10','25','50','100']"));
  assert.match(APP_HTML, /id="price-chart"/);
  assert.match(APP_HTML, /Order book snapshot/);
  assert.match(APP_HTML, /Home/);
  assert.match(APP_HTML, /Transaksi/);
  assert.match(APP_HTML, /Trade/);
  assert.match(APP_HTML, /Profile/);
});

test('financial mutations require payload-bound idempotency keys', () => {
  for (const operation of ['deposit','withdrawal','exchange','trade-open','trade-close','admin-wallet-adjust']) {
    assert.ok(worker.includes(`'${operation}'`), `missing ${operation}`);
  }
  assert.match(worker, /MISSING_IDEMPOTENCY_KEY/);
  assert.match(worker, /IDEMPOTENCY_KEY_REUSED/);
  assert.match(ui, /Idempotency-Key/);
  assert.match(idemSchema, /PRIMARY KEY \(user_id, operation, idempotency_key\)/);
});

test('Nexus owner/admin controls and independent project identifiers', () => {
  assert.match(worker, /\/api\/admin\/wallet\/adjust/);
  assert.match(worker, /\/api\/owner\/roles/);
  assert.match(APP_HTML, /admin-adjust-form/);
  assert.match(APP_HTML, /owner-role-form/);
});
