import assert from 'node:assert/strict';
import test from 'node:test';
import app from '../src/index.js';

test('market endpoint remains a valid response when all quote providers are offline', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.__nexusMarketTickerSnapshot.cachedAt = 0;
  globalThis.__nexusMarketTickerSnapshot.data = null;
  globalThis.fetch = async () => { throw new Error('offline market fixture'); };
  try {
    const env = { DB: { prepare: () => ({ first: async () => ({ is_paused: 0 }) }) } };
    const response = await app.fetch(new Request('https://nexustrade.web.id/api/market'), env, {});
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.ok, true);
    assert.equal(body.marketAvailable, false);
    assert.equal(body.isLive, false);
    assert.deepEqual(body.markets, []);
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.__nexusMarketTickerSnapshot.cachedAt = 0;
    globalThis.__nexusMarketTickerSnapshot.data = null;
  }
});
