import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { APP_HTML } from '../src/ui.js';

const symbols = ['BNB', 'BTC', 'ETH', 'PAXG', 'SOL', 'XRP', 'USDT'];

test('every supported Home market asset has a real local SVG logo', async () => {
  for (const symbol of symbols) {
    const svg = await readFile(new URL('../public/coins/' + symbol.toLowerCase() + '.svg', import.meta.url), 'utf8');
    assert.match(svg, /<svg[\s>]/i, symbol + ' SVG root');
    assert.match(svg, /viewBox=/i, symbol + ' scalable viewBox');
    assert.doesNotMatch(svg, /<script|<foreignObject/i, symbol + ' safe SVG markup');
  }
});

test('Home market, ticker and portfolio render self-hosted coin logos', () => {
  assert.match(APP_HTML, /function coinLogo\(symbol,className=/);
  assert.ok(APP_HTML.includes("coinLogo(symbol,'nx-token')"));
  assert.ok(APP_HTML.includes("coinLogo(symbol,'nx-ticker-icon')"));
  assert.ok(APP_HTML.includes("coinLogo('USDT','nx-inline-coin')"));
  assert.ok(APP_HTML.includes('src="/coins/'));
});

test('Trade asset selector, Exchange and transaction history show matching coin logos while quote stays text-only', () => {
  assert.ok(APP_HTML.includes("coinLogo(item[0],'nx-trade-asset-logo')"));
  assert.ok(APP_HTML.includes("coinLogo(from,'nx-exchange-coin')"));
  assert.ok(APP_HTML.includes("coinLogo(to,'nx-exchange-coin')"));
  assert.ok(APP_HTML.includes("coinLogo(detail.symbol||asset,'nx-tx-coin')"));
  assert.ok(APP_HTML.includes('class="nx-trade-pair-title"><b>'));
  assert.ok(!APP_HTML.includes("coinLogo(state.symbol,'nx-trade-symbol-logo')"));
});

test('All role and context coin marks have explicit compact dimensions and contained images', () => {
  for (const selector of ['nx-token','nx-ticker-icon','nx-inline-coin','nx-exchange-coin','nx-tx-coin','nx-history-coin']) {
    assert.match(APP_HTML, new RegExp('\\\\.' + selector + '\\\\{[^}]*width:[0-9]+px!important'));
  }
  assert.match(APP_HTML, /\\.nx-coin-badge\\.owner-asset-coin,.nx-coin-badge\\.admin-asset-coin\\{[^}]*width:22px!important/);
  assert.match(APP_HTML, /\\.nx-admin-trade-coin \\.nx-coin-badge\\.admin-asset-coin\\{[^}]*width:38px!important/);
  assert.match(APP_HTML, /Final logo sizing guard/);
  assert.match(APP_HTML, /\\.nx-coin-badge>img\\{display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain/);
  assert.match(APP_HTML, /nx-public-brand img\\{width:100%!important;max-width:206px!important;max-height:56px!important/);
  assert.match(APP_HTML, /nx-global-brand img\\{max-width:230px!important;max-height:56px!important/);
});
