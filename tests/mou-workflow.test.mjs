import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { APP_HTML } from '../src/ui.js';
import { MOU_TEMPLATE_HTML, MOU_TEMPLATE_CLIENT_SCRIPT } from '../src/mou-template.js';

const backend = await readFile(new URL('../src/index.js', import.meta.url), 'utf8');
const migration = await readFile(new URL('../migrations/0019_mou_investor_fields_signature_image.sql', import.meta.url), 'utf8');

test('MOU uses the supplied luxury template with exactly five dynamic investor fields', () => {
  for (const key of ['INVESTOR_NAME','INVESTOR_PHONE','INVESTOR_ADDRESS','INVESTMENT_AMOUNT','TENOR','DOCUMENT_NUMBER','CREATED_DATE']) {
    assert.ok(MOU_TEMPLATE_HTML.includes('{{' + key + '}}'), 'missing template placeholder: ' + key);
  }
  assert.ok(MOU_TEMPLATE_HTML.includes('Pasal I — Maksud dan Tujuan'));
  assert.ok(MOU_TEMPLATE_HTML.includes('Pasal VI — Lain-Lain atau Penutup'));
  assert.ok(!MOU_TEMPLATE_HTML.includes('1.995.710'));
  assert.ok(MOU_TEMPLATE_HTML.includes('H. Edy Djauhari'));
  assert.ok(MOU_TEMPLATE_HTML.includes('OFFICIAL</text>'));
  assert.ok(MOU_TEMPLATE_HTML.includes('gold-seal'));
  assert.ok(MOU_TEMPLATE_CLIENT_SCRIPT.includes("signatureDataUrl"));
  assert.ok(MOU_TEMPLATE_CLIENT_SCRIPT.includes("'/sign'"));
});

test('MOU persistence stores investor data and drawn signature evidence', () => {
  for (const field of ['investor_full_name','investor_phone','investor_address','investment_amount','tenor','signature_data_url','signature_sha256','admin_acknowledged_at']) {
    assert.ok(migration.includes(field), 'missing MOU migration field: ' + field);
  }
  assert.match(migration, /idx_mou_documents_admin_response/);
  const dispatchStart=backend.indexOf("path === '/api/admin/mous' && method === 'POST'");
  const dispatchEnd=backend.indexOf("path.startsWith('/api/admin/mous/')",dispatchStart);
  assert.ok(dispatchStart>=0&&dispatchEnd>dispatchStart,'Admin MOU dispatch route must be present');
  const dispatchRoute=backend.slice(dispatchStart,dispatchEnd);
  assert.match(dispatchRoute,/DB\.batch\(\[[\s\S]*INSERT INTO audit_logs[\s\S]*MOU_SENT_FOR_SIGNATURE/);
  assert.doesNotMatch(dispatchRoute,/await audit\(/);
});

test('Only Admin can dispatch MOU and only its assigned User can submit a PNG signature', () => {
  assert.match(backend, /path === '\/api\/admin\/mous' && method === 'POST'[\s\S]*?requireRole\(user, \['admin'\]\)/);
  assert.match(backend, /path === '\/api\/mous' && method === 'GET'[\s\S]*?requireRole\(user, \['user'\]\)/);
  assert.match(backend, /path\.startsWith\('\/api\/mous\/'\)[\s\S]*?requireRole\(user, \['user'\]\)/);
  assert.match(backend, /signatureDataUrl/);
  assert.match(backend, /INVALID_MOU_SIGNATURE/);
  assert.match(backend, /MOU_SIGNED/);
  assert.match(backend, /MOU_ADMIN_ACKNOWLEDGED/);
});

test('Admin form contains only user routing plus the five requested investor fields', () => {
  for (const name of ['investorName','investorPhone','investorAddress','investmentAmount','tenor']) assert.ok(APP_HTML.includes('name="' + name + '"'));
  for (const obsolete of ['name="documentBody"','name="documentNumber"','name="effectiveDate"']) assert.ok(!APP_HTML.includes(obsolete));
  assert.ok(APP_HTML.includes('data-mou-review'));
  assert.ok(APP_HTML.includes('Review Dokumen MOU'));
  assert.ok(APP_HTML.includes('data-mou-review-confirm'));
  assert.ok(APP_HTML.includes("document.addEventListener('submit',e=>"));
  assert.ok(APP_HTML.includes("confirmButton.addEventListener('click',async event=>"));
  assert.ok(APP_HTML.includes("api('/api/admin/mous',{method:'POST'"));
  assert.ok(APP_HTML.includes("if(!result||result.ok!==true||!result.id)"));
  assert.ok(APP_HTML.includes("confirmButton.addEventListener('click',async event=>"));
  assert.ok(!APP_HTML.includes(" },{once:true});"));
  assert.ok(APP_HTML.includes("min-height:0;display:flex;flex-direction:column;justify-content:center;gap:8px"));
  assert.ok(APP_HTML.includes('Konfirmasi & Kirim ke User'));
  assert.ok(APP_HTML.includes('z-index:3;min-height:76px;background:#07111f'));
  assert.ok(APP_HTML.includes('display:inline-flex;align-items:center;justify-content:center;min-height:46px'));
  assert.ok(!APP_HTML.includes('Buat & Kirim MOU ke User'));
});

test('User receives the luxury document in a signature canvas and can return it to Admin', () => {
  assert.ok(APP_HTML.includes('class="nx-mou-frame"'));
  assert.ok(APP_HTML.includes('MOU_TEMPLATE_CLIENT_SCRIPT'));
  assert.ok(MOU_TEMPLATE_CLIENT_SCRIPT.includes('canvas.toDataURL'));
  assert.ok(MOU_TEMPLATE_CLIENT_SCRIPT.includes("credentials:'same-origin'"));
  assert.ok(APP_HTML.includes('nexus-mou-signed'));
  assert.ok(backend.includes('MOU_TEMPLATE_HTML.replace'));
});

test('Admin menu lists all existing portal sections and the bell is conditional', () => {
  for (const label of ['Dashboard','Pengguna','Notifikasi','Trade','Lainnya','Deposit','Penarikan','Trading','Saldo','Rekening','Kode Undangan','Dokumen MOU']) assert.ok(APP_HTML.includes(label));
  assert.ok(APP_HTML.includes("pendingItems.length?'has-alert':'"));
  assert.ok(APP_HTML.includes('data-mou-ack'));
  assert.ok(APP_HTML.includes('data-mou-view'));
  assert.ok(APP_HTML.includes('mouAdminPreviewModalHtml(doc)'));
  assert.ok(backend.includes("m.status='PENDING_SIGNATURE'"));
  assert.ok(backend.includes('AS requires_action'));
  assert.ok(APP_HTML.includes('needsAction=Number(item.requires_action)'));
});

test('Admin can review the completed MOU before dispatch and Audit Log is hidden', () => {
  assert.ok(APP_HTML.includes('function mouPreviewModalHtml(data)'));
  assert.ok(APP_HTML.includes('data-mou-review-close'));
  assert.ok(APP_HTML.includes('data-mou-review-confirm'));
  assert.ok(APP_HTML.includes("DOCUMENT_NUMBER:data.documentNumber||'NEX-MOU-AUTO'"));
  assert.ok(APP_HTML.includes("draft.tenor=tenor+' hari kalender'"));
  assert.ok(APP_HTML.includes('documentNumber:currentDraft.documentNumber'));
  assert.ok(!APP_HTML.includes('data-admin-tab="audit"'));
  assert.ok(!APP_HTML.includes('data-admin-panel="audit"'));
  assert.ok(!APP_HTML.includes('Audit Log Admin'));
});

test('Admin user registry is a spreadsheet-style User-only table', () => {
  assert.ok(APP_HTML.includes('nx-admin-users-table'));
  assert.ok(APP_HTML.includes("(u.users||[]).filter(x=>x.role==='user')"));
  assert.ok(APP_HTML.includes('Tanggal Daftar'));
  assert.ok(APP_HTML.includes('Verifikasi'));
  assert.ok(!APP_HTML.includes("esc(x.phone||x.email)+' · '+esc(x.role)+' · '+esc(x.status)"));
  assert.match(backend, /u\.is_verified,u\.bank,u\.account_number,u\.account_name/);
});
