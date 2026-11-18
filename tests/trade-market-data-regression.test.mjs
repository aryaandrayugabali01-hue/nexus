import assert from 'node:assert/strict';
import test from 'node:test';
import { getLiveTradeMarketData } from '../src/market-data.js';

const originalFetch = globalThis.fetch;
const cache = globalThis.__nexusLiveTradeMarketCache;
function resetCache() {
  cache.clear();
}
function response(payload) {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}
function mockBinance(symbol) {
  return async url => {
    const value = String(url);
    if (value.includes('/klines?')) {
      const now = Date.now();
      return response(Array.from({ length: 30 }, (_, index) => {
        const price = 90000 + index * 10;
        return [now - (29 - index) * 60000, String(price), String(price + 100),
          String(price - 100), String(price + 50), '1.23456789', now, '123456'];
      }));
    }
    if (value.includes('/depth?')) {
      return response({
        asks: [['90100.12', '0.00001234'], ['90100.13', '0.00005678']],
        bids: [['90099.98', '0.00002345'], ['90099.97', '0.00006789']]
      });
    }
    if (value.includes('/ticker/24hr?')) {
      assert.ok(value.includes('symbol=' + symbol));
      return response({
        lastPrice: '90050.00', priceChangePercent: '1.25',
        highPrice: '91000.00', lowPrice: '89000.00', quoteVolume: '123456'
      });
    }
    throw new Error('Unexpected Binance URL: ' + value);
  };
}

test('Trade order book keeps BTC quantities smaller than 0.0001 visible', async () => {
  resetCache();
  globalThis.fetch = mockBinance('BTCUSDT');
  try {
    const market = await getLiveTradeMarketData('BTC', '1m');
    assert.equal(market.asks[0].qty, '0.00001234');
    assert.equal(market.bids[0].qty, '0.00002345');
    assert.equal(market.asks[0].price, '90100.1200');
  } finally {
    globalThis.fetch = originalFetch;
    resetCache();
  }
});

test('GOLD Trade feed explicitly identifies its PAXG proxy mapping', async () => {
  resetCache();
  globalThis.fetch = mockBinance('PAXGUSDT');
  try {
    const market = await getLiveTradeMarketData('GOLD', '1m');
    assert.equal(market.symbol, 'GOLD');
    assert.equal(market.source, 'Binance Spot · PAXG proxy');
  } finally {
    globalThis.fetch = originalFetch;
    resetCache();
  }
});
