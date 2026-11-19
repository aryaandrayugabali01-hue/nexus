import assert from 'node:assert/strict';
import vm from 'node:vm';
import { writeFileSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

test('generated browser application script parses before deployment', () => {
  const scriptStart = APP_HTML.indexOf('<script');
  assert.notEqual(scriptStart, -1, 'application script tag must exist');
  const contentStart = APP_HTML.indexOf('>', scriptStart) + 1;
  const contentEnd = APP_HTML.indexOf('</script>', contentStart);
  assert.ok(contentStart > scriptStart && contentEnd > contentStart, 'application script must be closed');
  assert.equal(APP_HTML.indexOf('<script', scriptStart + 1), -1, 'expected a single application script');
  const browserSource = APP_HTML.slice(contentStart, contentEnd);
  try { new vm.Script(browserSource, { filename: 'nexustrade-browser.js' }); }
  catch (error) {
    console.error('SCRIPT CLOSE INDEX', contentEnd, 'LAST CLOSE', APP_HTML.lastIndexOf('</script>'));
    console.error('ERROR STACK', error.stack); const file=join(tmpdir(),'nexustrade-browser-syntax.js'); writeFileSync(file,browserSource); const check=spawnSync(process.execPath,['--check',file],{encoding:'utf8'}); console.error('NODE CHECK',check.stderr); unlinkSync(file);
    console.error('REGEX LINES', browserSource.split(String.fromCharCode(10)).filter(line => line.includes('replace(/') || line.includes('match(/') || line.includes('test(/')).join(String.fromCharCode(10)));
    throw error;
  }
});

test('Owner console retains finance summary and transaction activity panels', () => {
  assert.match(APP_HTML, /TOTAL TRANSAKSI/);
  assert.match(APP_HTML, /DEPOSIT/);
  assert.match(APP_HTML, /WITHDRAWAL/);
  assert.match(APP_HTML, /owner-data-table/);
  assert.match(APP_HTML, /owner-system-form/);
});
