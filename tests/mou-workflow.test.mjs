import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';

const backend = await readFile(new URL('../src/index.js', import.meta.url), 'utf8');
const migration = await readFile(new URL('../migrations/0018_mou_digital_signature.sql', import.meta.url), 'utf8');

test('MOU persistence is additive and keeps immutable document and signature evidence', () => {
  for (const field of ['user_id','created_by_admin_id','title','document_number','effective_date','body','body_sha256','status','signature_name','signed_at','signed_ip','signed_user_agent','signature_hash']) {
    assert.ok(migration.includes(field), 'missing MOU persistence field: ' + field);
  }
  assert.match(migration, /CHECK \(status IN \('PENDING_SIGNATURE','SIGNED','CANCELLED'\)\)/);
  assert.match(migration, /CREATE INDEX IF NOT EXISTS idx_mou_documents_user_created/);
});

test('Only Admin can send an MOU and only its assigned User can sign it', () => {
  assert.match(backend, /path === '\/api\/admin\/mous' && method === 'POST'[\s\S]*?requireRole\(user, \['admin'\]\)/);
  assert.match(backend, /path === '\/api\/mous' && method === 'GET'[\s\S]*?requireRole\(user, \['user'\]\)/);
  assert.match(backend, /path\.startsWith\('\/api\/mous\/'\)[\s\S]*?requireRole\(user, \['user'\]\)/);
  assert.match(backend, /WHERE id=\? AND user_id=\? AND status='PENDING_SIGNATURE'/);
  assert.match(backend, /MOU_CONSENT_REQUIRED/);
  assert.match(backend, /MOU_SENT_FOR_SIGNATURE/);
  assert.match(backend, /MOU_SIGNED/);
});

test('MOU request is delivered through existing User notification bell and opens the signature page', () => {
  assert.match(backend, /INSERT INTO user_notifications[\s\S]*?'MOU'/);
  assert.ok(APP_HTML.includes('data-notification-mou'));
  assert.ok(APP_HTML.includes("state.page='mou'"));
  assert.ok(APP_HTML.includes("api('/api/mous')"));
  assert.ok(APP_HTML.includes('mou-sign-form'));
  assert.ok(APP_HTML.includes('signatureName'));
  assert.ok(APP_HTML.includes('Kirim tanda tangan kepada Admin'));
});

test('Admin can create MOU records and inspect returned signature status', () => {
  assert.ok(APP_HTML.includes("api('/api/admin/mous')"));
  assert.ok(APP_HTML.includes('admin-mou-form'));
  assert.ok(APP_HTML.includes('documentBody'));
  assert.ok(APP_HTML.includes('MENUNGGU TANDA TANGAN'));
  assert.ok(APP_HTML.includes('DITANDATANGANI oleh'));
});
