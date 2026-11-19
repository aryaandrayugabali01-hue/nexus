import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

const tabs = ['dashboard','deposits','withdrawals','trading','wallet','users','accounts','invites','mou'];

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

test('Admin bottom navigation uses Dashboard, Pengguna, Notifikasi, Trade, Lainnya', () => {
  const labels = ['Dashboard','Pengguna','Notifikasi','Trade','Lainnya'];
  const positions = labels.map(label => APP_HTML.indexOf('>'+label+'</button>'));
  assert.ok(positions.every(position => position >= 0));
  assert.deepEqual(positions, [...positions].sort((a,b) => a-b));
  for (const tab of ['deposits','withdrawals','wallet','accounts','invites','mou']) {
    assert.ok(APP_HTML.includes('data-admin-tab="' + tab + '"'), 'missing Lainnya item: ' + tab);
  }
  assert.ok(!APP_HTML.includes('data-admin-tab="audit"'));
  assert.ok(!APP_HTML.includes('data-admin-panel="audit"'));
});
