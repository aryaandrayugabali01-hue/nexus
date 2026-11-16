# NexusTrade | Audit & Deployment Report

Audit date: 16 November 2026 (WIB)
Repository: aryaandrayugabali01-hue/nexus, branch main
Cloudflare account: 67d2069a9ae076d3ce63a9aca629ea8b

## Executive result

**Status: NOT READY for real-money trading, deposits or withdrawals.** The application remains SANDBOX_TRADING. It can be used to review internal account, wallet-ledger, admin and simulated trading workflows only. CI validation or a Worker deployment does not prove that a broker order, payment or payout was executed.

## Infrastructure isolation

| Layer | ShariaEarn++ reference | NexusTrade |
|---|---|---|
| Application database | Separate Neon PostgreSQL project/owner | Cloudflare D1 nexustrade-db |
| Database ID | little-dawn-38626513 | d67caf1c-4768-4dcb-bd3e-f80a0a5b050b |
| Runtime | ShariaEarn++ application | Worker nexus, binding DB |
| Git repository | Source access not verified | aryaandrayugabali01-hue/nexus, main |

NexusTrade source and Worker use only the specified NexusTrade D1 UUID. No ShariaEarn++ or PremiumDigital runtime identifiers appear in the Nexus runtime, migration schema, or Wrangler configuration. No ShariaEarn++ application, repository, database, Worker, secret or configuration was changed.

The ShariaEarn++ public URLs /, /?admin and /owner could not be retrieved by this audit session (public fetch returned a cache miss). Its current interface and implementation are therefore **unverified** here. No feature was claimed as ported without source evidence.

## Production resource inspection

- Worker nexus, latest inspected before this release: version 7, ID 5fec3746-2643-4138-b68e-c3af8d6fefbd, receiving 100% traffic.
- Custom domain nexustrade.web.id was attached to Worker nexus and enabled.
- D1 binding DB matched UUID d67caf1c-4768-4dcb-bd3e-f80a0a5b050b.
- D1 nexustrade-db is in APAC.
- Cloudflare secret-name inventory: ADMIN_PASSWORD, ADMIN_USERNAME, NEXUS_BOOTSTRAP_KEY, OWNER_PASSWORD, OWNER_USERNAME.
- Secret values are not exposed by Cloudflare's secret inventory API. Their contents and validity are unknown. Source scan shows only NEXUS_BOOTSTRAP_KEY is consumed by the current runtime; the four ADMIN/OWNER username/password bindings are not referenced by the current source.

## Production D1 audit

Application tables: users, sessions, wallets, ledger, deposit_requests, withdrawal_requests, exchange_trades, positions, audit_logs, owner_guard, auth_attempts and idempotency_requests. The database also contains Cloudflare-managed _cf_KV and an unreferenced nexus_deploy_staging table with 5 rows. The staging table was preserved.

| Table | Rows at audit time |
|---|---:|
| users | 0 |
| sessions | 0 |
| wallets | 0 |
| ledger | 0 |
| positions | 0 |
| deposit_requests | 0 |
| withdrawal_requests | 0 |
| owner_guard | 0 |
| audit_logs | 0 |
| idempotency_requests | 0 |
| nexus_deploy_staging | 5 |

Migrations 0001_initial.sql and 0002_idempotency.sql are recorded as applied. PRAGMA foreign_key_check returned no rows. The D1 Admin API rejected PRAGMA integrity_check with SQLITE_AUTH, so a full SQLite integrity check was not completed. No production user or transaction records were inserted during this audit.

## Implemented source behavior and limits

| Feature | Implemented behavior | Remaining production boundary |
|---|---|---|
| Registration/login | User records, PBKDF2-SHA256 password hashes, rate-limited login and registration, secure cookie sessions | Owner bootstrap secret must be verified by the project owner |
| Wallet/ledger | Fixed-point 8-decimal units, append-only ledger triggers, payload-bound idempotency | Internal records only, not custodied funds |
| Deposit | Request queue and admin review | Admin approval credits internal ledger; no incoming payment verification |
| Withdrawal | Request queue, locked-balance reservation, admin approve/reject | Approval settles internal hold; no external payout is sent |
| Exchange | Internal conversion using market quote | Not an external exchange or broker order |
| Long/Short | Local simulated positions, margin lock, P&L and settlement | SANDBOX only; no external broker/exchange order |
| Market data | Public Binance 24-hour ticker with static sample fallback | No configured Indonesian-authorised provider feed; OHLC and exchange order book are not connected |
| Admin | User review, deposit/withdrawal queue, position review, manual wallet adjustment | Operates on internal simulation ledger |
| Owner | One-time owner bootstrap, role administration and audit log | owner_guard is empty; bootstrap has not been tested in production |
| UI | Responsive layout, Home, Transaksi, Trade, Profile, Admin and Owner views | Physical mobile/desktop acceptance test not completed here |

New registrations receive 10,000 USDT simulation credit. It has no cash value and cannot be withdrawn as cash. The terminal labels execution as simulated and the order-book view as illustrative. The price panel explicitly states that the OHLC chart is not connected. The market badge distinguishes LIVE TICKER from SAMPLE FEED.

## Changes in this release

- API JSON responses use Cache-Control: no-store.
- Health and public configuration explicitly report realExecution=false and disclose that broker execution, deposit provider, payout provider and custody are NOT_CONFIGURED.
- Registration attempts are rate-limited by Cloudflare source IP using the existing auth_attempts table.
- The chart no longer depicts a fabricated OHLC line as historical market data.
- wrangler.jsonc explicitly pins the Cloudflare account, Worker, D1 UUID, custom domain, migration directory and observability. workers_dev=false and preview_urls=false close workers.dev and version-preview endpoints while retaining the custom production domain.
- GitHub Actions deploys the existing Worker after a main push passes validation. Existing Cloudflare repository secrets and the pinned Wrangler configuration are used.
- Both compressed source snapshots were regenerated from tested JavaScript modules so the restore step cannot overwrite the changes with old source.

## Validation and evidence

- node --check src/index.js: PASS.
- node --check src/ui.js: PASS.
- npm run check: PASS after restoring the packed source snapshots.
- npm test: PASS, 13/13 tests, including Worker health/config route runtime tests with a D1 stub.
- Worker version, traffic allocation, secret-name inventory, custom domain and D1 binding: inspected through Cloudflare API before this release.
- D1 schema, production row counts, migration records and foreign-key check: inspected with read-only D1 queries.
- Public production page/API HTTP test: NOT VERIFIED. The audit execution environment blocked outbound requests to the domain. This does not establish that the domain is down.
- Local Wrangler deployment or local D1 emulator E2E: NOT RUN in the extracted workspace.
- Production registration, session creation, wallet mutation and idempotency replay: NOT exercised, to avoid creating records in the empty production database.
- Owner initialization: NOT exercised because secret values cannot be read from Cloudflare's secret-name inventory.

## Deployment configuration

Cloudflare documents workers_dev as controlling the workers.dev endpoint and preview_urls as controlling Worker Version/Preview URLs. Both are explicitly false in this release configuration. The custom domain remains configured. Observability logs and traces remain enabled and persisted. The post-deployment Worker settings must be checked again after GitHub Actions completes.

## Indonesian regulatory and provider boundary

POJK 23 Tahun 2025 (effective 10 November 2025) expands the Digital Financial Asset perimeter to include certain digital-asset derivatives. OJK's public explanation says an exchange trading derivative digital financial assets must first obtain OJK approval; a trader executing customer orders on an OJK-approved exchange must have a cooperation agreement with that exchange and notify OJK in writing; margin must use a designated account arrangement; and customers must complete a knowledge test. PADK OJK 3 Tahun 2026, effective 1 September 2026, provides additional implementation requirements. The exact classification of NexusTrade's intended product and applicable legal requirements must be confirmed with qualified Indonesian counsel and relevant regulators.

OJK published a Digital Financial Asset Trading Operator list with status dated 22 September 2026. No provider or exchange from that list has been selected, contracted or connected in this repository. A fiat payment/payout provider has not been selected or checked against Bank Indonesia's current licensing register. A generic global futures API or payment API key alone does not prove that the planned Indonesian product is authorised.

## Actions required from the project owner

1. **Owner bootstrap:** privately set or rotate NEXUS_BOOTSTRAP_KEY in the existing Worker secret manager to a random value of at least 32 characters. Register the intended first account, enter the key once under Profile → Owner Initialization, then verify the owner role and owner_guard row. Do not send the secret in chat. The current owner_guard table is empty.
2. **Trading provider:** select an eligible Indonesian-authorised provider/exchange for the exact product (spot or derivatives), supply official API documentation, sandbox/production credentials, cooperation agreement/authorisation where required, customer-account model, asset list, risk/knowledge-test requirements, custody/margin model, and supported order/position/history endpoints.
3. **Payments:** select a suitably licensed Indonesian payment provider and payout rail; complete merchant onboarding; supply official API docs, webhook signature specification, reconciliation process, refunds/chargebacks handling and production credentials.
4. **Operational/legal controls:** supply the operating legal entity and counsel-approved customer agreement, risk disclosures, fee schedule, KYC/AML/sanctions workflow, complaint/refund process, incident response and records-retention policy. These are not evidenced as complete in the current source.
5. **Acceptance tests:** after provider integrations are implemented, test deposits, refunds, withdrawals, order submission/cancel/replace, broker confirmations, position sync, stop-loss/take-profit, partial fills, connection recovery, ledger reconciliation and production webhooks with provider-approved test accounts before enabling live funds.

Until those requirements are met and independently tested, NexusTrade must remain a sandbox. No balance, deposit approval, withdrawal approval or Long/Short position in the current application represents a real-money transaction.


## ShariaEarn++ reference mapping and WhatsApp authentication update

Reference archive fingerprint is pinned in `docs/SHARIAEARN_REFERENCE_MAP.md` (SHA-256 `0c3c9e781633f549d0eb3171f2a2b21cfcd516b488ae6c78044d92b7e92a12a5`). Re-extracting the same archive is no longer required for routine changes; use the pinned map and inspect only the named source module.

| Requirement | Status | Evidence / scope |
|---|---|---|
| User login by WhatsApp phone + password | **SESUAI** | Worker login now normalizes Indonesian phone formats and queries the unique phone identity |
| Registration phone-confirmation step | **SESUAI** | Mobile-first registration UI follows the recovered three-stage UI flow |
| Password + mandatory invite-code form | **SESUAI** | Password minimum 6 characters; invite code is required and stored |
| Phone uniqueness | **SESUAI** | Additive migration 0003 adds a unique partial index on non-empty phone values |
| WhatsApp OTP delivery/verification | **BELUM DAPAT DIVERIFIKASI / NOT IN REFERENCE** | Recovered ShariaEarn UI text mentions WhatsApp verification, but its confirmation button only changes UI state and the recovered auth API has no OTP send/verify endpoint. Neither app should claim an OTP was sent |
| Invite-code registry validation | **NOT IN REFERENCE** | Recovered registration API stores `inviteCodeUsed` but does not validate against an invitation registry. Nexus requires a non-empty code and stores it, consistent with the observed reference |
| Separate admin and owner login screens/credential flows | **BELUM SESUAI** | Nexus currently authorizes admin/owner roles through the user session; separate login parity remains |
| IDR bank-transfer deposit with proof upload | **SESUAI (CODE + CI)** | IDR-only request, minimum Rp2.000.000, compressed private D1 receipt, first-deposit bank binding, PENDING review and Admin approve/reject. Receipt authenticity/payment is still manually reviewed; no bank API is connected |
| Trade pending queue with admin settlement | **SESUAI (SANDBOX CODE + CI)** | User trades stay OPEN; user close is blocked; Admin/Owner sets USDT profit/loss, returns margin plus/minus result to the immutable ledger and closes the trade |
| Owner/admin feature parity outside authentication | **BELUM SESUAI** | Requires feature-by-feature port and acceptance tests using the pinned source map |

### WhatsApp schema compatibility

Migration `0003_whatsapp_auth.sql` is additive. It adds nullable `users.phone`, `users.invite_code_used`, and a unique partial phone index. The existing `email NOT NULL UNIQUE` field is retained as an internal compatibility identifier; user-facing login and API identity use WhatsApp phone. The previous D1 audit recorded zero user rows, so no existing production account was available to convert. Re-check row counts before any future identity migration if users have since registered.

### Release gate

The source changes are committed to `main`. They are not considered production-complete until GitHub Actions validates the restored source, applies migration 0003, deploys Worker `nexus`, and the live domain health check confirms the updated Worker version. This remains a sandbox application; no real broker execution, incoming payment verification, or external payout is configured.


## Nexus parity implementation update (16 November 2026)

| Requirement | Latest result | Verification |
|---|---|---|
| WhatsApp login + password and phone normalization | **SESUAI** | Source tests and successful CI run #22 |
| Registration phone confirmation, password and mandatory invite code | **SESUAI** | Source tests and successful CI run #22; exactly as the recovered ShariaEarn UI/API does, without an OTP provider |
| IDR balance in whole rupiah | **SESUAI (SOURCE)** | Asset-specific parse/format functions keep IDR as integer rupiah and crypto/stablecoins at 8-decimal fixed point |
| Deposit IDR, minimum Rp2.000.000, transfer proof, bank binding | **SESUAI (SOURCE + CI PENDING)** | Migration 0004, compressed image upload (512 KiB target), D1 private proof field, first-deposit bank bind, and authenticated Admin approval/rejection |
| Withdrawal IDR to bound bank account | **SESUAI (SOURCE + CI PENDING)** | Requires bound account, locks IDR balance, Admin approve/reject; external payout remains manual |
| Trade pending queue + Admin settlement | **SESUAI (SANDBOX SOURCE + CI PENDING)** | User close blocked; Admin/Owner enters final USDT P/L, returns margin plus/minus result, writes ledger and audit trail |
| Separate Admin and Owner login screens | **BELUM SESUAI** | The current app still uses roles in the main user session |
| Full Owner console / system, cashbook and financial report parity | **BELUM SESUAI** | Remaining functions require separate feature mapping and tests |
| Public domain access from this audit environment | **BELUM DAPAT DIVERIFIKASI** | Outbound fetch tool denies nexustrade.web.id at network policy level. This is not an application HTTP result |
| Payment confirmation and external payout | **BELUM TERINTEGRASI** | Admin reviews the submitted image manually; no bank/payment/payout provider is configured |

### IDR accounting detail

Migration `0004_idr_deposit_proof_trade_settlement.sql` adds bank account columns, receipt storage on D1, and settlement metadata to existing tables. IDR is stored as whole rupiah; USDT and crypto continue using the existing 8-decimal integer unit scheme. This separation is required because Rp2.000.000 must not be converted into crypto-style 1e8 units.

The deposit image is limited to JPG/PNG/WEBP, accepted up to 8 MB before browser-side compression, and submitted to D1 at a maximum encoded size of approximately 700 KB. Only the authenticated Admin deposit list returns the stored proof image. The application does not independently query the bank to validate the transfer.

Migration 0004 was created after the initial WhatsApp migration. GitHub Actions must complete the latest validation run before the new backend/UI source is considered deployed. No real money, external bank transfer or broker execution is enabled.
