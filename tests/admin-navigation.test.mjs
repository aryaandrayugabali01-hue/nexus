import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

const tabs = ['dashboard','deposits','withdrawals','trading','wallet','users','accounts','audit'];

test('Admin console has ShariaEarn-style section tabs and working panels', () => {
  for (const tab of tabs) {
    assert.ok(APP_HTML.includes("['" + tab + "'"), 'missing Admin tab definition: ' + tab);
    assert.ok(APP_HTML.includes('data-admin-panel="' + tab + '"'), 'missing Admin panel: ' + tab);
  }
  assert.ok(APP_HTML.includes("data-admin-tab=\"'+x[0]+'\""));
  assert.ok(APP_HTML.includes('function applyAdminTab()'));
  assert.ok(APP_HTML.includes('panel.style.display=panel.dataset.adminPanel===active'));
  assert.ok(APP_HTML.includes('state.adminTab=b.dataset.adminTab'));
});
