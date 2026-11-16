import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

test('Owner is provisioned only through its separate login portal in the UI', () => {
  assert.doesNotMatch(APP_HTML, /Owner Initialization/);
  assert.doesNotMatch(APP_HTML, /owner-form/);
  assert.match(APP_HTML, /\/api\/owner\/login/);
  assert.match(APP_HTML, /nexus_owner_session/);
});
