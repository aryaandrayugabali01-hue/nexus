import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { APP_HTML } from '../src/ui.js';

const source = await readFile(new URL('../src/ui.js', import.meta.url), 'utf8');
const landing = source.slice(source.indexOf('function publicLandingMarketCard('), source.indexOf('function heroCarouselView()'));

test('public landing follows the mobile reference structure from header through footer', () => {
  for (const marker of [
    'nx-public-topbar', 'nx-public-hero', 'nx-public-trust',
    'nx-public-market', 'nx-public-promo', 'nx-public-features',
    'nx-public-cta', 'nx-public-benefits', 'nx-public-footer-wave'
  ]) assert.ok(landing.includes(marker), 'missing landing section: ' + marker);
  for (const label of [
    'Ruang kerja aset digital dalam', 'satu ekosistem.',
    'Trading Aset Digital Lebih Fleksibel', 'Wallet Multi-aset',
    'Informasi Pasar', 'Long / Short', 'Riwayat Aktivitas',
    'Mulai di NexusTrade sekarang!'
  ]) assert.ok(landing.includes(label), 'missing reference copy: ' + label);
});

test('public landing references its three dedicated artwork assets', () => {
  for (const asset of [
    '/hero/nexus-landing-hero.svg',
    '/hero/nexus-landing-promo.svg',
    '/hero/nexus-landing-cta.svg'
  ]) assert.ok(landing.includes(asset), 'missing artwork reference: ' + asset);
});

test('public market ticker displays prices from the current market response, not hardcoded sample quotes', () => {
  assert.ok(landing.includes('(state.market||[]).find'));
  assert.ok(landing.includes('row&&row.price'));
  assert.ok(landing.includes('row&&row.change24h'));
  assert.ok(landing.includes("price.toLocaleString('en-US'"));
  for (const sample of ['2,086.72','68,324.10','3,592.40','1.0000']) {
    assert.equal(landing.includes(sample), false, 'fixed sample price leaked into public landing');
  }
});

test('landing CTA links still enter the existing Login and Register routes', () => {
  assert.ok(landing.includes('href="/?auth=login"'));
  assert.ok(landing.includes('href="/?auth=register"'));
  assert.ok(source.includes('function isPublicLandingRoute()'));
  assert.ok(APP_HTML.includes('id="auth-form"'));
  assert.ok(APP_HTML.includes('function authView()'));
});

test('landing canvas and responsive styles are scoped to the public landing route', () => {
  assert.ok(source.includes('body.landing-screen #app{width:min(100%,512px)!important'));
  assert.ok(source.includes('body.landing-screen #app .nx-public-landing'));
  assert.ok(source.includes('@media(max-width:390px)'));
  assert.ok(source.includes('body.landing-screen .nx-global-header,body.landing-screen #bottom{display:none!important}'));
});
