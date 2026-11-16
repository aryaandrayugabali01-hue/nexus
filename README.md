# NexusTrade

**NEXUS · NexusTrade** is a new, independently implemented Cloudflare Worker + D1 application. It is not a continuation, fork, or deployment recovery of ShariaEarn++.

## Independent infrastructure

- Repository: `aryaandrayugabali01-hue/nexus`, branch `main`
- Production domain: `https://nexustrade.web.id`
- Cloudflare Worker: `nexus`
- Cloudflare D1: `nexustrade-db`
- D1 UUID: `d67caf1c-4768-4dcb-bd3e-f80a0a5b050b`
- Cloudflare account: `aryaandrayugabali01@gmail.com`

ShariaEarn++ runs separately on Neon PostgreSQL under a different owner, provider and project. NexusTrade uses only its own Cloudflare D1 binding. No ShariaEarn++ data, credentials, secrets or production resources are shared.

## Product boundary

This release is a **sandbox trading application**. It supports registration, login/session, profile, multi-asset wallet, immutable ledger, deposit/withdrawal approval queue, asset exchange, Long/Short trade simulation, server-calculated P&L/settlement, admin controls, owner tools and audit logs.

- New accounts receive a clearly labelled 10,000 USDT sandbox balance. It has no cash value and cannot be withdrawn.
- Market prices use Binance public ticker data when available; a labelled sample feed is used if the public feed is unavailable.
- Long/Short orders are simulated and are not sent to a broker or exchange.
- Deposit requests are credited only after administrator approval.
- Withdrawal approvals settle the internal hold; actual payout remains manual and external.
- No payment gateway, custodian, blockchain signer, fiat rail, broker execution connection or licensed intermediary is configured.

This is for functional evaluation, not real-money trading or payments.

## Architecture

- Worker module: `src/index.js` and `src/ui.js`
- Database schema: `migrations/`
- User login: WhatsApp phone number + password. Phone numbers are normalized to the local Indonesian format before lookup. Registration follows the reference flow: phone confirmation step, password, and required invite code.
- A unique phone column is the user identity. A synthetic internal email remains only to satisfy the pre-existing database constraint; it is not used for login or shown as a contact address.
- Passwords: PBKDF2-SHA256 hashes, 210,000 iterations
- Sessions: random opaque tokens; only SHA-256 hashes stored in D1
- Ledger: fixed-point integer amounts with 8 decimal places, append-only triggers
- Mutations: mandatory `Idempotency-Key`, payload hash binding, replay protection
- Trading: server-side sandbox P&L and settlement, leverage capped at 10x
- UI: responsive mobile-first Home, Transaksi, Trade, Profile navigation

The Git repository stores compressed source snapshots in `src/*.js.gz.b64`. The restore script recreates readable JavaScript source before tests, local development or deployment. The ZIP distribution includes both readable source modules and the restore bundles.

## Local setup

Requirements: Node.js 20+ and npm.

```sh
npm install
cp .dev.vars.example .dev.vars
# Set a private NEXUS_BOOTSTRAP_KEY (at least 32 random characters) in .dev.vars
npm run db:local
npm run dev
```

Register a user, then open **Profile → Owner initialization** and enter the bootstrap key. This one-time action assigns the first account as owner. Keep the key private and rotate/remove it after initialization.

## Production operations

`wrangler.jsonc` targets Worker `nexus`, D1 `nexustrade-db` and custom domain `nexustrade.web.id`.

```sh
npm run db:remote
npx wrangler secret put NEXUS_BOOTSTRAP_KEY
npm run deploy
```

GitHub Actions validates and deploys on every push to `main`; it can also be started with `workflow_dispatch`. Deployment requires the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## Validation

```sh
npm run check
npm test
npm run db:local
```

The test suite covers required APIs, identity/configuration, sandbox boundary, fixed-point ledger schema, decimal-comma input, leverage and role safeguards, mobile trade controls, idempotency protections, and WhatsApp phone-based login/registration. The ShariaEarn reference UI has a confirmation step but its recovered auth API does not implement WhatsApp OTP delivery or validation. A passing source test is not a substitute for deployed end-to-end testing.

## Naming and project independence

Application name, brand, package, Worker, database and domain use NEXUS / NexusTrade. The ShariaEarn++ product reference was used only to understand product requirements; there is no shared runtime or data.
