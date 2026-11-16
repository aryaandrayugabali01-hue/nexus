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

The providers, owners, project identifiers and runtime resources are different. NexusTrade source references only its own D1 UUID. No ShariaEarn++ secrets, database, credentials or bindings are shared. No ShariaEarn++ resource was modified during this audit.

## NexusTrade production infrastructure

- Cloudflare zone `nexustrade.web.id`: Active
- Assigned nameservers: `marty.ns.cloudflare.com`, `sharon.ns.cloudflare.com`
- Worker: `nexus`
- Worker custom domain: `nexustrade.web.id`, attached and enabled
- Worker D1 binding `DB`: UUID `d67caf1c-4768-4dcb-bd3e-f80a0a5b050b`
- D1 `nexustrade-db`: created in APAC
- DNS apex record observed: proxied AAAA `100::`

## D1 schema and data isolation

The NexusTrade D1 contains the 12 application tables `users`, `sessions`, `wallets`, `ledger`, `deposit_requests`, `withdrawal_requests`, `exchange_trades`, `positions`, `audit_logs`, `owner_guard`, `auth_attempts`, `idempotency_requests`, plus the two ledger immutability triggers. Application row counts inspected during the audit were zero. The internal `_cf_KV` table is Cloudflare-managed.

The D1 schema is independent of ShariaEarn++'s PostgreSQL schema and UUID.

## Source features

- Registration, login, logout, profile and secure cookie sessions
- Multi-asset wallet, fixed-point amounts and append-only ledger
- Deposit request and admin approval
- Withdrawal request with reserved balance and admin review; payout remains manual/external
- Asset exchange with debit/credit ledger entries and fee
- Long/Short sandbox positions, margin locking, server-side P&L and settlement
- Admin users, approvals, position monitoring and wallet adjustment
- Owner bootstrap, role administration and audit log
- Responsive mobile UI with chart, order-book snapshot, Long/Short controls, decimal comma and 0.01 margin input
- Mandatory payload-bound idempotency key on balance-changing actions

## Validation completed in the source workspace

- `node --check src/index.js`: PASS
- `node --check src/ui.js`: PASS
- `npm run check`: PASS
- `npm test`: PASS, 8/8 tests
- SQLite schema/migration test: PASS
- Source identity scan: no ShariaEarn++/PremiumDigital identifiers in runtime, schema, Worker configuration or UI

## Release boundary

The production Worker may currently serve a smoke-test placeholder rather than the full app. The full source must be deployed and the production `/api/health`, registration/session, wallet, idempotency replay, admin approval, exchange, trade settlement and browser UI must be tested before user acceptance. This build remains a sandbox: no real payment gateway, custodian, payout provider, broker or exchange execution integration is configured.
