import assert from 'node:assert/strict';
import { createHash, webcrypto } from 'node:crypto';
import test from 'node:test';
import app from '../src/index.js';

if (!globalThis.crypto) globalThis.crypto = webcrypto;

const token = 'nexus-deposit-runtime-session';
const tokenHash = createHash('sha256').update(token).digest('base64');
const user = {
  id: 'deposit-runtime-user', email: '081234567890', phone: '081234567890',
  display_name: 'Deposit Runtime', role: 'user', status: 'ACTIVE',
  created_at: '2026-11-17T00:00:00.000Z', bank: null, account_number: null,
  account_name: null, is_verified: 0
};

class DepositD1 {
  constructor() { this.idempotency = null; this.batches = []; }
  prepare(sql) {
    const db = this;
    return {
      sql, args: [],
      bind(...args) { this.args = args; return this; },
      first() { return db.first(this.sql, this.args); },
      all() { return db.all(this.sql, this.args); },
      run() { return db.run(this.sql, this.args); }
    };
  }
  async first(sql, args) {
    if (sql.includes('SELECT is_paused FROM system_control')) return { is_paused: 0 };
    if (sql.includes('FROM sessions s JOIN users u')) { assert.equal(args[0], tokenHash); return user; }
    if (sql.includes('SELECT bank,account_number,account_name FROM users')) return { bank: null, account_number: null, account_name: null };
    if (sql.includes('SELECT request_hash,status,response_json FROM idempotency_requests')) return this.idempotency;
    throw new Error('Unexpected first query: ' + sql);
  }
  async all(sql) { throw new Error('Unexpected all query: ' + sql); }
  async run(sql, args) {
    if (sql.includes('INSERT INTO idempotency_requests(user_id,operation,idempotency_key,request_hash,status)')) {
      if (this.idempotency) throw new Error('UNIQUE constraint failed: idempotency_requests.user_id');
      this.idempotency = { request_hash: args[3], status: 'PROCESSING', response_json: null }; return { meta: { changes: 1 } };
    }
    if (sql.includes('DELETE FROM idempotency_requests')) { this.idempotency = null; return { meta: { changes: 1 } }; }
    throw new Error('Unexpected run query: ' + sql);
  }
  async batch(statements) {
    this.batches.push(statements.map(statement => ({ sql: statement.sql, args: statement.args })));
    for (const statement of statements) if (statement.sql.includes("UPDATE idempotency_requests SET status='COMPLETED'")) {
      this.idempotency.status = 'COMPLETED'; this.idempotency.response_json = statement.args[0];
    }
    return statements.map(() => ({ meta: { changes: 1 } }));
  }
}
const pngProof = 'data:image/png;base64,iVBORw0KGgo=';
const key = 'deposit-idem-key-0001';
function depositRequest(body, idempotencyKey = key) {
  return new Request('https://nexustrade.web.id/api/deposits', {
    method: 'POST',
    headers: { Cookie: 'nexus_session=' + token, 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey, 'CF-Connecting-IP': '203.0.113.10' },
    body: JSON.stringify(body)
  });
}
function depositPayload(overrides = {}) {
  return { asset: 'IDR', amount: '2000000', method: 'Rekening Pribadi', proofDataUrl: pngProof, referenceNote: 'Tes deposit', bank: 'BCA', accountNumber: '1234567890', accountName: 'Tester', ...overrides };
}

test('first User deposit binds bank, stores proof, writes audit and completes idempotency in one batch', async () => {
  const db = new DepositD1(), response = await app.fetch(depositRequest(depositPayload()), { DB: db }, {});
  assert.equal(response.status, 201);
  const result = await response.json();
  assert.equal(result.ok, true); assert.equal(result.status, 'PENDING'); assert.equal(result.accountBound, true);
  assert.equal(db.batches.length, 1); assert.equal(db.batches[0].length, 4);
  assert.ok(db.batches[0][0].sql.includes('UPDATE users SET bank=?'));
  assert.ok(db.batches[0][1].sql.includes('INSERT INTO deposit_requests'));
  assert.ok(db.batches[0][1].args.includes(pngProof));
  assert.ok(db.batches[0][2].sql.includes("status='COMPLETED'"));
  assert.ok(db.batches[0][3].sql.includes("'DEPOSIT_REQUESTED'"));
  assert.equal(db.idempotency.status, 'COMPLETED');
});

test('same first-deposit request and idempotency key replay without a second D1 write', async () => {
  const db = new DepositD1(), first = await app.fetch(depositRequest(depositPayload()), { DB: db }, {});
  assert.equal(first.status, 201);
  const second = await app.fetch(depositRequest(depositPayload()), { DB: db }, {});
  assert.equal(second.status, 200);
  const replay = await second.json();
  assert.equal(replay.replayed, true); assert.equal(replay.id, (await first.json()).id);
  assert.equal(db.batches.length, 1);
});

test('reusing a deposit idempotency key with changed bank details is rejected', async () => {
  const db = new DepositD1(), first = await app.fetch(depositRequest(depositPayload()), { DB: db }, {});
  assert.equal(first.status, 201);
  const changed = await app.fetch(depositRequest(depositPayload({ accountNumber: '1234567891' })), { DB: db }, {});
  assert.equal(changed.status, 409);
  assert.equal((await changed.json()).error.code, 'IDEMPOTENCY_KEY_REUSED');
  assert.equal(db.batches.length, 1);
});

test('deposit rejects a below-minimum amount and an invalid PNG signature before D1 writes', async () => {
  const db = new DepositD1();
  const low = await app.fetch(depositRequest(depositPayload({ amount: '1999999' })), { DB: db }, {});
  assert.equal(low.status, 400);
  const invalidProof = await app.fetch(depositRequest(depositPayload({ proofDataUrl: 'data:image/png;base64,AA==' }), 'deposit-idem-key-0002'), { DB: db }, {});
  assert.equal(invalidProof.status, 400); assert.equal(db.batches.length, 0); assert.equal(db.idempotency, null);
});
