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

- New accounts start with zero available balance. Wallet rows are created at registration, but balances increase only through recorded ledger operations such as an approved deposit or an authorized Admin adjustment.
- Market ticker prices use live Kraken, Binance Spot (including `data-api.binance.vision`), then CoinGecko in that order. The Worker caches validated snapshots for 5 seconds and can display the last validated snapshot for up to 60 seconds when providers are unavailable. No sample/demo price is returned as a live market quote.
- Wallet balances are read directly from Cloudflare D1 and are independent from market-data providers. The User Home and other account pages render even when all public market providers are offline; only market valuation/trading actions that require a current quote are restricted.
- Long/Short orders are simulated and are not sent to a broker or exchange.
- IDR deposit requests require a transfer receipt image (JPG/PNG/WEBP, compressed to 512 KiB), payment method, and first-deposit bank/account-owner details. The first accepted deposit binds the user's withdrawal bank account. The receipt is stored in a protected D1 field and returned only through the authenticated Admin API. A deposit stays PENDING and credits the IDR ledger only after Admin approval.
- IDR withdrawals are available only after the first-deposit bank account is bound. The request moves the whole-rupiah amount from available to locked IDR balance. Admin approval settles the internal hold; actual bank payout remains manual and external.
- New sandbox trades stay OPEN in the Admin settlement queue. Only Admin/Owner can set the final USDT profit/loss and settle a trade; the margin plus/minus the settlement result is returned to the user's USDT wallet and recorded in the immutable ledger.
- No payment gateway, bank statement verifier, external payout integration, custodian, blockchain signer, broker execution connection or licensed intermediary is configured.

This is for functional evaluation, not real-money trading or payments.

## Architecture

- Worker module: `src/index.js` and `src/ui.js`
- Database schema: `migrations/`
- User login: WhatsApp phone number + password. Phone numbers are normalized to the local Indonesian format before lookup. Registration follows the reference flow: phone confirmation step, password, and required invite code.
- Admin and Owner use separate login pages (`/admin/login` and `/owner/login`) with `ADMIN_USERNAME`/`ADMIN_PASSWORD` and `OWNER_USERNAME`/`OWNER_PASSWORD` Cloudflare Secrets. They receive distinct role sessions, mapped to internal control-account records for audit, approval and settlement.
- A unique phone column is the user identity. A synthetic internal email remains only to satisfy the pre-existing database constraint; it is not used for login or shown as a contact address.
- Passwords: PBKDF2-SHA256 hashes, 100,000 iterations, matching the Cloudflare Workers Web Crypto runtime limit
- Sessions: random opaque tokens; only SHA-256 hashes stored in D1
- Ledger: fixed-point integer amounts with 8 decimal places for crypto/stablecoin assets; IDR is stored as whole rupiah, append-only triggers
- Mutations: mandatory `Idempotency-Key`, payload hash binding, replay protection
- Trading: server-side sandbox P&L and Admin settlement, with fixed leverage choices of 5x, 10x, 20x, 40x, 80x and 160x. The exact selected multiplier is stored in `positions.multiplier_x`; the legacy integer `leverage` field remains capped for schema compatibility.
- Registration invitations: only `inexus` and `nexuslive` are accepted for new registrations after trim/lowercase normalization. Historic invitation rows and usage counts remain available for audit, while new code creation/reactivation is blocked by Worker validation and D1 triggers.
- UI: responsive mobile-first Home, Transaksi, Trade, Profile navigation

The readable modules `src/index.js` and `src/ui.js` are the canonical source. `npm run source:pack` regenerates the compressed distribution snapshots in `src/*.js.gz.b64` before tests, local development, CI packaging and deployment, so an older bundle can never overwrite a newer source fix. The ZIP distribution includes both readable source modules and the restore bundles.

## Local setup

Requirements: Node.js 20+ and npm.

```sh
npm install
cp .dev.vars.example .dev.vars
# Replace the local Admin and Owner credential placeholders with private values.
npm run db:local
npm run dev
```

Open `/admin/login` with the local Admin credentials or `/owner/login` with the local Owner credentials. The first successful login provisions that role's internal control account in the local D1 database. Admin and Owner remain separate portals and sessions. The Profile-based Owner initialization screen is not part of the current UI.

`NEXUS_BOOTSTRAP_KEY` is retained only for the legacy `/api/owner/bootstrap` fallback when Owner login secrets are not configured. It is not the normal Owner setup flow.

## Production operations

`wrangler.jsonc` targets Worker `nexus`, D1 `nexustrade-db` and custom domain `nexustrade.web.id`.

```sh
npm run db:remote
npx wrangler secret put NEXUS_BOOTSTRAP_KEY
npm run deploy
```

GitHub Actions validates and deploys on every push to `main`; it can also be started with `workflow_dispatch`. Deployment requires the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## ShariaEarn functional reference

The recovered ShariaEarn reference is indexed in `docs/SHARIAEARN_REFERENCE_MAP.md`. NexusTrade now follows its WhatsApp login/registration, IDR bank-deposit proof and locked bank-account withdrawal flow, and user trade pending/admin settlement flow. The recovered reference's WhatsApp confirmation UI does not actually send or verify an OTP; NexusTrade does not claim otherwise. Its invite-code API also stores the supplied code without validating it against an invitation registry.

The bank receipt is stored on NexusTrade D1 and is visible to authenticated Admin/Owner roles. It is not independently checked against a bank statement. Admin approval only credits the internal sandbox IDR ledger. External bank payout remains manual.

## Validation

```sh
npm run check
npm test
npm run db:local
```

The test suite covers required APIs, identity/configuration, sandbox boundary, fixed-point ledger schema, decimal-comma input, leverage and role safeguards, mobile trade controls, idempotency protections, and WhatsApp phone-based login/registration. The ShariaEarn reference UI has a confirmation step but its recovered auth API does not implement WhatsApp OTP delivery or validation. A passing source test is not a substitute for deployed end-to-end testing.

## Naming and project independence

Application name, brand, package, Worker, database and domain use NEXUS / NexusTrade. The ShariaEarn++ product reference was used only to understand product requirements; there is no shared runtime or data.
