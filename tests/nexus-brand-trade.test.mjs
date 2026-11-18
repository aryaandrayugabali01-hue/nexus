import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

const worker = await readFile(new URL('../src/index.js', import.meta.url), 'utf8');
const ui = await readFile(new URL('../src/ui.js', import.meta.url), 'utf8');

test('NexusTrade runtime has no former faith-branding copy or iconography', () => {
  assert.doesNotMatch(ui, /ShariaEarn|Syariah|Islamic Advisors|kepatuhan keuangan Islam|♧/i);
  assert.doesNotMatch(worker, /ShariaEarn|Syariah|Islamic Advisors|SHARIA_EXCHANGE_RATES_IDR/i);
  assert.match(ui, /NEXUSTRADE <i>\+\+<\/i>/);
  assert.match(ui, /TRADE TERMINAL/);
  assert.match(ui, /notificationIconSvg/);
  assert.doesNotMatch(ui, /aria-label="Notifikasi">♧/);
});

test('Trade quote, separate wallet balance, two-panel market and bottom navigation stay aligned', () => {
  const start = ui.indexOf('function tradeView(){');
  const end = ui.indexOf('\nfunction ', start + 20);
  const view = ui.slice(start, end);
  assert.ok(start >= 0 && end > start);
  assert.match(view, /nx-trade-quote/);
  assert.match(view, /nx-trade-balance-strip/);
  assert.match(view, /nx-trade-market-grid/);
  assert.match(view, /nx-trade-chart-panel/);
  assert.match(view, /nx-trade-book-panel/);
  assert.match(view, /nx-trade-periods/);
  assert.match(view, /nx-trade-action-footer/);
  assert.match(ui, /\.nx-trade-symbol-logo\{[\s\S]*?width:44px!important;height:44px!important/);
  assert.match(APP_HTML, /data-nav="trade"/);
  assert.match(APP_HTML, /data-nav="home"/);
  assert.match(APP_HTML, /data-nav="transactions"/);
  assert.match(APP_HTML, /data-nav="profile"/);
});

test('Unsupported HT and TEST balances remain visible but never receive fabricated valuation', () => {
  assert.match(worker, /symbol === 'HT' \|\| symbol === 'TEST'/);
  assert.match(worker, /price_usdt: row\.asset === 'USDT' \? 1 : row\.asset === 'BTC' \? btcPrice : row\.asset === 'ETH' \? ethPrice : 0/);
  assert.match(worker, /balance\('HT'\) > 0 \|\| balance\('TEST'\) > 0/);
  assert.doesNotMatch(worker, /HT\s*:\s*13000|balance\('HT'\)\s*\*/);
  assert.match(ui, /a==='HT'\|\|a==='TEST'\?' disabled':''/);
});
