# NexusTrade

NEXUS NexusTrade is a new, independently implemented Cloudflare Worker + D1 project. ShariaEarn++ is used only as a product reference; no ShariaEarn++ source code, production database, secrets, credentials, bindings or deployment are used.

## Production infrastructure

- Domain: https://nexustrade.web.id
- Cloudflare Worker: `nexus`
- Cloudflare D1: `nexustrade-db`
- D1 ID: `d67caf1c-4768-4dcb-bd3e-f80a0a5b050b`
- Branch: `main`
- Cloudflare zone status: Active
- Custom Worker domain: attached and enabled

## Current deployed release

The currently deployed Worker is a production smoke-test shell. It serves the NEXUS landing page and provides `GET /api/health`. The D1 binding is present. The complete application UI and workflows are not yet deployed in this release.

## Required completion before user acceptance

The complete release must include and pass tests for:
- Registration, login, secure sessions and profile
- Multi-asset wallet and append-only ledger
- Deposit and withdrawal request/approval
- Exchange and transaction history
- Long/Short trading simulation, chart, order book, leverage and decimal amount controls
- Server-side P/L and settlement
- Admin and owner dashboards, user management and audit log
- Mobile and desktop responsive UI

## Safety boundary

The current release is not a real-money trading venue. No payment gateway, custody, payout rail, broker execution or exchange execution is configured. Sandbox values have no cash value. Market reference quotes are not executable prices.

## Local development

Node.js 20+ and Wrangler 4 are required. Configure the D1 binding in `wrangler.jsonc`, then run `npm install`, `npm run dev` and `npm test`.
