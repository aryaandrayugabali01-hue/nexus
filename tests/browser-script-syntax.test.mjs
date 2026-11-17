import assert from 'node:assert/strict';
import vm from 'node:vm';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

test('generated browser application script parses before deployment', () => {
  const scriptStart = APP_HTML.indexOf('<script');
  assert.notEqual(scriptStart, -1, 'application script tag must exist');
  const contentStart = APP_HTML.indexOf('>', scriptStart) + 1;
  const contentEnd = APP_HTML.indexOf('</script>', contentStart);
  assert.ok(contentStart > scriptStart && contentEnd > contentStart, 'application script must be closed');
  assert.equal(APP_HTML.indexOf('<script', scriptStart + 1), -1, 'expected a single application script');
  assert.doesNotThrow(
    () => new vm.Script(APP_HTML.slice(contentStart, contentEnd), { filename: 'nexustrade-browser.js' }),
    'inline browser JavaScript must be syntactically valid'
  );
});

test('Owner console retains finance summary and transaction activity panels', () => {
  assert.match(APP_HTML, /DEPOSIT DISETUJUI/);
  assert.match(APP_HTML, /WITHDRAWAL DISETUJUI/);
  assert.match(APP_HTML, /Transaksi disetujui/);
  assert.match(APP_HTML, /owner-transaction-card/);
  assert.match(APP_HTML, /owner-system-form/);
});
