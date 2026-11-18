import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { APP_HTML } from '../src/ui.js';

const worker = await readFile(new URL('../src/index.js', import.meta.url), 'utf8');

test('Trade market loader is idempotent when render re-enters the loader', () => {
  const start = APP_HTML.indexOf('async function loadTradeMarket(');
  const end = APP_HTML.indexOf('function tradeCandleSvg(', start);
  assert.ok(start >= 0 && end > start, 'Trade market loader must exist');
  const loader = APP_HTML.slice(start, end);
  assert.match(loader, /if\(!force&&state\.tradeMarketKey===key\)return;/);
  assert.ok(loader.indexOf('state.tradeMarketKey=key') < loader.indexOf('render();'));
});

test('re-entering Trade restarts its market refresh without recursive requests', () => {
  assert.match(APP_HTML, /if\(state\.page==='trade'\)loadTradeMarket\(!state\.tradeMarketTimer\|\|state\.tradeMarketKey!==state\.symbol\+':'\+state\.tradePeriod\)/);
});

test('Trade opens with Long and Home instrument entry resets the direction to Long', () => {
  assert.match(APP_HTML, /side:'LONG'/);
  assert.match(APP_HTML, /if\(b\.dataset\.symbol\)\{state\.symbol=b\.dataset\.symbol;if\(state\.page==='trade'\)state\.side='LONG';\}/);
  assert.match(APP_HTML, /data-side="LONG" aria-pressed=/);
  assert.match(APP_HTML, /data-side="SHORT" aria-pressed=/);
  assert.match(APP_HTML, /tradeQuantity:''/);
});

test('Trade inputs normalize decimal comma/dot and cap precision at eight decimals', () => {
  assert.match(APP_HTML, /function normalizeTradeDecimalInput\(value\)/);
  assert.match(APP_HTML, /slice\(0,8\)/);
  assert.match(APP_HTML, /state\.tradeQuantity=normalizeTradeDecimalInput\(e\.target\.value\)/);
  assert.match(APP_HTML, /const LEVERAGE_OPTIONS=Object\.freeze\(\[5,10,20,40,80,160\]\)/);
  assert.doesNotMatch(APP_HTML, /tradeManualMultiplier|trade-manual-multiplier|data-trade-multiplier="manual"/);
});

test('Trade submit uses ShariaEarn-compatible endpoint and direction field', () => {
  assert.ok(APP_HTML.includes("api('/api/trade/open'"));
  assert.ok(APP_HTML.includes('direction:state.side.toLowerCase()'));
  assert.ok(worker.includes("if (path === '/api/trade/open') path = '/api/trading/open';"));
});

test('Trade user status never presents an automatic floating P/L or market mark', () => {
  const start = APP_HTML.indexOf('const positionRows=(state.positions||[]).map(function(p){');
  const end = APP_HTML.indexOf(" }).join('');", start);
  assert.ok(start >= 0 && end > start);
  const rows = APP_HTML.slice(start, end);
  assert.doesNotMatch(rows, /P\/L berjalan|Mark /);
  assert.match(rows, /MENUNGGU SETTLEMENT ADMIN/);
  const positionsStart = worker.indexOf("if (path === '/api/trading/positions' && method === 'GET') {");
  const positionsEnd = worker.indexOf("if (path === '/api/trading/open' && method === 'POST') {", positionsStart);
  assert.ok(positionsStart >= 0 && positionsEnd > positionsStart);
  assert.doesNotMatch(worker.slice(positionsStart, positionsEnd), /getLiveTradeMarketData/);
});

test('mobile bottom navigation stays above the fixed Trade footer and has usable tap targets', () => {
  const nav = APP_HTML.match(/\.bottom\{[^}]+\}/)?.[0] || '';
  const navButtons = APP_HTML.match(/\.navbtn\{[^}]+\}/)?.[0] || '';
  const footer = APP_HTML.match(/\.nx-trade-action-footer\{[^}]+\}/)?.[0] || '';
  assert.match(nav, /z-index:80/);
  assert.match(navButtons, /min-height:64px/);
  assert.match(navButtons, /touch-action:manipulation/);
  assert.match(footer, /bottom:calc\(84px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(footer, /z-index:50/);
});
