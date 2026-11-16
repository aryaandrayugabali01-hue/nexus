import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

const ui = readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('Admin and Owner dashboards render immediately after successful control login', () => {
  assert.ok(ui.includes("state.user=res.user;state.page=state.portal==='owner'?'owner':'admin';\n  render();toast('Login '+(state.portal==='owner'?'Owner':'Admin')+' berhasil.');"));
  assert.ok(!ui.includes("toast('Login '+(state.portal==='owner'?'Owner':'Admin')+' berhasil.');await refresh();"));
});

test('Session cookies are explicitly included on same-site API requests', () => {
  assert.ok(ui.includes("credentials:'include'"));
});

test('Admin and Owner dashboard loading failures show a visible retry action', () => {
  assert.ok(ui.includes('Dashboard Admin belum dapat dimuat'));
  assert.ok(ui.includes('Dashboard Owner belum dapat dimuat'));
  assert.ok(ui.includes('Ulangi memuat dashboard'));
  assert.ok(ui.includes("if(state.page==='admin'||state.page==='owner')render();else await refresh();"));
});
