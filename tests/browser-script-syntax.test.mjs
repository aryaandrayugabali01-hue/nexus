import assert from 'node:assert/strict';
import vm from 'node:vm';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

test('generated browser application script parses before deployment', () => {
  const scripts = [...APP_HTML.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)];
  assert.equal(scripts.length, 1, 'expected exactly one application script');
  assert.doesNotThrow(
    () => new vm.Script(scripts[0][1], { filename: 'nexustrade-browser.js' }),
    'inline browser JavaScript must be syntactically valid'
  );
});

test('Owner console retains finance summary and transaction activity panels', () => {
  assert.match(APP_HTML, /DEPOSIT DISETUJUI/);
  assert.match(APP_HTML, /WITHDRAWAL DISETUJUI/);
  assert.match(APP_HTML, /Aktivitas Transaksi/);
  assert.match(APP_HTML, /owner-system-form/);
});
