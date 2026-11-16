import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const worker = readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('direct /admin and /owner paths are served as control portals', () => {
  assert.match(worker, /pagePath=url\.pathname\.replace/);
  assert.match(worker, /pagePath === '\/admin'/);
  assert.match(worker, /pagePath === '\/owner'/);
  assert.match(worker, /pagePath === '\/admin\/login'/);
  assert.match(worker, /pagePath === '\/owner\/login'/);
});

test('portal identity is inferred from the current route without a role chooser', () => {
  assert.match(ui, /function portalFromPath\(pathname\)/);
  assert.match(ui, /path==='\/admin'\|\|path==='\/admin\/login'/);
  assert.match(ui, /path==='\/owner'\|\|path==='\/owner\/login'/);
  assert.doesNotMatch(ui, /data-portal=/);
  assert.doesNotMatch(ui, /const portals=/);
  assert.match(ui, /NEXUS ADMIN PORTAL/);
  assert.match(ui, /NEXUS OWNER PORTAL/);
});

test('control consoles do not display User navigation and provide their own logout', () => {
  assert.match(ui, /userArea=Boolean\(state\.user&&state\.user\.role==='user'&&state\.portal==='user'\)/);
  assert.match(ui, /id=\\"logout\\"/);
  assert.match(ui, /exitPortal==='admin'\?'\/admin':exitPortal==='owner'\?'\/owner':'\/'/);
});

test('admin and owner authentication remain tied to their separate endpoints', () => {
  assert.match(ui, /state\.portal==='admin'\?\/'api\/admin\/login'\?:/);
  assert.match(ui, /state\.portal==='owner'\?\/'api\/owner\/login'/);
});
