import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

const tabs = ['dashboard','deposits','withdrawals','trading','wallet','users','accounts','audit','mou'];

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


test('all-element Admin and navigation selectors use querySelectorAll', () => {
  assert.ok(APP_HTML.includes("const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];"));
  assert.ok(APP_HTML.includes("$$('[data-admin-panel]').forEach("));
  assert.ok(APP_HTML.includes("$$('[data-admin-tab]').forEach("));
  assert.ok(APP_HTML.includes("$$('[data-nav]').forEach("));
});
