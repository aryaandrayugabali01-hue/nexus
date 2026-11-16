# NexusTrade | Audit & Deployment Report

Audit date: 16 November 2026 (WIB)
Repository: `aryaandrayugabali01-hue/nexus`, branch `main`
Cloudflare account: `67d2069a9ae076d3ce63a9aca629ea8b`

## Infrastructure isolation

| Layer | ShariaEarn++ | NexusTrade |
|---|---|---|
| Owner/account | `zaindodi9@gmail.com` | `aryaandrayugabali01@gmail.com` |
| Provider | Neon PostgreSQL | Cloudflare D1 |
| Project/database | Neon project `little-dawn-38626513` | D1 `nexustrade-db` |
| Resource ID | `little-dawn-38626513` | `d67caf1c-4768-4dcb-bd3e-f80a0a5b050b` |
| Runtime binding | ShariaEarn++ Neon project | Worker `nexus` binding `DB` |

The providers, owners, project identifiers and runtime resources are different. NexusTrade uses only its own D1 binding. No ShariaEarn++ secrets, database, credentials or bindings are shared. No ShariaEarn++ resource was modified during this audit.

## NexusTrade production infrastructure

- Cloudflare zone `nexustrade.web.id`: Active.
- Worker `nexus`: exists and custom domain `nexustrade.web.id` is attached/enabled.
- Latest inspected deployment: Worker version 4, ID `1fa0ed33-5d2a-40f3-bc61-c83a718d9b25`, receiving 100% traffic; created `2026-11-16T07:14:25Z`.
- Worker module inspection returned the full NexusTrade application module, not the smoke-test placeholder mentioned in the earlier report.
- Worker D1 binding `DB`: UUID `d67caf1c-4768-4dcb-bd3e-f80a0a5b050b`.
- D1 `nexustrade-db`: reachable through Cloudflare D1 API in APAC.
- Worker secret inventory: empty. In particular, `NEXUS_BOOTSTRAP_KEY` is not configured, so the in-app Owner Initialization action cannot currently succeed.
- The public page and `/api/health` could not be fetched from this audit runtime. This is an unresolved external reachability check, not proof that the public site is down.

## D1 schema and production data

The D1 contains the 12 application tables `users`, `sessions`, `wallets`, `ledger`, `deposit_requests`, `withdrawal_requests`, `exchange_trades`, `positions`, `audit_logs`, `owner_guard`, `auth_attempts` and `idempotency_requests`, plus an unreferenced `nexus_deploy_staging` table and the two ledger immutability triggers. The `_cf_KV` table is Cloudflare-managed.

Read-only production counts at audit time: users 0, sessions 0, wallets 0, ledger entries 0, positions 0, pending deposits 0, pending withdrawals 0, and no row in `owner_guard`. No test user, wallet or financial transaction was inserted during this audit.

The D1 schema is independent of ShariaEarn++'s PostgreSQL schema and UUID.

## Implemented source behavior

- Registration, login, logout, profile and secure cookie sessions.
- Multi-asset internal wallet, fixed-point amounts and append-only ledger.
- Deposit request queue and admin approval. Approval credits the internal ledger; it does not verify an incoming payment.
- Withdrawal request with a reserved internal balance and admin review. Approval does not execute an external payout.
- Internal asset conversion based on a market-data quote; not an exchange order.
- Long/Short sandbox positions, margin locking, local P&L and settlement; not sent to a broker or exchange.
- Admin user review, request approvals, position monitoring and manual wallet adjustment.
- Owner bootstrap, role administration and audit log.
- Responsive mobile UI with chart, order-book snapshot, Long/Short controls, decimal-comma input and 0.01 margin minimum.
- Payload-bound idempotency key on balance-changing operations.

## Validation

- `node --check src/index.js`: PASS.
- `node --check src/ui.js`: PASS.
- `npm run check`: PASS.
- `npm test`: PASS, 8/8 tests.
- D1 schema and production table inventory: PASS.
- Production Worker deployment and DB binding inspected: PASS.
- Local Wrangler end-to-end test: NOT RUN because Wrangler was not installed in the extracted workspace and package installation timed out.
- Public browser/API reachability: NOT VERIFIED from the audit runtime.
- Source identity scan: no ShariaEarn++/PremiumDigital identifiers in Nexus runtime, schema, Worker configuration or UI.

## Release boundary and blockers

This release is a sandbox application, not a real-money trading venue. It has no configured broker/exchange order execution, payment gateway, custodian, payment rail, blockchain signer or payout integration. New accounts are seeded with 10,000 USDT clearly labelled as simulation credit.

For an Indonesian real-money derivatives flow, a generic global futures API is not sufficient. OJK's POJK 23/2025 describes derivatives trading on an OJK-approved exchange with a cooperation agreement between the trader and exchange, segregated margin arrangements, consumer risk-knowledge testing and related obligations. The selected provider, exchange agreement and execution API for the requested Long/Short product are not configured or evidenced in this project.

The immediate application setup blocker is the missing `NEXUS_BOOTSTRAP_KEY` Worker secret. It must be configured securely in the Cloudflare dashboard before the first user can initialize Owner and enable the admin console. Live trading remains blocked until a valid provider integration, per-user trading authorization, balance/order reconciliation, and appropriate operational/legal controls are implemented and tested.
