const TRADE_INTERVALS = Object.freeze({
  '1m': '1m', '5m': '5m', '15m': '15m', '1H': '1h', '4H': '4h',
  '1D': '1d', '1W': '1w', '1M': '1M'
});
const marketCache = globalThis.__nexusLiveTradeMarketCache || (globalThis.__nexusLiveTradeMarketCache = new Map());
const MAX_CACHE_ITEMS = 48;

function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : Number.NaN;
}
function validCandleRows(rows, source) {
  if (!Array.isArray(rows)) throw new Error(source + ' returned invalid candles');
  const candles = rows.map(row => ({
    t: toNumber(row[0]),
    open: toNumber(row[1]),
    high: toNumber(row[2]),
    low: toNumber(row[3]),
    close: toNumber(row[4]),
    volume: toNumber(source === 'Kraken' ? row[6] : row[5])
  })).filter(row =>
    Number.isFinite(row.t) &&
    [row.open, row.high, row.low, row.close, row.volume].every(Number.isFinite) &&
    row.open > 0 && row.high > 0 && row.low > 0 && row.close > 0 && row.volume >= 0
  );
  if (candles.length < 2) throw new Error(source + ' returned insufficient candles');
  return candles.slice(-60);
}
function validOrderRows(rows, source, reverse = false) {
  if (!Array.isArray(rows) || !rows.length) throw new Error(source + ' returned an empty order book');
  const selected = rows.slice(0, 6).map(row => ({
    price: toNumber(row[0]),
    qty: toNumber(row[1])
  }));
  if (selected.some(row => !Number.isFinite(row.price) || row.price <= 0 || !Number.isFinite(row.qty) || row.qty <= 0)) {
    throw new Error(source + ' returned invalid order book values');
  }
  const maxQty = Math.max(...selected.map(row => row.qty));
  const mapped = selected.map(row => ({
    price: row.price.toFixed(4),
    qty: row.qty.toFixed(4),
    pct: maxQty > 0 ? row.qty / maxQty * 100 : 0
  }));
  return reverse ? mapped.reverse() : mapped;
}
async function requestJson(url, source) {
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
    signal: AbortSignal.timeout(7000)
  });
  if (!response.ok) throw new Error(source + ' HTTP ' + response.status);
  return response.json();
}
async function getBinanceSnapshot(symbol, interval) {
  const marketSymbol = symbol === 'GOLD' || symbol === 'PAXG' ? 'PAXGUSDT' : symbol + 'USDT';
  const hosts = ['https://data-api.binance.vision/api/v3', 'https://api.binance.com/api/v3'];
  let lastError = null;
  for (const host of hosts) {
    try {
      const query = 'symbol=' + encodeURIComponent(marketSymbol);
      const [rawKlines, depth, ticker] = await Promise.all([
        requestJson(host + '/klines?' + query + '&interval=' + encodeURIComponent(interval) + '&limit=60', 'Binance candles'),
        requestJson(host + '/depth?' + query + '&limit=10', 'Binance order book'),
        requestJson(host + '/ticker/24hr?' + query, 'Binance ticker')
      ]);
      const candles = validCandleRows(rawKlines, 'Binance');
      const price = toNumber(ticker.lastPrice);
      const change = toNumber(ticker.priceChangePercent);
      const high24h = toNumber(ticker.highPrice);
      const low24h = toNumber(ticker.lowPrice);
      const volume24h = toNumber(ticker.quoteVolume);
      if (![price, change, high24h, low24h, volume24h].every(Number.isFinite) ||
          price <= 0 || high24h <= 0 || low24h <= 0 || volume24h < 0) {
        throw new Error('Binance ticker returned invalid market values');
      }
      return {
        symbol, source: 'Binance Spot', price, change, high24h, low24h, volume24h,
        candles, asks: validOrderRows(depth.asks, 'Binance', true),
        bids: validOrderRows(depth.bids, 'Binance'),
        updatedAt: new Date().toISOString(), stale: false
      };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('Binance market data unavailable');
}
async function getKrakenSnapshot(symbol, interval) {
  const intervalMinutes = { '1m': 1, '5m': 5, '15m': 15, '1h': 60, '4h': 240, '1d': 1440, '1w': 10080, '1M': 1440 }[interval];
  if (!intervalMinutes) throw new Error('Unsupported Kraken chart interval');
  const pair = symbol === 'BTC' ? 'XBTUSD' : symbol === 'ETH' ? 'ETHUSD' : 'PAXGUSD';
  const [ohlc, depth, ticker] = await Promise.all([
    requestJson('https://api.kraken.com/0/public/OHLC?pair=' + pair + '&interval=' + intervalMinutes, 'Kraken candles'),
    requestJson('https://api.kraken.com/0/public/Depth?pair=' + pair + '&count=10', 'Kraken order book'),
    requestJson('https://api.kraken.com/0/public/Ticker?pair=' + pair, 'Kraken ticker')
  ]);
  if (ohlc.error?.length || depth.error?.length || ticker.error?.length) throw new Error('Kraken returned a market error');
  const ohlcKey = Object.keys(ohlc.result || {}).find(key => key !== 'last');
  const depthKey = Object.keys(depth.result || {})[0];
  const tickerKey = Object.keys(ticker.result || {})[0];
  const rawCandles = ohlcKey ? ohlc.result[ohlcKey] : null;
  const book = depthKey ? depth.result[depthKey] : null;
  const quote = tickerKey ? ticker.result[tickerKey] : null;
  if (!Array.isArray(rawCandles) || !book?.asks?.length || !book?.bids?.length || !quote) {
    throw new Error('Kraken response is incomplete');
  }
  const candles = validCandleRows(rawCandles.slice(-60).map(row => [
    Number(row[0]) * 1000, row[1], row[2], row[3], row[4], row[5], row[6]
  ]), 'Kraken');
  const price = toNumber(quote.c?.[0]);
  const opening = toNumber(quote.o);
  const change = opening > 0 ? (price - opening) / opening * 100 : Number.NaN;
  const high24h = toNumber(quote.h?.[1] ?? quote.h?.[0]);
  const low24h = toNumber(quote.l?.[1] ?? quote.l?.[0]);
  const volume24h = toNumber(quote.v?.[1] ?? quote.v?.[0]) * price;
  if (![price, change, high24h, low24h, volume24h].every(Number.isFinite) ||
      price <= 0 || high24h <= 0 || low24h <= 0 || volume24h < 0) {
    throw new Error('Kraken ticker returned invalid market values');
  }
  return {
    symbol, source: 'Kraken', price, change, high24h, low24h, volume24h,
    candles,
    asks: validOrderRows(book.asks, 'Kraken', true),
    bids: validOrderRows(book.bids, 'Kraken'),
    updatedAt: new Date().toISOString(), stale: false
  };
}
export async function getLiveTradeMarketData(symbol, intervalKey = '1m') {
  const normalized = String(symbol || '').trim().toUpperCase();
  const interval = TRADE_INTERVALS[intervalKey];
  if (!interval) throw Object.assign(new Error('Interval chart tidak valid.'), { status: 400, code: 'INVALID_MARKET_INTERVAL' });
  if (!['PAXG', 'BTC', 'ETH', 'GOLD'].includes(normalized)) {
    throw Object.assign(new Error('Data pasar live belum tersedia untuk simbol ini.'), { status: 400, code: 'UNSUPPORTED_MARKET_SYMBOL' });
  }
  const cacheKey = normalized + ':' + interval;
  const now = Date.now();
  const cached = marketCache.get(cacheKey);
  if (cached && now - cached.fetchedAt < 5000) return cached.data;
  let binanceError = null;
  try {
    const data = await getBinanceSnapshot(normalized, interval);
    if (marketCache.size >= MAX_CACHE_ITEMS) marketCache.delete(marketCache.keys().next().value);
    marketCache.set(cacheKey, { fetchedAt: Date.now(), data });
    return data;
  } catch (error) {
    binanceError = error;
  }
  try {
    const data = await getKrakenSnapshot(normalized, interval);
    if (marketCache.size >= MAX_CACHE_ITEMS) marketCache.delete(marketCache.keys().next().value);
    marketCache.set(cacheKey, { fetchedAt: Date.now(), data });
    return data;
  } catch (krakenError) {
    if (cached && now - cached.fetchedAt <= 60000) return { ...cached.data, stale: true };
    const message = 'Data pasar publik tidak tersedia. Binance: ' +
      (binanceError instanceof Error ? binanceError.message : 'gagal') + '; Kraken: ' +
      (krakenError instanceof Error ? krakenError.message : 'gagal');
    throw Object.assign(new Error(message), { status: 503, code: 'MARKET_DATA_UNAVAILABLE' });
  }
}
