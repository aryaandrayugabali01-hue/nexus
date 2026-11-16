import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/index.js', import.meta.url), 'utf8');

test('user login audit stores request context', () => {
  assert.match(source, /audit\\(env, user, 'USER_LOGIN', 'USER', user\\.id, \\{\\}, request\\)/);
});

test('password change audit stores request context', () => {
  assert.match(source, /audit\\(env, user, 'PASSWORD_CHANGED', 'USER', user\\.id, \\{\\}, request\\)/);
});

test('owner bootstrap audit stores request context', () => {
  assert.match(source, /audit\\(env, \\{ \.\.\.user, role: 'owner' \\}, 'OWNER_BOOTSTRAPPED', 'USER', user\\.id, \\{\\}, request\\)/);
});
