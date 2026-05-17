# Security & DDoS Posture

This document summarizes the current threat model, deployed mitigations, and known residual risks for the CCA-F Mock Exam site.

## Architecture (relevant to security)

- **Static Next.js app** deployed to Vercel.
- **No backend, no database, no authentication.** All state lives in the user's `localStorage`.
- **No API keys or secrets** anywhere in the runtime — verified via `npm audit` and source grep.
- **No user-generated content** is persisted server-side or shared between users.

This significantly narrows the attack surface: there is no data to exfiltrate beyond what a user has already typed into their own browser, and no shared state to corrupt.

---

## Vercel platform protections (inherited)

Vercel provides several built-in mitigations on every deployment, including the free tier:

| Threat | Vercel mitigation | Notes |
|---|---|---|
| **Volumetric DDoS** (L3/L4) | Edge network absorbs and filters. Anycast routing distributes traffic globally. | No action needed. |
| **Application-layer DDoS** (L7) | Free tier includes built-in rate limiting per IP at the edge. | Caveat: extreme volume can still trigger Vercel's **Attack Challenge Mode**, which serves a JS challenge — paid feature for proactive enabling, but Vercel may auto-enable under stress. |
| **TLS** | Free Let's Encrypt cert, auto-renewed. TLS 1.2+ enforced. | HSTS now also enforced in app headers — see below. |
| **Bot traffic** | Basic bot detection on the edge. Advanced bot management (BotID) is a paid feature. | Acceptable for a static study site. |
| **Origin shielding** | Vercel's edge IS the origin — no separate origin to expose. | Eliminates a whole class of attacks. |

**If a sustained DDoS attack happens**, options in escalation order:

1. Wait it out — Vercel's edge will absorb most traffic.
2. Enable a Vercel **Web Application Firewall (WAF)** rule (paid) to block specific patterns.
3. Enable Vercel **Attack Challenge Mode** — JS challenge interstitial that filters out non-browser traffic.
4. Cloudflare in front of Vercel — adds another L7 protection layer.

For a personal study site with no monetization and no rivals, sustained targeted attacks are extremely unlikely.

---

## Application-level hardening (this repo)

### HTTP security headers (via `next.config.ts`)

All responses include:

- **`Content-Security-Policy`** — restricts script/style/img/font/connect to `'self'`, blocks plugins, prevents iframes (`frame-ancestors 'none'`), disallows base/form to external origins, upgrades insecure requests. `'unsafe-inline'` and `'unsafe-eval'` are required by Next.js runtime — caveat that XSS via injected script is theoretically possible if the app accepted untrusted input (it does not).
- **`Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`** — forces HTTPS for 2 years.
- **`X-Frame-Options: DENY`** — clickjacking prevention.
- **`X-Content-Type-Options: nosniff`** — MIME-sniffing prevention.
- **`Referrer-Policy: strict-origin-when-cross-origin`** — minimizes referrer leakage.
- **`Permissions-Policy`** — denies camera, microphone, geolocation, USB, FLoC, payment, motion sensors.
- **`Cross-Origin-Opener-Policy: same-origin`** — process isolation.
- **`Cross-Origin-Resource-Policy: same-origin`** — restricts cross-origin embedding.
- **`X-Powered-By` header removed** — minor fingerprinting hardening.

Verifiable at runtime once deployed: `curl -I https://cca-mock-exam.vercel.app/`.

### Dependency hygiene

- `npm audit` → **0 vulnerabilities** (as of latest commit).
- `postcss` is pinned via `overrides` to `^8.5.10` to patch the GHSA-qx2v-qp2m-jg93 CSS stringify XSS, which Next.js 16 still bundles transitively.
- No third-party JavaScript loaded from external CDNs at runtime — everything is bundled at build time.

### Input handling

- The only user input is **answer selections** (A/B/C/D radio button) and **checkbox toggles**. No free-form text inputs. No file uploads. No URL parameters parsed as code.
- Session IDs in URLs (`/results/[id]`) are read-only lookups into the user's own `localStorage`. Forging an ID just causes a "not found" page.

### Build-time supply chain

- Lockfile (`package-lock.json`) committed — installs are deterministic.
- `npm ci` in production builds.
- Dependencies from npm only; no postinstall scripts execute arbitrary downloads.

---

## Threats explicitly *not* mitigated

| Threat | Why not | Compensating control |
|---|---|---|
| **Vercel account compromise** | Outside the application's control. | Vercel 2FA on owner account; deployments require GitHub linkage. |
| **GitHub repo compromise** | Outside the application's control. | Strong password + GitHub 2FA. |
| **Browser-side localStorage tampering** | Local to the user; they can already see their own data. | No sensitive data is stored — at worst the user corrupts their own progress. |
| **CSP `'unsafe-inline'` / `'unsafe-eval'`** | Required by Next.js runtime. | Site never executes user-provided code; XSS surface is structurally minimal. Could be tightened with nonce-based CSP in a future hardening pass. |

---

## Login decision (deferred)

A login layer (GitHub SSO, etc.) was considered but **not implemented in v1** because:

- The site has **no per-user data worth syncing across devices** — sessions, history, and bookmarks all live in `localStorage`. Adding auth would require also adding a backend (Supabase, Firebase, etc.) and a database, which substantially changes the architecture and operational cost.
- Adding auth without a backend is mostly cosmetic.
- The current model — local-only state — is the simplest correct design for an exam-prep tool.

**If/when login is added**, it should land alongside (a) a real backend, (b) data residency / privacy decisions for stored progress, and (c) GitHub OAuth via NextAuth or similar.

---

## Reporting issues

If you find a security issue, please open a GitHub issue with `[security]` in the title or contact the repo owner directly.
