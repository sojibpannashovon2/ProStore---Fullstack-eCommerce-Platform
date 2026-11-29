<a id="top"></a>

<div align="center">

<img src="./assets/banner.svg" alt="Kinora banner" width="100%"/>

<br/>

<img src="./assets/logo.svg" alt="Kinora logo" width="96"/>

# Kinora: Complete Engineering Documentation

<img alt="typing" src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=7C3AED&center=true&vCenter=true&width=760&height=40&lines=Multi-vendor+marketplace+%F0%9F%9B%8D%EF%B8%8F;Secure+by+design+%F0%9F%94%92;Fast+and+SEO+ready+%F0%9F%9A%80;English+%2B+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE+%F0%9F%8C%8D"/>

<img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white"/> <img alt="React" src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/> <img alt="Prisma" src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white"/> <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql&logoColor=white"/>
<br/>
<img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"/> <img alt="Auth.js" src="https://img.shields.io/badge/Auth.js-v5-7C3AED?style=for-the-badge&logo=authelia&logoColor=white"/> <img alt="Stripe" src="https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white"/> <img alt="Vercel" src="https://img.shields.io/badge/Vercel-deployed-000000?style=for-the-badge&logo=vercel&logoColor=white"/>
<br/>
<img alt="License" src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square"/> <img alt="Docs" src="https://img.shields.io/badge/docs-complete-8b5cf6?style=flat-square"/> <img alt="Roles" src="https://img.shields.io/badge/roles-4-f59e0b?style=flat-square"/> <img alt="Languages" src="https://img.shields.io/badge/languages-EN%20%7C%20BN-0ea5e9?style=flat-square"/> <img alt="Reviewed" src="https://img.shields.io/badge/last%20reviewed-2026--11--29-64748b?style=flat-square"/> <img alt="PRs" src="https://img.shields.io/badge/PRs-welcome-ec4899?style=flat-square"/>

</div>

> **Single-file reference** for architecture, features, security, database, environment, SEO and performance, deployment, operations, development workflow, decisions and roadmap.

## ✅ Implemented upgrades (Phases 1–4)

This section records the hardening and market-readiness work applied to the codebase. Items marked **adapter** are env-driven and degrade gracefully (stub/log) when credentials are absent.

### Phase 1 — Security & launch blockers
- **Seed credentials via env**: `db/seed-rbac.ts` reads `SEED_*_EMAIL` / `SEED_*_PASSWORD`; accounts without a password are skipped (no hardcoded creds).
- **Security headers** in `next.config.ts`: HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, CSP (Report-Only).
- **TOTP 2FA**: `lib/auth/totp.ts` (pure `node:crypto`), `User.twoFactorSecret` / `twoFactorEnabled`, and `setupTwoFactor` / `verifyTwoFactor` / `disableTwoFactor` actions (admin/super_admin).
- **Password reset & email verification**: token helpers (`lib/auth/tokens.ts`), actions, and pages `/forgot-password`, `/reset-password`, `/verify-email`.
- **Distributed rate limiting**: `rateLimitAsync` in `lib/security/rate-limit.ts` uses Upstash Redis REST when configured, else in-memory fallback.
- **Legal pages**: `/privacy`, `/terms`, `/returns`, `/shipping`, `/contact`.

### Phase 2 — SEO
- **Organization JSON-LD** in the root layout; **Product + BreadcrumbList JSON-LD** on product pages (existing).
- **Google Merchant feed**: `/api/feeds/google-merchant` (id, title, description, link, image_link, availability, price in BDT, condition, brand).
- **Sitemap** excludes soft-deleted products and includes legal pages; `robots.ts` blocks private areas.

### Phase 3 — Performance & infrastructure
- Composite index `Product(categoryId, isApproved, price)` (migration applied).
- `vercel.json` pins functions to Singapore (`sin1`).
- Existing: S3/DB image storage with `next/image`, ISR + `revalidateTag`, hot-path indexes.

### Phase 4 — Bangladesh market readiness (adapters)
- **Payments** (`lib/payments`): bKash (tokenized), Nagad, SSLCommerz, COD adapters + `getConfiguredGateways()`.
- **Courier** (`lib/courier`): Pathao, Steadfast, RedX adapters.
- **Notifications** (`lib/notifications`): SMS, WhatsApp Business, and rate-limited COD OTP (console stub when unconfigured).
- **Locations** (`lib/locations/bd` + `/api/locations`): Division→District cascade, BD phone validation (`01XXXXXXXXX`), courier zone mapping.
- **Shipping** (`lib/shipping/tiered`): free-shipping threshold (৳1,500) + zone fees (Dhaka ৳70 / sub ৳100 / outside ৳140).
- **Verified reviews** (`lib/reviews/verified`): delivered-order check helper.
- **Consent-gated analytics**: `ConsentBanner` in the root layout; GA4 loads only after consent.

> Not altered (to protect existing flows): URL `/en` `/bn` route migration, enforcing 2FA at sign-in, and rewiring the current checkout to the new adapters/courier/COD-OTP UI.

## 📊 At a glance

| 👥 Roles | 🤖 AI intents | 💳 Payments | 🌍 Languages | 🔐 Safety nets |
|:---:|:---:|:---:|:---:|:---:|
| **4**<br/>User, Seller, Admin, SuperAdmin | **25+**<br/>bilingual shopping agent | **4**<br/>SSLCommerz, Stripe, PayPal, COD | **2**<br/>English and Bangla (৳ / $) | **3**<br/>audit log, soft delete, session invalidation |

## 🧭 Quick navigation

| | | | |
|:---:|:---:|:---:|:---:|
| 🏠 [Overview](#ch1) | 🏗️ [Architecture](#ch2) | ✨ [Features](#ch3) | 🛡️ [RBAC and Security](#ch4) |
| 🔒 [Security Hardening](#ch5) | 🗄️ [Database](#ch6) | ⚙️ [Environment Variables](#ch7) | 🚀 [SEO and Performance Guide](#ch8) |
| ☁️ [Deployment](#ch9) | 🛠️ [Operations Runbook](#ch10) | 👩‍💻 [Development Guide](#ch11) | 🧭 [Architecture Decision Records (ADR)](#ch12) |
| 🗺️ [Roadmap: Market Readiness](#ch13) | &nbsp; | &nbsp; | &nbsp; |

## 📑 Table of contents

<sub>Click a chapter to expand its sections.</sub>

<details>
<summary><b>🏠 <a href="#ch1">1. Overview</a></b></summary>
<ul>
<li><a href="#s1-1">1.1 Roles at a glance</a></li>
<li><a href="#s1-2">1.2 10-minute onboarding</a></li>
<li><a href="#s1-3">1.3 Scripts</a></li>
<li><a href="#s1-4">1.4 Project structure</a></li>
<li><a href="#s1-5">1.5 Documentation rules</a></li>
<li><a href="#s1-6">1.6 Glossary</a></li>
</ul>
</details>

<details>
<summary><b>🏗️ <a href="#ch2">2. Architecture</a></b></summary>
<ul>
<li><a href="#s2-1">2.1 Goals and constraints</a></li>
<li><a href="#s2-2">2.2 Runtime stack</a></li>
<li><a href="#s2-3">2.3 System context</a></li>
<li><a href="#s2-4">2.4 Layered design</a></li>
<li><a href="#s2-5">2.5 Request lifecycle</a></li>
<li><a href="#s2-6">2.6 Multi-vendor order lifecycle</a></li>
<li><a href="#s2-7">2.7 Cross-cutting concerns</a></li>
<li><a href="#s2-8">2.8 Image storage resolution order</a></li>
<li><a href="#s2-9">2.9 Failure modes and mitigations</a></li>
<li><a href="#s2-10">2.10 Scaling path</a></li>
</ul>
</details>

<details>
<summary><b>✨ <a href="#ch3">3. Features</a></b></summary>
<ul>
<li><a href="#s3-1">3.1 Storefront</a></li>
<li><a href="#s3-2">3.2 Payments</a></li>
<li><a href="#s3-3">3.3 Localization</a></li>
<li><a href="#s3-4">3.4 Admin Dashboard</a></li>
<li><a href="#s3-5">3.5 Seller Dashboard</a></li>
<li><a href="#s3-6">3.6 AI Shopping Agent</a></li>
<li><a href="#s3-7">3.7 Notifications</a></li>
<li><a href="#s3-8">3.8 Capability matrix</a></li>
</ul>
</details>

<details>
<summary><b>🛡️ <a href="#ch4">4. RBAC and Security</a></b></summary>
<ul>
<li><a href="#s4-1">4.1 Roles</a></li>
<li><a href="#s4-2">4.2 Permission enforcement</a></li>
<li><a href="#s4-3">4.3 Role-change rules</a></li>
<li><a href="#s4-4">4.4 Account status and activity</a></li>
<li><a href="#s4-5">4.5 Audit logging</a></li>
<li><a href="#s4-6">4.6 Soft delete</a></li>
<li><a href="#s4-7">4.7 Wishlist privacy</a></li>
<li><a href="#s4-8">4.8 Threat protection in place</a></li>
<li><a href="#s4-9">4.9 Email alerts</a></li>
</ul>
</details>

<details>
<summary><b>🔒 <a href="#ch5">5. Security Hardening</a></b></summary>
<ul>
<li><a href="#s5-1">5.1 Assets and trust boundaries</a></li>
<li><a href="#s5-2">5.2 Threat model (STRIDE summary)</a></li>
<li><a href="#s5-3">5.3 Hardening checklist</a></li>
<li><a href="#s5-4">5.4 Logging and monitoring</a></li>
<li><a href="#s5-5">5.5 Incident response (summary)</a></li>
</ul>
</details>

<details>
<summary><b>🗄️ <a href="#ch6">6. Database</a></b></summary>
<ul>
<li><a href="#s6-1">6.1 Core models</a></li>
<li><a href="#s6-2">6.2 Enums</a></li>
<li><a href="#s6-3">6.3 Indexes (selected)</a></li>
<li><a href="#s6-4">6.4 Migrations</a></li>
<li><a href="#s6-5">6.5 Seeding</a></li>
</ul>
</details>

<details>
<summary><b>⚙️ <a href="#ch7">7. Environment Variables</a></b></summary>
<ul>
<li><a href="#s7-1">7.1 General</a></li>
<li><a href="#s7-2">7.2 Auth and security</a></li>
<li><a href="#s7-3">7.3 Database</a></li>
<li><a href="#s7-4">7.4 Payments</a></li>
<li><a href="#s7-5">7.5 Currency</a></li>
<li><a href="#s7-6">7.6 Storage (images)</a></li>
<li><a href="#s7-7">7.7 AI (optional local)</a></li>
<li><a href="#s7-8">7.8 Email</a></li>
<li><a href="#s7-9">7.9 Integrations (Phase 4 adapters)</a></li>
</ul>
</details>

<details>
<summary><b>🚀 <a href="#ch8">8. SEO and Performance Guide</a></b></summary>
<ul>
<li><a href="#s8-1">8.1 Targets (budgets)</a></li>
<li><a href="#s8-2">8.2 SEO</a></li>
<li><a href="#s8-3">8.3 Performance</a></li>
<li><a href="#s8-4">8.4 Verification checklist</a></li>
</ul>
</details>

<details>
<summary><b>☁️ <a href="#ch9">9. Deployment</a></b></summary>
<ul>
<li><a href="#s9-1">9.1 Vercel (current)</a></li>
<li><a href="#s9-2">9.2 Local production build</a></li>
<li><a href="#s9-3">9.3 Post-deploy checklist</a></li>
</ul>
</details>

<details>
<summary><b>🛠️ <a href="#ch10">10. Operations Runbook</a></b></summary>
<ul>
<li><a href="#s10-1">10.1 Service overview</a></li>
<li><a href="#s10-2">10.2 Monitoring and alerting</a></li>
<li><a href="#s10-3">10.3 Release process</a></li>
<li><a href="#s10-4">10.4 Backups and recovery</a></li>
<li><a href="#s10-5">10.5 Runbooks</a></li>
<li><a href="#s10-6">10.6 Routine maintenance</a></li>
<li><a href="#s10-7">10.7 Data retention (proposed, confirm with legal)</a></li>
<li><a href="#s10-8">10.8 Contacts and ownership (fill in)</a></li>
</ul>
</details>

<details>
<summary><b>👩‍💻 <a href="#ch11">11. Development Guide</a></b></summary>
<ul>
<li><a href="#s11-1">11.1 Environment</a></li>
<li><a href="#s11-2">11.2 Repository conventions</a></li>
<li><a href="#s11-3">11.3 Branching and commits</a></li>
<li><a href="#s11-4">11.4 Pull request checklist</a></li>
<li><a href="#s11-5">11.5 Testing strategy</a></li>
<li><a href="#s11-6">11.6 CI pipeline (GitHub Actions outline)</a></li>
<li><a href="#s11-7">11.7 Database changes</a></li>
<li><a href="#s11-8">11.8 Internationalisation</a></li>
<li><a href="#s11-9">11.9 Definition of done</a></li>
</ul>
</details>

<details>
<summary><b>🧭 <a href="#ch12">12. Architecture Decision Records (ADR)</a></b></summary>
<ul>
<li><a href="#s12-1">12.1 ADR-001: Next.js App Router with Server Components and Server Actions</a></li>
<li><a href="#s12-2">12.2 ADR-002: Prisma on PostgreSQL (Neon)</a></li>
<li><a href="#s12-3">12.3 ADR-003: Auth.js v5 with JWT sessions plus database re-check</a></li>
<li><a href="#s12-4">12.4 ADR-004: Four-role RBAC with permission names, enforced server-side</a></li>
<li><a href="#s12-5">12.5 ADR-005: Soft delete with SuperAdmin-only visibility</a></li>
<li><a href="#s12-6">12.6 ADR-006: Append-style audit log for important actions</a></li>
<li><a href="#s12-7">12.7 ADR-007: Multi-vendor orders split into SellerOrder</a></li>
<li><a href="#s12-8">12.8 ADR-008: Multiple payment gateways, SSLCommerz default</a></li>
<li><a href="#s12-9">12.9 ADR-009: Currency stored in USD, displayed per locale</a></li>
<li><a href="#s12-10">12.10 ADR-010: Image storage fallback chain</a></li>
<li><a href="#s12-11">12.11 ADR-011: Deterministic bilingual AI shopping agent with optional local LLM</a></li>
<li><a href="#s12-12">12.12 ADR-012: Move production images to object storage + CDN</a></li>
<li><a href="#s12-13">12.13 ADR-013: Locale in URL path instead of cookie</a></li>
<li><a href="#s12-14">12.14 ADR-014: Shared-store rate limiting</a></li>
<li><a href="#s12-15">12.15 Template</a></li>
</ul>
</details>

<details>
<summary><b>🗺️ <a href="#ch13">13. Roadmap: Market Readiness</a></b></summary>
<ul>
<li><a href="#s13-1">13.1 🔴 P0: Before public launch</a></li>
<li><a href="#s13-2">13.2 🟠 P1: First 1-2 months</a></li>
<li><a href="#s13-3">13.3 🟢 P2: Growth phase</a></li>
<li><a href="#s13-4">13.4 Bangladesh-specific market notes</a></li>
<li><a href="#s13-5">13.5 Suggested sequencing</a></li>
</ul>
</details>

---

<a id="ch1"></a>

## 🏠 1. Overview

> [!TIP]
> New here? Run the **10-minute onboarding**, then read **Architecture** and **RBAC and Security** before changing any code.


Kinora is a production-grade, multi-vendor eCommerce platform built with Next.js 16 (App Router, Turbopack), React 19, Prisma, PostgreSQL (Neon), TailwindCSS v4 and Auth.js v5. It includes a storefront, customer account area, seller onboarding, Admin and SuperAdmin dashboards, role-based access control, audit logging, soft delete, a custom AI shopping agent and multiple payment gateways.

<a id="s1-1"></a>

### 👥 1.1 Roles at a glance


| Role | Purpose |
|---|---|
| 👤 User (customer) | Browse, buy, review, own wishlist |
| 🏪 Seller | Manage own products and own seller orders |
| 🧑‍💼 Admin | Manage users/sellers, all products, orders, categories, coupons |
| 👑 SuperAdmin | Everything, plus deleted records, audit logs, security, role control |

<a id="s1-2"></a>

### ⏱️ 1.2 10-minute onboarding


```bash
git clone <repo-url> && cd <repo>
npm install
cp .env.example .env            # fill DATABASE_URL, AUTH_SECRET, ENCRYPTION_KEY
npm run db:generate
npx prisma migrate dev
npx tsx db/seed-rbac.ts         # roles, permissions, one account per role
npm run db:seed-products        # demo catalogue
npm run dev                     # http://localhost:3000
```

Never publish seeded account emails or passwords in the repository. Provide them through environment variables or generate them at seed time.

<a id="s1-3"></a>

### 📜 1.3 Scripts


| Script | Description |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build (prebuild migration + next build) |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run db:generate` | Prisma client generate |
| `npm run db:studio` | Prisma Studio |
| `npm run db:seed` / `db:seed-products` | Seed data |
| `npm run db:promote-super-admin` | Bootstrap SuperAdmin from `SUPER_ADMIN_EMAIL` |

<a id="s1-4"></a>

### 🗂️ 1.4 Project structure


```
app/            App Router: storefront, (auth), admin, seller, user, api
components/     Shared UI (header, footer, tables, dialogs, admin widgets)
lib/            Auth, RBAC, audit, activity, security, AI agent, actions, i18n
lib/actions/    Server actions (auth, users, products, orders, wishlist, security, admin-rbac)
db/             Prisma client, seeders, promote-super-admin
prisma/         schema.prisma + migrations
scripts/        migrate-production.mjs (prebuild)
types/          Shared types + next-auth augmentation
docs/           Documentation
proxy.ts        NextAuth middleware (route protection)
```

<a id="s1-5"></a>

### 📚 1.5 Documentation rules


1. Docs change in the same pull request as the code they describe.
2. Every non-obvious technical choice gets an ADR (see Decisions chapter).
3. Never put real credentials, real emails or real passwords in any doc.
4. Diagrams use Mermaid so they are diffable and render on GitHub.
5. Review each chapter at least quarterly.

<a id="s1-6"></a>

### 📖 1.6 Glossary


| Term | Meaning |
|---|---|
| RBAC | Role-based access control: roles map to named permissions |
| Soft delete | Row kept with `isDeleted`, `deletedAt`, `deletedBy`; hidden from normal queries |
| SellerOrder | The per-seller slice of a buyer's order |
| tokenVersion | Integer on `User`; incrementing it invalidates all existing sessions |
| Presence | Online/offline derived from `lastActiveAt` within 5 minutes |
| ISR | Incremental Static Regeneration |
| ADR | Architecture Decision Record |

<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch2"></a>

## 🏗️ 2. Architecture

> [!NOTE]
> Every mutation follows the same five steps: **authorise → validate → check ownership → write atomically + audit → revalidate cache**.


<a id="s2-1"></a>

### 🎯 2.1 Goals and constraints


| Goal | Implication |
|---|---|
| Multi-vendor marketplace | Orders split per seller; permissions are role- and ownership-based |
| Safe by default | Every mutation is authorised server-side, validated and audited |
| Serverless-friendly | No reliance on local disk or in-process state for correctness |
| Bilingual (EN/BN) with currency switch | Locale-aware rendering; prices stored in USD, displayed per locale |
| Recoverable | Soft delete + audit log so nothing important is lost silently |

Non-goals (current): real-time chat, native mobile apps, multi-currency settlement.

<a id="s2-2"></a>

### ⚙️ 2.2 Runtime stack


- **Framework:** Next.js 16 App Router + Turbopack. Server Components by default; `"use client"` only for interactive widgets.
- **Auth:** Auth.js v5, credentials provider, JWT session, with DB role/status re-check on every guarded request.
- **Data:** Prisma ORM on PostgreSQL (Neon).
- **Mutations:** Server Actions (`lib/actions/*`) and Route Handlers (`app/api/*`).
- **UI:** TailwindCSS v4, ShadCN, `sonner` toasts, React Hook Form + Zod.
- **Hosting:** Vercel (serverless functions + CDN).

<a id="s2-3"></a>

### 🌐 2.3 System context

<p align="center"><img src="./assets/architecture.svg" alt="Kinora system overview" width="100%"/></p>
<p align="center"><sub>Animated overview: requests flow left to right; payment webhooks flow back from the gateways.</sub></p>


```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','lineColor':'#6366f1','secondaryColor':'#ccfbf1','tertiaryColor':'#fef3c7','noteBkgColor':'#fef3c7','fontFamily':'Segoe UI, Helvetica, sans-serif'}}}%%
flowchart LR
  Buyer([Buyer]) --> Edge[Vercel Edge / CDN]
  Seller([Seller]) --> Edge
  Admin([Admin / SuperAdmin]) --> Edge
  Edge --> App[Next.js App Router]
  App --> DB[(Neon PostgreSQL)]
  App --> Store[(Image storage: S3 or DB)]
  App --> Pay[Stripe / PayPal / SSLCommerz]
  App --> Mail[Resend email]
  App -. optional .-> LLM[Ollama]
  Pay -- webhooks --> App
```

<a id="s2-4"></a>

### 🧱 2.4 Layered design


```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','lineColor':'#6366f1','secondaryColor':'#ccfbf1','tertiaryColor':'#fef3c7','noteBkgColor':'#fef3c7','fontFamily':'Segoe UI, Helvetica, sans-serif'}}}%%
flowchart TB
  UI[app/ pages and components] --> Actions[lib/actions server actions]
  UI --> API[app/api route handlers]
  Actions --> Guard[lib/auth-guard + lib/rbac]
  API --> Guard
  Guard --> Domain[lib/* domain services: audit, activity, security, ai]
  Domain --> Prisma[db/ Prisma client]
  Prisma --> PG[(PostgreSQL)]
```

Rules of the layers:

1. UI never talks to Prisma directly for mutations.
2. All authorisation happens in the guard layer, never only in the UI.
3. Domain services (audit, activity, security) are the only place that write `AuditLog`, `LoginHistory`, `SecurityBlock`.
4. Prisma access is centralised through the shared client in `db/`.

<a id="s2-5"></a>

### 🔄 2.5 Request lifecycle


```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','lineColor':'#6366f1','secondaryColor':'#ccfbf1','tertiaryColor':'#fef3c7','noteBkgColor':'#fef3c7','fontFamily':'Segoe UI, Helvetica, sans-serif'}}}%%
sequenceDiagram
  participant B as Browser
  participant P as proxy.ts
  participant S as Server Component / Action
  participant G as auth-guard
  participant D as Database
  B->>P: request
  P->>P: route protection, seed sessionCartId cookie
  P->>S: allowed request
  S->>G: requirePermission(...)
  G->>D: load user, check status, tokenVersion
  G-->>S: current user or redirect/403
  S->>S: Zod validation, business rules
  S->>D: mutation (transaction when multi-table)
  S->>D: writeAudit(...)
  S-->>B: result + revalidate cache tags
```

Key behaviours of `getCurrentUser()`:
- Rejects deleted, blocked, inactive users immediately.
- Compares JWT `tokenVersion` to the DB value (instant session invalidation after role/status change).
- Throttles `lastActiveAt` writes to at most once per minute.

<a id="s2-6"></a>

### 📦 2.6 Multi-vendor order lifecycle


```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','lineColor':'#6366f1','secondaryColor':'#ccfbf1','tertiaryColor':'#fef3c7','noteBkgColor':'#fef3c7','fontFamily':'Segoe UI, Helvetica, sans-serif'}}}%%
stateDiagram-v2
  [*] --> Pending: checkout submitted
  Pending --> Paid: payment confirmed (webhook)
  Pending --> Cancelled: timeout / user cancel
  Paid --> Processing: sellers accept
  Processing --> Shipped: per SellerOrder
  Shipped --> Delivered
  Delivered --> Completed: return window closes
  Delivered --> Refunded: refund approved
  Cancelled --> [*]
  Completed --> [*]
  Refunded --> [*]
```

- One buyer `Order` has N `SellerOrder` rows, each with its own status, shipment, commission and payout.
- Buyers see the whole order; sellers see only their `SellerOrder`.
- Payment confirmation must come from a **verified gateway webhook**, never from the client redirect alone.

<a id="s2-7"></a>

### 🧩 2.7 Cross-cutting concerns


| Concern | Where | Notes |
|---|---|---|
| Authorisation | `lib/auth-guard.ts`, `lib/rbac.ts` | Permission names, e.g. `product.update.any` |
| Audit | `lib/audit.ts` | Actor, role, old/new value, reason, IP, location |
| Activity | `lib/activity.ts` | Presence, login history, brute-force detection |
| Security | `lib/security/*` | IP block, rate limit, request metadata, alerts |
| i18n/currency | `lib/i18n`, locale cookie | USD base, BDT via `NEXT_PUBLIC_USD_TO_BDT_RATE` |
| Validation | Zod schemas next to each action | Reject unknown fields |
| Caching | Next cache + tags | See SEO and Performance chapter |

<a id="s2-8"></a>

### 🖼️ 2.8 Image storage resolution order


1. S3-compatible bucket if `AWS_*` variables are set.
2. Database `StoredImage` table served from `/api/storage/images/...`.
3. Local disk (development only).

Known limitation: database-served images bypass CDN-friendly object URLs and cost DB reads. Move to object storage + CDN for production traffic (see Roadmap chapter, item P1-4).

<a id="s2-9"></a>

### ⚠️ 2.9 Failure modes and mitigations


| Failure | Impact | Mitigation |
|---|---|---|
| DB unreachable during build | Migration step skipped (non-fatal) | Apply migrations before release; verify in post-deploy checklist |
| Payment webhook delayed | Order stays Pending | Idempotent webhook handler + reconciliation job |
| Gateway outage | Checkout failures | Multiple gateways + COD; hide failing gateway via `PAYMENT_METHODS` |
| In-memory rate limit on serverless | Limits not shared across instances | Use a shared store (Redis) |
| Email provider down | Alerts missed | In-app notification is always written first |

<a id="s2-10"></a>

### 📈 2.10 Scaling path


1. Pooled DB connections (Neon pooler URL) and query review for hot paths.
2. Cache catalogue reads (tags + ISR), add Redis for rate limits and sessions of hot data.
3. Move search to Postgres full-text/trigram, then Meilisearch/Algolia when the catalogue grows.
4. Queue background work (emails, payout calculation, image processing).
5. Split read-heavy storefront and admin concerns only if team size demands it. Do not split prematurely.


<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch3"></a>

## ✨ 3. Features


<a id="s3-1"></a>

### 🛍️ 3.1 Storefront

- Search, category/brand/price/rating filters, sorting, pagination.
- Product pages with galleries, reviews, stock status, seller info.
- Guest cart merges into the user cart on login; live totals.
- 3-step checkout (Shipping, Payment, Review) and order tracking.
- Private wishlist with soft-delete awareness.
- Bilingual AI shopping assistant panel (English / Bangla).

<a id="s3-2"></a>

### 💳 3.2 Payments

- PayPal, Stripe, SSLCommerz (bKash/Nagad, default), Cash on Delivery.
- Server-validated coupons (dates, minimum spend, caps, usage limits).

<a id="s3-3"></a>

### 🌍 3.3 Localization

- English / Bangla UI switch (locale cookie).
- Currency: Bangla shows BDT (৳), English shows USD ($), using `NEXT_PUBLIC_USD_TO_BDT_RATE`.

<a id="s3-4"></a>

### 🧑‍💼 3.4 Admin Dashboard

- Analytics: revenue, orders, customers, products, sales chart, recent sales.
- Products: create/edit/soft-delete with approval workflow.
- Orders, coupons, categories, seller applications.
- Users: activity summary (total/online/inactive/blocked/new this week), filters (status, presence, inactive 30/60/90 days), status change, login-history viewer.
- Create users with role assignment (Admin assigns User/Seller; SuperAdmin assigns any role).
- Deleted Items (SuperAdmin): users/products/wishlists with restore, status change, permanent delete.
- Security: blocked IPs, failed logins, alerts; block/unblock with reasons.

<a id="s3-5"></a>

### 🏪 3.5 Seller Dashboard

- Create and manage only own products; stock and price control.
- Process only own seller orders; view own sales.
- Onboarding via application and encrypted document uploads.

<a id="s3-6"></a>

### 🤖 3.6 AI Shopping Agent

Bilingual, deterministic agent in `lib/ai/custom-shopping-agent.ts` (optional Ollama). Intents include greeting/help/thanks, recommendations, comparisons (2-3 products), budget and price range, category/brand browse, category+price multi-filter, top-rated, rating threshold, newest, in/out of stock, product detail, similar items, surprise, deals, gift finder, category counts, shipping/returns, support contact, order status, sort-by-name, cheapest-per-brand, care/how-to, and a fallback.

<a id="s3-7"></a>

### 🔔 3.7 Notifications

- Success/error toasts on all actions (`sonner`).
- Security alerts create in-app notifications for SuperAdmins and email via Resend when configured.

<a id="s3-8"></a>

### 📊 3.8 Capability matrix


| Capability | User | Seller | Admin | SuperAdmin |
|---|---|---|---|---|
| Browse / cart / checkout / reviews | ✅ | ✅ | ✅ | ✅ |
| Own wishlist (view/add/remove) | ✅ | ✅ | ✅ | ✅ |
| Create product | ➖ | ✅ | ✅ | ✅ |
| Update own product | ➖ | ✅ | ➖ | ➖ |
| Update any product | ➖ | ➖ | ✅ | ✅ |
| Soft-delete product | ➖ | 🔸 Own | ✅ | ✅ |
| Restore / permanent delete | ➖ | ➖ | ➖ | ✅ |
| Reassign product ownership (with reason) | ➖ | ➖ | ➖ | ✅ |
| View product edit history | ➖ | 🔸 Own (latest) | 🔹 Latest | ✅ Full |
| Manage users (status, role, delete) | ➖ | ➖ | 👥 Users/sellers | 🌐 Everyone |
| Create user | ➖ | ➖ | 👥 Users/sellers | 🌐 Any role |
| Assign Admin/SuperAdmin role | ➖ | ➖ | ➖ | ✅ |
| View activity and login history | 🔸 Own | 🔸 Own | ✅ All | ✅ All |
| View Deleted Items / restore / permanent | ➖ | ➖ | ➖ | ✅ |
| Wishlist delete (any) | ➖ | ➖ | ➖ | ✅ |
| Security (block IP, alerts) | ➖ | ➖ | ✅ | ✅ |
| Audit logs | ➖ | ➖ | ➖ | ✅ |

<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch4"></a>

## 🛡️ 4. RBAC and Security

> [!IMPORTANT]
> Hiding a button is **not** security. Every permission is enforced on the server, in the guard layer.


<a id="s4-1"></a>

### 👥 4.1 Roles

`customer` (User), `seller`, `admin`, `super_admin`. Hierarchy rank: customer < seller < admin < super_admin.

<a id="s4-2"></a>

### 🔑 4.2 Permission enforcement

- Server-side through `lib/auth-guard.ts` (`requireRole`, `requirePermission`, `assertSuperAdmin`) and `lib/rbac.ts` (`roleHasPermission`, `canAssignRole`, `canManageUser`).
- Named permissions include: `product.create`, `product.update.own`, `product.update.any`, `product.delete`, `product.restore`, `product.permanent`, `product.ownership.change`, `product.history.view`, `user.status.change`, `user.role.change`, `user.role.admin`, `user.delete`, `user.restore`, `wishlist.delete.any`, `deleted.view`, `deleted.restore`, `deleted.permanent`, `audit.view`, `settings.manage`.

<a id="s4-3"></a>

### 🔁 4.3 Role-change rules

- Anyone can register as a User.
- A User applies for Seller; Admin or SuperAdmin approves.
- Admin or SuperAdmin can change User and Seller roles.
- Only SuperAdmin can create, promote, demote or remove Admins and SuperAdmins.
- A role can only assign roles below its own.
- Every role or status change writes `audit_logs` and invalidates sessions (`tokenVersion`).

<a id="s4-4"></a>

### 🟢 4.4 Account status and activity

- `status`: active, inactive, pending, blocked. Admin and SuperAdmin set it; Admin only for users and sellers.
- Presence: Online if `last_active_at` is within 5 minutes (updates throttled to at most once per minute).
- Fields: `last_login_at`, `last_active_at`, `last_login_ip`, `last_login_location`, full `login_history`.
- Blocked or inactive users cannot log in; existing sessions are invalidated through `tokenVersion` and a status re-check in `getCurrentUser()`.

<a id="s4-5"></a>

### 📝 4.5 Audit logging

`audit_logs` stores actor, actorRole, action (create/update/delete/restore/role_change/status_change/ownership_change/permanent_delete), targetType, targetId, oldValue, newValue, reason, IP, location, createdAt.

<a id="s4-6"></a>

### 🗑️ 4.6 Soft delete

- `is_deleted / deleted_at / deleted_by` on users, products and wishlist items.
- Default queries hide deleted rows; only SuperAdmin bypasses (Deleted Items page).
- Permanent delete is SuperAdmin-only with reason and confirmation.

<a id="s4-7"></a>

### 💖 4.7 Wishlist privacy

Only the owner can view or remove items; SuperAdmin can delete; Admin and Seller cannot view. IDOR-safe.

<a id="s4-8"></a>

### 🛡️ 4.8 Threat protection in place

- bcrypt password hashing; no password in any response.
- IP blocking (`SecurityBlock`) enforced at sign-in.
- Brute force: 5+ failed logins in 15 minutes triggers an audit entry, SuperAdmin notification and email.
- Rate limits: sign-in 10 per 15 minutes, AI 20 per minute.
- Zod input validation and IDOR checks on every mutation.

<a id="s4-9"></a>

### 📧 4.9 Email alerts

Set `RESEND_API_KEY` (and optionally `SUPER_ADMIN_ALERT_EMAIL`, `ALERT_FROM_EMAIL`). Without the key, alerts are recorded in-app only.

<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch5"></a>

## 🔒 5. Security Hardening

> [!WARNING]
> Seeded demo credentials must **never** appear in a public README. Remove them and rotate any password that was already published.


Complements RBAC and Security chapter, which documents the controls that exist today. This document covers the threat model, known gaps and the hardening checklist.

<a id="s5-1"></a>

### 💎 5.1 Assets and trust boundaries


| Asset | Why it matters |
|---|---|
| User credentials and sessions | Account takeover |
| Orders, addresses, phone numbers (PII) | Privacy, legal exposure |
| Payments and payout data | Financial loss |
| Seller documents (encrypted uploads) | Identity data |
| Audit log | Forensics and accountability |
| Admin/SuperAdmin accounts | Total platform control |

Boundaries: Browser -> Vercel/Next.js -> Neon DB / object storage / payment gateways / email provider. Webhooks come **inbound** from gateways and must be treated as untrusted until verified.

<a id="s5-2"></a>

### 🛡️ 5.2 Threat model (STRIDE summary)


| Threat | Example | Existing control | Gap / action |
|---|---|---|---|
| Spoofing | Credential stuffing, brute force | bcrypt, sign-in rate limit, IP block, alerts | Add 2FA for Admin/SuperAdmin; shared rate-limit store |
| Tampering | Seller edits another seller's product | Server-side ownership checks (IDOR) | Add automated IDOR tests per mutation |
| Repudiation | "I never deleted that" | `audit_logs` with IP and location | Make audit log append-only at DB level |
| Information disclosure | Wishlist or PII leak, verbose errors | Wishlist owner-only, no password in responses | Strip stack traces in production; add data-access tests |
| Denial of service | Login/AI endpoint flooding | Rate limits (sign-in, AI) | Move to Redis-backed limits; add WAF/bot protection |
| Elevation of privilege | Admin creating SuperAdmin | `canAssignRole`, `canManageUser`, `tokenVersion` | Test every role-change path; alert on role changes |

<a id="s5-3"></a>

### ☑️ 5.3 Hardening checklist


Priority: 🔴 **P0** do before public launch, 🟠 **P1** within first month, 🟢 **P2** ongoing.

#### Authentication and sessions
- [ ] 🔴 **P0** Remove seeded credentials and real emails from `README.md` and all public docs. Rotate any password that was published. Seed passwords must come from environment variables or be generated at seed time and force-changed on first login.
- [ ] 🔴 **P0** Enforce 2FA (TOTP) for Admin and SuperAdmin.
- [ ] 🔴 **P0** Email verification on registration and a secure password-reset flow (single-use, short-lived, hashed tokens).
- [ ] 🟠 **P1** Password policy (min length 10+, breached-password check via k-anonymity API), and account lockout/backoff.
- [ ] 🟠 **P1** Short JWT lifetime with sliding refresh; secure, httpOnly, sameSite cookies; log out all devices action.
- [ ] 🟢 **P2** Passkeys/WebAuthn; Google login for customers.

#### Authorisation
- [ ] 🔴 **P0** Every Server Action and Route Handler calls a guard before touching data. Add a lint rule or code review checklist item.
- [ ] 🔴 **P0** IDOR tests: for each resource, a second user/seller must receive 403/404.
- [ ] 🟠 **P1** Alert SuperAdmins on role changes, Admin creation and permanent deletes.

#### Input, output and uploads
- [ ] 🔴 **P0** Zod validation on all inputs, with `.strict()` objects.
- [ ] 🔴 **P0** Upload validation: allow-list MIME types by magic bytes, size limits, re-encode images, random filenames, no SVG from untrusted users.
- [ ] 🔴 **P0** Escape JSON-LD and any rich text. Sanitise seller-supplied descriptions (allow-list HTML or use Markdown).
- [ ] 🟠 **P1** Prisma is parameterised by default; ban `$queryRawUnsafe`.

#### Transport and headers
Add in `next.config` headers:

```ts
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Start CSP in Report-Only, then enforce:
  // { key: "Content-Security-Policy-Report-Only", value: "default-src 'self'; ..." },
];
```

- [ ] 🔴 **P0** Security headers above. 🟠 **P1** Enforced CSP with nonces (allow Stripe/PayPal/SSLCommerz origins explicitly).

#### Payments
- [ ] 🔴 **P0** Verify gateway webhook signatures (Stripe signature, PayPal verification, SSLCommerz validation API) before changing order state.
- [ ] 🔴 **P0** Idempotency: store processed event ids; the same webhook twice must not double-fulfil.
- [ ] 🔴 **P0** Compute prices, coupons and totals on the server from DB values; never trust client totals.
- [ ] 🟠 **P1** Reconciliation job comparing gateway records with `Payment` rows. Never store card data.

#### Abuse and availability
- [ ] 🔴 **P0** Replace any in-memory rate limiter with a shared store (Upstash Redis or similar). In-memory counters are per serverless instance and do not protect you.
- [ ] 🟠 **P1** Rate limit registration, password reset, coupon apply, review submit, search.
- [ ] 🟠 **P1** CAPTCHA/Turnstile on register, login after failures, and contact forms.
- [ ] 🟢 **P2** WAF/bot rules (Vercel Firewall or Cloudflare).

#### Data protection
- [ ] 🔴 **P0** Secrets only in Vercel environment variables; separate values for preview and production; rotate on exposure.
- [ ] 🔴 **P0** `ENCRYPTION_KEY` rotation procedure documented (key id stored with ciphertext).
- [ ] 🟠 **P1** Neon point-in-time recovery enabled and a restore drill performed.
- [ ] 🟠 **P1** Audit log retention policy; consider an append-only table (revoke UPDATE/DELETE for the app DB role) and periodic export.
- [ ] 🟠 **P1** Privacy policy, terms, cookie consent, data export/deletion process for users.
- [ ] 🟢 **P2** Least-privilege DB roles (app role cannot DROP/ALTER).

#### Supply chain and process
- [ ] 🔴 **P0** `npm audit` and Dependabot/Renovate; lockfile committed; pin Node version.
- [ ] 🟠 **P1** CI secret scanning (gitleaks/GitHub secret scanning) and CodeQL.
- [ ] 🟠 **P1** Branch protection: required reviews and passing checks before merge.
- [ ] 🟢 **P2** Annual external penetration test.

<a id="s5-4"></a>

### 📡 5.4 Logging and monitoring


- Error tracking: Sentry (server + client) with PII scrubbing.
- Security events to alert on: repeated failed logins, new IP block, role change, permanent delete, webhook signature failure, spike in 403s.
- Never log passwords, tokens, full card or document contents.

<a id="s5-5"></a>

### 🚨 5.5 Incident response (summary)


1. **Detect** (alert, user report). 2. **Contain** (block IP/account, bump `tokenVersion`, rotate secrets, disable gateway via `PAYMENT_METHODS`). 3. **Eradicate** (patch, deploy). 4. **Recover** (restore from Neon PITR if data was altered). 5. **Review** (written post-mortem within 5 working days). Full runbooks are in Operations chapter.


<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch6"></a>

## 🗄️ 6. Database


PostgreSQL (Neon) via Prisma. Schema: `prisma/schema.prisma`.

<a id="s6-1"></a>

### 🧬 6.1 Core models

- `User`: identity, `role`, `status`, activity fields, `tokenVersion`, soft-delete and audit fields.
- `Product`: catalogue, `sellerId`, price/stock/rating, `isApproved`/`isArchived`, soft-delete, `createdBy`/`updatedBy`.
- `Wishlist` / `WishlistItem`: private per user; items soft-deletable; unique `(wishlistId, productId)`.
- `Order` / `OrderItem` / `SellerOrder` / `OrderStatusHistory`: multi-vendor orders.
- `Payment` / `Refund` / `Shipment` / `Commission` / `SellerPayout`.
- `Review`, `Coupon` / `CouponUsage`, `Notification`.
- `AuditLog`, `LoginHistory`, `SecurityBlock`.
- RBAC: `Role`, `Permission`, `RolePermission`.
- Others: `SystemSetting`, `Account`, `Session`, `VerificationToken`, `Cart` / `CartItem`, `Store`, `Category`, `Brand`, `ProductVariant` / `ProductImage` / `Inventory`, `UserAddress`, `SellerApplication` / `SellerDocument`, `StoredImage`.

<a id="s6-2"></a>

### 🏷️ 6.2 Enums

`UserRole` (super_admin, admin, seller, customer), `AccountStatus` (active, inactive, pending, blocked), plus payment, refund, shipment, coupon, payout and seller statuses.

<a id="s6-3"></a>

### ⚡ 6.3 Indexes (selected)

`User(isDeleted)`, `User(deletedAt)`, `User(deletedBy)`, `User(status)`, `User(lastActiveAt)`, `Product(isDeleted / deletedAt / deletedBy)`, `WishlistItem(isDeleted)`, `LoginHistory(userId, loginAt)`, `AuditLog(targetType, targetId, createdAt)`, `SecurityBlock(isActive)`.

<a id="s6-4"></a>

### 🚚 6.4 Migrations

- Local: `npx prisma migrate dev`.
- Production (Vercel prebuild): `node scripts/migrate-production.mjs` runs `prisma migrate deploy`; non-fatal on transient DB connectivity errors, so migrations are expected to be already applied.
- Regenerate the client after schema changes: `npm run db:generate`.

<a id="s6-5"></a>

### 🌱 6.5 Seeding

- `npm run db:seed`, `npm run db:seed-products`.
- `npx tsx db/seed-rbac.ts` seeds permissions, role mappings and one account per role.

<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch7"></a>

## ⚙️ 7. Environment Variables


Copy `.env.example` to `.env`. Variables marked public are exposed to the browser.

<a id="s7-1"></a>

### 📌 7.1 General

| Variable | Public | Description |
|---|---|---|
| `NEXT_PUBLIC_APP_NAME` | Yes | App name (Kinora) |
| `NEXT_PUBLIC_APP_DESCRIPTION` | Yes | App description |
| `NEXT_PUBLIC_SERVER_URL` | Yes | Base URL |
| `NEXT_PUBLIC_TARGET_DATE` | Yes | Optional countdown/promo date |

<a id="s7-2"></a>

### 🔐 7.2 Auth and security

| Variable | Description |
|---|---|
| `AUTH_SECRET` | Token signing secret |
| `AUTH_TRUST_HOST` | `true` to trust host (required on Vercel) |
| `ENCRYPTION_KEY` | 32+ character secret for encrypting sensitive data |
| `SUPER_ADMIN_EMAIL` | Account to promote via `db:promote-super-admin` |
| `SUPER_ADMIN_ALERT_EMAIL` | Optional explicit security-alert recipient |
| `ALERT_FROM_EMAIL` | Optional alert sender (Resend) |

<a id="s7-3"></a>

### 🗄️ 7.3 Database

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL (Neon) connection string; use the pooled endpoint on serverless |

<a id="s7-4"></a>

### 💳 7.4 Payments

| Variable | Description |
|---|---|
| `PAYMENT_METHODS` | Comma list (PayPal, Stripe, SSLCOMMERZ, CashOnDelivery) |
| `DEFAULT_PAYMENT_METHOD` | Default gateway (SSLCOMMERZ) |
| `SSLCOMMERZ_STORE_ID` / `SSLCOMMERZ_STORE_PASSWORD` / `SSLCOMMERZ_SANDBOX` | SSLCommerz |
| `PAYPAL_API_URL` / `PAYPAL_CLIENT_ID` / `PAYPAL_APP_SECRET` | PayPal |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` / `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | Stripe |

<a id="s7-5"></a>

### 💱 7.5 Currency

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_USD_TO_BDT_RATE` | USD to BDT rate (default 123) |

<a id="s7-6"></a>

### 📦 7.6 Storage (images)

Images are stored in the database (`StoredImage`) by default and served from `/api/storage/images/...`. Optionally set the S3-compatible variables to use a bucket. Resolution order: S3 bucket, then database, then local disk (development only).

| Variable | Description |
|---|---|
| `AWS_ENDPOINT_URL_S3` | S3 endpoint (HTTPS) |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | Credentials |
| `AWS_REGION` | Region |
| `AWS_BUCKET_NAME` | Bucket (e.g. product-images) |
| `UPLOADTHING_TOKEN` | Optional legacy upload token |

<a id="s7-7"></a>

### 🤖 7.7 AI (optional local)

| Variable | Description |
|---|---|
| `OLLAMA_BASE_URL` | e.g. `http://127.0.0.1:11434` |
| `OLLAMA_MODEL` | e.g. `qwen2.5:3b` |

<a id="s7-8"></a>

### 📧 7.8 Email

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Resend API key (receipts and security alerts) |
| `SENDER_EMAIL` | Sender address |

<a id="s7-9"></a>

### 🔌 7.9 Integrations (Phase 4 adapters, all optional)

| Variable | Description |
|---|---|
| `BKASH_APP_KEY` / `BKASH_APP_SECRET` / `BKASH_BASE_URL` | bKash tokenized checkout |
| `NAGAD_MERCHANT_ID` / `NAGAD_PRIVATE_KEY` / `NAGAD_BASE_URL` | Nagad |
| `PATHOA_CLIENT_ID` / `PATHOA_CLIENT_SECRET` / `PATHOA_USERNAME` / `PATHOA_PASSWORD` / `PATHOA_STORE_ID` | Pathao courier |
| `STEADFAST_API_KEY` / `STEADFAST_SECRET_KEY` | Steadfast courier |
| `REDX_API_KEY` / `REDX_BASE_URL` | RedX courier |
| `SMS_PROVIDER_URL` / `SMS_PROVIDER_KEY` | BD SMS gateway (OTP, order updates) |
| `WHATSAPP_TOKEN` / `WHATSAPP_PHONE_ID` | WhatsApp Business messages |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Distributed rate limiting |
| `NEXT_PUBLIC_GA_ID` | GA4 (loaded only after consent) |
| `SEED_*_EMAIL` / `SEED_*_PASSWORD` | Seed account credentials |

<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch8"></a>

## 🚀 8. SEO and Performance Guide

> [!IMPORTANT]
> A cookie-only locale means search engines never see the Bangla pages. Moving to `/en` and `/bn` URLs is the single biggest SEO fix.


Status legend: 🟡 **TODO** not implemented, 🔵 **CHECK** verify in code, 🟢 **DONE** implemented. Everything below starts as TODO/CHECK until you confirm it in the repo.

<a id="s8-1"></a>

### 🎯 8.1 Targets (budgets)


| Metric | Target (mobile, 75th percentile) |
|---|---|
| LCP | <= 2.5 s |
| INP | <= 200 ms |
| CLS | <= 0.1 |
| TTFB | <= 600 ms |
| JS shipped on a product page | <= 200 KB gzip |
| Lighthouse (mobile) | Performance >= 85, SEO >= 95, Accessibility >= 90 |

Track with Vercel Speed Insights or `web-vitals` and PageSpeed Insights. Add budgets to CI (Lighthouse CI).

<a id="s8-2"></a>

### 🔎 8.2 SEO


#### 2.1 Biggest issue: locale via cookie 🟡 TODO

The UI language is chosen by a cookie. Search engines do not send cookies, so Google only ever sees one language and the Bangla pages cannot rank.

Fix: put the locale in the URL.

```
/en/products/blue-shirt
/bn/products/blue-shirt
```

- Use a `[locale]` route segment (or Next.js i18n routing patterns for the App Router).
- Redirect `/` to the preferred locale in `proxy.ts` (Accept-Language, then cookie, then default).
- Add `alternates.languages` (hreflang) in metadata, plus `x-default`.
- Keep the currency tied to locale as today.

#### 2.2 Metadata per page 🔵 CHECK

```ts
// app/[locale]/products/[slug]/page.tsx
import type { Metadata } from "next";

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string; slug: string }> }
): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await getProductBySlug(slug); // cached, excludes deleted/unapproved
  if (!product) return { title: "Not found", robots: { index: false } };

  const url = `${process.env.NEXT_PUBLIC_SERVER_URL}/${locale}/products/${slug}`;
  return {
    title: `${product.name} | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    description: product.description.slice(0, 155),
    alternates: {
      canonical: url,
      languages: {
        en: `/en/products/${slug}`,
        bn: `/bn/products/${slug}`,
        "x-default": `/en/products/${slug}`,
      },
    },
    openGraph: { title: product.name, description: product.description.slice(0, 155), url, images: [product.images[0]], type: "website" },
    twitter: { card: "summary_large_image" },
  };
}
```

Set `metadataBase` once in the root layout. Every indexable page needs a unique title (<= 60 chars), unique description (<= 155 chars) and a canonical URL.

#### 2.3 Structured data (JSON-LD) 🟡 TODO

Product pages: `Product` + `Offer` + `AggregateRating` + `Review`. Category pages: `BreadcrumbList`. Home: `Organization` + `WebSite` with `SearchAction`.

```tsx
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  image: product.images,
  description: product.description,
  sku: product.sku,
  brand: { "@type": "Brand", name: product.brand },
  aggregateRating: product.numReviews > 0 && {
    "@type": "AggregateRating",
    ratingValue: product.rating,
    reviewCount: product.numReviews,
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "USD",
    price: product.price,
    availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    url,
  },
};
// <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
```

Escape `<` as shown to prevent script injection from seller-supplied text. Never emit ratings that do not exist (Google penalises fake markup).

#### 2.4 Sitemap and robots 🟡 TODO

```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SERVER_URL!;
  const products = await getIndexableProducts(); // approved, not deleted, not archived
  return products.map(p => ({
    url: `${base}/en/products/${p.slug}`,
    lastModified: p.updatedAt,
    alternates: { languages: { bn: `${base}/bn/products/${p.slug}` } },
  }));
}
```

```ts
// app/robots.ts
export default function robots() {
  const base = process.env.NEXT_PUBLIC_SERVER_URL!;
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/seller", "/user", "/api", "/cart", "/checkout", "/order"] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
```

For more than 50,000 URLs, split sitemaps with `generateSitemaps`.

#### 2.5 URL and content rules

- Slug URLs (`/products/blue-shirt`), not ids. Keep slugs stable; on rename, 301 from the old slug.
- Soft-deleted or unapproved products return **404 (or 410)** and are excluded from the sitemap.
- Faceted/filter and sort URLs (`?sort=`, `?price=`) get `noindex` or a canonical to the base category page to avoid duplicate content.
- Paginate with crawlable links, not only buttons.
- One `<h1>` per page, descriptive `alt` text on product images, semantic landmarks.
- Add static trust pages: About, Contact, Shipping, Returns, Privacy, Terms. They help conversion and search quality.
- Seller storefront pages (`/store/[slug]`) become additional ranking surface.

#### 2.6 Social and discovery

- Dynamic Open Graph images (`opengraph-image.tsx`) per product.
- Google Search Console + Bing Webmaster verification; submit the sitemap.
- Google Merchant Center product feed for free listings and Shopping ads.
- Meta Pixel + Conversions API (Facebook/Instagram commerce is dominant in Bangladesh) and GA4 e-commerce events. Gate all tracking on cookie consent.

<a id="s8-3"></a>

### ⚡ 8.3 Performance


#### 3.1 Rendering and caching strategy

| Page | Strategy |
|---|---|
| Home, category, product detail | Cached/ISR, revalidate on product change via cache tags |
| Search results | Dynamic, but cache the DB query for popular terms |
| Cart, checkout, account, admin, seller | Dynamic, `no-store`, never cached publicly |

- Tag product reads (`product:{id}`, `products:list`) and revalidate from the server actions that change products. In Next.js 16 check the current `revalidateTag` / `updateTag` signatures and, if you enable Cache Components, the `"use cache"` directive; follow the official docs for your exact version.
- Stream slow sections with `<Suspense>` (reviews, recommendations) so the main content paints first.
- Keep Server Components as the default; push `"use client"` as far down the tree as possible.

#### 3.2 Images (usually the biggest win)

- Use `next/image` everywhere with explicit `width`/`height` or `fill` + `sizes`; mark only the LCP image `priority`.
- Serve from object storage + CDN (Cloudflare R2, S3 + CloudFront, Vercel Blob or Cloudinary) instead of the DB-backed `/api/storage/images` route.
- Generate AVIF/WebP and several widths at upload time; set long `Cache-Control` with immutable hashed filenames.
- Enforce upload limits (size, type, dimensions) server-side.

#### 3.3 Database

- Use the **Neon pooled connection string** for serverless; keep Prisma client as a singleton.
- Region: deploy Vercel functions in the region closest to the Neon project (for Bangladesh traffic, Singapore `sin1` is typically the nearest).
- Select only needed columns; avoid N+1 (`include` deliberately, or batch queries).
- Always paginate list queries; add composite indexes for real filters, e.g. `Product(isApproved, isDeleted, categoryId, createdAt)`.
- Inspect slow queries with `EXPLAIN ANALYZE`; enable Prisma query logging in staging.
- Search: start with Postgres `pg_trgm` + `tsvector`; move to Meilisearch/Algolia when needed.

#### 3.4 Frontend payload

- Run `@next/bundle-analyzer`; lazy-load admin charts, the AI chat panel and payment SDKs (`next/dynamic`).
- Load Stripe/PayPal scripts only on the payment step.
- Use `next/font` (self-hosted, `display: swap`) and subset Bangla glyphs.
- Avoid layout shift: reserve space for images, banners and the AI widget.
- Third-party scripts via `next/script` with `afterInteractive` or `lazyOnload`.

#### 3.5 Network and edge

- Enable compression and HTTP caching headers for static assets (default on Vercel).
- Add `preconnect` only to origins you truly use on first paint.
- Optional: PWA manifest + service worker for repeat visits and offline cart.

<a id="s8-4"></a>

### ✅ 8.4 Verification checklist


- [ ] `/en` and `/bn` render server-side HTML with correct `<html lang>`
- [ ] View-source of a product page shows title, description, canonical, hreflang, JSON-LD
- [ ] Rich Results Test passes for a product URL
- [ ] `/sitemap.xml` lists only live, approved products
- [ ] `/robots.txt` blocks admin, seller, user, api, cart, checkout
- [ ] Deleted product URL returns 404/410
- [ ] Lighthouse mobile meets the budgets above
- [ ] Core Web Vitals reported in field data (Speed Insights) for 28 days


<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch9"></a>

## ☁️ 9. Deployment

> [!NOTE]
> `AUTH_TRUST_HOST=true` is required behind Vercel's proxy. Apply database migrations **before** promoting a release.


<a id="s9-1"></a>

### ▲ 9.1 Vercel (current)


#### One-time setup
1. Add environment variables in Vercel, Project, Settings, Environment Variables. Minimum: `DATABASE_URL`, `AUTH_SECRET`, `AUTH_TRUST_HOST=true`, `ENCRYPTION_KEY`.
2. For security email alerts add `RESEND_API_KEY` (and optionally `SUPER_ADMIN_ALERT_EMAIL`, `ALERT_FROM_EMAIL`).

#### Deploy
```bash
vercel --prod
```
- `prebuild` runs `prisma migrate deploy` before `next build`.
- The migration step is non-fatal on transient DB connectivity errors. Apply schema changes to the database before or with the release.

#### Notes
- `AUTH_TRUST_HOST=true` is required behind Vercel's proxy.
- Image uploads resolve in this order: S3 bucket if `AWS_*` is set, otherwise database storage (`StoredImage`), and finally local disk (development only; does not persist on Vercel).
- The AI agent uses the built-in deterministic engine in production; set `OLLAMA_*` only if a local model is reachable.

<a id="s9-2"></a>

### 💻 9.2 Local production build

```bash
npm run build
npm run start
```

<a id="s9-3"></a>

### ✅ 9.3 Post-deploy checklist

- Sign in as SuperAdmin and verify Deleted Items and Security pages.
- Confirm currency switches to BDT in Bangla.
- Verify a blocked or inactive user cannot sign in and active sessions are invalidated.

<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch10"></a>

## 🛠️ 10. Operations Runbook

> [!CAUTION]
> Do not roll back database migrations casually. Use expand/contract changes and Neon point-in-time restore to a **new branch**.


<a id="s10-1"></a>

### 🧭 10.1 Service overview


| Component | Provider | Owner action when down |
|---|---|---|
| App (SSR, actions, API) | Vercel | Check deployment status, roll back to last good deployment |
| Database | Neon PostgreSQL | Check Neon status, connection limits, compute suspended/cold start |
| Payments | Stripe / PayPal / SSLCommerz | Disable the failing gateway via `PAYMENT_METHODS`, keep COD |
| Email | Resend | Check API key/domain; in-app alerts still work |
| Images | S3-compatible bucket or DB | Check bucket credentials; fallback is DB storage |

<a id="s10-2"></a>

### 📊 10.2 Monitoring and alerting


Set up (none of these are optional for production):

| Signal | Tool | Alert when |
|---|---|---|
| Uptime | UptimeRobot / Better Stack on `/` and a `/api/health` route | Down > 1 min |
| Errors | Sentry | New issue spike, error rate > 1% |
| Performance | Vercel Speed Insights | LCP p75 > 2.5 s |
| Database | Neon dashboard | Connections > 80% of limit, slow queries |
| Security | App alerts (existing) + Sentry | Brute force, role change, webhook signature failure |
| Business | Dashboard/analytics | Orders per hour drop to 0 during business hours |

Add a `/api/health` route that checks DB connectivity (`SELECT 1`) and returns 200/503 without exposing internals.

<a id="s10-3"></a>

### 🚢 10.3 Release process


1. PR merged to `main` after CI passes.
2. Preview deployment verified (smoke test: login, add to cart, checkout COD).
3. If the release has a migration: apply it to production **before** promoting (`npx prisma migrate deploy` against production), because the build step tolerates migration connectivity errors.
4. `vercel --prod` (or promote the preview).
5. Post-deploy checklist (below).
6. Tag the release `vX.Y.Z` and note changes.

#### Post-deploy checklist
- [ ] Home, a product page and search load
- [ ] Sign in as each role; SuperAdmin sees Deleted Items and Security
- [ ] Blocked user cannot sign in; session invalidated
- [ ] Bangla locale shows BDT, English shows USD
- [ ] Test order via COD succeeds; payment gateway sandbox/live path verified
- [ ] No new errors in Sentry for 15 minutes

#### Rollback
- Application: Vercel -> Deployments -> promote previous deployment (seconds).
- Database: do not roll back migrations casually. Use expand/contract so the previous app version still works with the new schema. If data is damaged, use Neon point-in-time restore to a **new branch**, verify, then switch.

<a id="s10-4"></a>

### 💾 10.4 Backups and recovery


| Item | Policy |
|---|---|
| Neon PITR | Enable and set retention to the longest allowed on your plan |
| Logical export | Weekly `pg_dump` to separate storage (different provider/account) |
| Object storage | Versioning on; lifecycle rule for old versions |
| Restore drill | Quarterly: restore to a branch, run smoke tests, record time taken |
| RPO / RTO targets | RPO <= 15 min, RTO <= 2 hours |

<a id="s10-5"></a>

### 📕 10.5 Runbooks


#### 5.1 Site returns 500 everywhere
1. Check Vercel deployment logs and Sentry for the first error.
2. If it started after a deploy: roll back.
3. If DB errors: check Neon status/connections; confirm `DATABASE_URL` uses the pooled endpoint.
4. Verify required env vars exist (`AUTH_SECRET`, `AUTH_TRUST_HOST=true`, `ENCRYPTION_KEY`).

#### 5.2 Users cannot sign in
1. Check for an active IP block hitting a shared IP (Security page).
2. Check rate-limit rejections and brute-force alerts.
3. Confirm `AUTH_TRUST_HOST=true` and `AUTH_SECRET` unchanged (changing it logs everyone out).

#### 5.3 Brute-force / suspicious login alert
1. Open Security page: review failed logins and source IPs.
2. Block abusive IPs with a reason.
3. If a real account may be compromised: set status inactive (bumps `tokenVersion`, kills sessions), force password reset, review audit log for that actor.
4. Record the incident.

#### 5.4 Payment marked paid but order pending (or the reverse)
1. Find the gateway transaction id in `Payment`.
2. Check webhook delivery logs in the gateway dashboard and our handler logs.
3. Replay the webhook (handler must be idempotent). If unverifiable, reconcile manually with an audit entry and reason.
4. Never mark an order paid from the client redirect alone.

#### 5.5 Suspected leaked secret
1. Rotate the secret in the provider, update Vercel env vars, redeploy.
2. Rotating `AUTH_SECRET` signs out all users (acceptable in an incident).
3. Rotating `ENCRYPTION_KEY` requires re-encrypting stored documents: follow the key-id procedure before switching.
4. Review audit log and provider logs for misuse during the exposure window.

#### 5.6 Accidental deletion
1. SuperAdmin -> Deleted Items -> find record -> Restore (user, product or wishlist item).
2. Check the audit log for who deleted it and why.
3. If it was permanently deleted: restore from a Neon PITR branch and re-insert the rows.

#### 5.7 Slow site
1. Check Speed Insights and Vercel function durations.
2. Look for slow queries in Neon; add/adjust indexes.
3. Confirm catalogue pages are cached, not dynamic per request.
4. Check large images or a new third-party script.

<a id="s10-6"></a>

### 🧹 10.6 Routine maintenance


| Frequency | Task |
|---|---|
| Daily | Review security alerts and error digest |
| Weekly | Dependency updates (Renovate/Dependabot PRs), review slow queries |
| Monthly | Review admin accounts and roles, prune stale sessions/login history per retention, check backups |
| Quarterly | Restore drill, access review, rotate non-critical secrets, review docs |
| Yearly | Penetration test, legal/privacy policy review |

<a id="s10-7"></a>

### ⏳ 10.7 Data retention (proposed, confirm with legal)


| Data | Retention |
|---|---|
| Orders and payments | Per accounting/legal requirement (commonly multiple years) |
| Audit logs | At least 1 year online, archive afterwards |
| Login history | 90-180 days, aggregate afterwards |
| Soft-deleted users/products | Until SuperAdmin permanently deletes; review every 6 months |
| Seller documents | Delete after verification period unless legally required |

<a id="s10-8"></a>

### ☎️ 10.8 Contacts and ownership (fill in)


| Role | Name | Contact |
|---|---|---|
| Incident commander | | |
| Engineering on-call | | |
| Payments contact (gateway support) | | |
| Hosting/DB vendor support | | |


<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch11"></a>

## 👩‍💻 11. Development Guide


<a id="s11-1"></a>

### 🧪 11.1 Environment


- Node.js 20+ (pin in `.nvmrc` and `engines`), npm.
- PostgreSQL: Neon dev branch recommended (one branch per developer).
- Copy `.env.example` to `.env`. Never commit `.env`.

<a id="s11-2"></a>

### 🗂️ 11.2 Repository conventions


```
app/            routes (App Router): storefront, (auth), admin, seller, user, api
components/     shared UI
lib/            domain logic: auth-guard, rbac, audit, activity, security, ai, i18n
lib/actions/    server actions, one file per domain
db/             Prisma client, seeders
prisma/         schema + migrations
scripts/        build/ops scripts
docs/           this documentation
```

#### Naming
- Files: `kebab-case.ts`; React components: `PascalCase` exports.
- Server actions: verb + noun (`updateProduct`, `blockUser`).
- Permissions: `resource.action[.scope]` (e.g. `product.update.own`).
- DB: Prisma models `PascalCase`, fields `camelCase`, enums `snake_case` values already in use.

#### Server Action template (follow this shape)

```ts
"use server";
import { z } from "zod";
import { requirePermission } from "@/lib/auth-guard";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/db/prisma";
import { revalidateTag } from "next/cache";

const schema = z.object({ id: z.string().uuid(), name: z.string().min(2).max(120) }).strict();

export async function updateProductName(input: unknown) {
  const user = await requirePermission("product.update.own"); // 1. authorise
  const data = schema.parse(input);                           // 2. validate

  const before = await prisma.product.findFirst({ where: { id: data.id, isDeleted: false } });
  if (!before) return { success: false, message: "Not found" };
  if (user.role === "seller" && before.sellerId !== user.id)   // 3. ownership (IDOR)
    return { success: false, message: "Forbidden" };

  const after = await prisma.$transaction(async (tx) => {      // 4. mutate atomically
    const updated = await tx.product.update({
      where: { id: data.id },
      data: { name: data.name, updatedBy: user.id },
    });
    await writeAudit({ actor: user, action: "update", targetType: "product",
      targetId: data.id, oldValue: { name: before.name }, newValue: { name: updated.name } });
    return updated;
  });

  revalidateTag(`product:${data.id}`, "max");                  // 5. refresh caches (check signature for your Next.js version)
  return { success: true, data: after };
}
```

The five steps (authorise, validate, ownership check, atomic mutation + audit, revalidate) are mandatory for every mutation.

<a id="s11-3"></a>

### 🌿 11.3 Branching and commits


- `main` is always deployable. Work on `feat/...`, `fix/...`, `chore/...` branches.
- Pull requests only; at least one review; CI green before merge.
- Conventional Commits: `feat(wishlist): allow owner to remove item`.
- Squash merge; PR title becomes the commit message.

<a id="s11-4"></a>

### 🔀 11.4 Pull request checklist


- [ ] Guard called before any data access; ownership checked
- [ ] Input validated with Zod (`.strict()`)
- [ ] Audit entry written for important actions
- [ ] Soft-delete filter respected (`isDeleted: false`) in new queries
- [ ] Migration included and reversible/safe on a populated DB
- [ ] Tests added/updated (see below)
- [ ] No secrets, real emails or real passwords in code, docs or fixtures
- [ ] Docs updated (and ADR added if a design choice was made)
- [ ] Accessibility: labels, keyboard, contrast; EN and BN strings added

<a id="s11-5"></a>

### 🧪 11.5 Testing strategy


| Layer | Tool | What to cover |
|---|---|---|
| Unit | Vitest | `lib/rbac.ts` (`canAssignRole`, `roleHasPermission`), price/coupon math, currency conversion, AI intent parsing |
| Integration | Vitest + test DB (Neon branch or Docker Postgres) | Server actions: permissions, ownership, soft-delete visibility, audit rows, `tokenVersion` invalidation |
| End-to-end | Playwright | Register -> add to cart -> checkout (COD) ; seller creates product; admin blocks user and session dies; SuperAdmin restores deleted item |
| Security | Vitest + Playwright | IDOR matrix, 403 on Deleted Items for non-SuperAdmin, rate-limit behaviour |
| Performance | Lighthouse CI | Budgets from SEO and Performance chapter |

#### Must-have permission test matrix

For each action below assert the result for User / Seller (own) / Seller (other) / Admin / SuperAdmin:

- Update product, delete product, restore product, reassign ownership
- Change user status, change role, create Admin, delete user
- View wishlist (own/other), delete wishlist (any)
- Open Deleted Items page and API
- View login history, audit logs

#### Test data
- Use factories, not shared mutable fixtures. Each test creates and cleans its own rows.
- Seed accounts for tests use generated passwords from env, never the documented demo ones.

<a id="s11-6"></a>

### 🤖 11.6 CI pipeline (GitHub Actions outline)


```yaml
name: ci
on: [pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npx prisma generate
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: npm test
      - run: npm audit --omit=dev --audit-level=high
      - run: npm run build
```

Add Playwright and Lighthouse CI as separate jobs once a preview URL is available.

<a id="s11-7"></a>

### 🗄️ 11.7 Database changes


1. Edit `prisma/schema.prisma`.
2. `npx prisma migrate dev --name <change>`; review the generated SQL.
3. Prefer expand/contract for risky changes: add nullable column -> backfill -> switch code -> enforce constraint in a later release.
4. Add indexes for new filters; check with `EXPLAIN`.
5. Update Database chapter.

<a id="s11-8"></a>

### 🌍 11.8 Internationalisation


- All user-facing strings go through the i18n layer; no hard-coded English in components.
- Add both `en` and `bn` keys in the same PR.
- Money: store USD, format per locale; never convert and store the converted value.

<a id="s11-9"></a>

### 🏁 11.9 Definition of done


Code reviewed, tests green, docs updated, deployed to preview and smoke-tested, audit/permissions verified, no new high-severity audit findings.


<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch12"></a>

## 🧭 12. Architecture Decision Records (ADR)

> [!NOTE]
> Never edit an accepted ADR. Supersede it with a new record so the history stays honest.


Format: Context, Decision, Consequences, Status. Add a new record for every significant design choice. Do not edit accepted records; supersede them with a new one.

Statuses: Proposed, Accepted, Superseded.

---

<a id="s12-1"></a>

### 📌 12.1 ADR-001: Next.js App Router with Server Components and Server Actions

- **Status:** ✅ Accepted
- **Context:** Need SEO-capable rendering, less client JS and simple mutations without a separate API service.
- **Decision:** Use App Router; Server Components by default; Server Actions for mutations; Route Handlers for webhooks, uploads and external callers.
- **Consequences:** Smaller client bundles and colocated logic. Every action is a public endpoint, so each must authorise and validate itself (see Development chapter template).

<a id="s12-2"></a>

### 📌 12.2 ADR-002: Prisma on PostgreSQL (Neon)

- **Status:** ✅ Accepted
- **Context:** Relational data with strong integrity needs (orders, payouts, roles).
- **Decision:** PostgreSQL via Prisma; Neon for serverless branching and scale-to-zero.
- **Consequences:** Type-safe queries and easy branching for dev/test. Must use the pooled connection string on serverless and watch cold starts.

<a id="s12-3"></a>

### 🔐 12.3 ADR-003: Auth.js v5 with JWT sessions plus database re-check

- **Status:** ✅ Accepted
- **Context:** Stateless sessions are fast, but blocked users and role changes must take effect immediately.
- **Decision:** JWT sessions carry `tokenVersion`; `getCurrentUser()` re-reads status, deletion and `tokenVersion` from the DB on guarded requests.
- **Consequences:** Instant invalidation at the cost of one DB read per guarded request (mitigate with indexed lookups and caching only where safe).

<a id="s12-4"></a>

### 📌 12.4 ADR-004: Four-role RBAC with permission names, enforced server-side

- **Status:** ✅ Accepted
- **Context:** Roles User/Seller/Admin/SuperAdmin with different scopes and ownership rules.
- **Decision:** Named permissions mapped to roles (`lib/rbac.ts`), plus ownership checks for sellers. A role may only assign roles below its own.
- **Consequences:** Clear audit trail and testable matrix. UI hiding is never relied upon.

<a id="s12-5"></a>

### 🗑️ 12.5 ADR-005: Soft delete with SuperAdmin-only visibility

- **Status:** ✅ Accepted
- **Context:** Admin deletions must disappear from the site but remain recoverable and accountable.
- **Decision:** `isDeleted/deletedAt/deletedBy` on users, products, wishlist items; default queries filter deleted rows; only SuperAdmin pages bypass the filter.
- **Consequences:** Every new query must include the filter (PR checklist). Unique constraints must account for deleted rows. Consider a Prisma extension to apply the filter globally.

<a id="s12-6"></a>

### 📌 12.6 ADR-006: Append-style audit log for important actions

- **Status:** ✅ Accepted
- **Context:** Need accountability for role, status, ownership and delete operations.
- **Decision:** `audit_logs` records actor, role, action, target, old/new value, reason, IP, approximate location.
- **Consequences:** Strong forensics. Follow-up: make the table append-only at DB permission level and define retention.

<a id="s12-7"></a>

### 📌 12.7 ADR-007: Multi-vendor orders split into SellerOrder

- **Status:** ✅ Accepted
- **Context:** Each seller fulfils, is paid and is commissioned independently.
- **Decision:** One `Order` -> many `SellerOrder` with own status, shipment, commission, payout.
- **Consequences:** Accurate per-seller accounting and permissions. Order status shown to buyers must be derived from its parts.

<a id="s12-8"></a>

### 📌 12.8 ADR-008: Multiple payment gateways, SSLCommerz default

- **Status:** ✅ Accepted
- **Context:** Target market uses bKash/Nagad and COD; international cards via Stripe/PayPal.
- **Decision:** Gateway list is configuration (`PAYMENT_METHODS`); server computes totals; order state changes only from verified server-side confirmation.
- **Consequences:** Flexible and degradable (disable a gateway without deploy of code). Webhook verification and idempotency are mandatory.

<a id="s12-9"></a>

### 💱 12.9 ADR-009: Currency stored in USD, displayed per locale

- **Status:** ✅ Accepted
- **Context:** Bangla UI should show BDT, English should show USD.
- **Decision:** Store prices in USD; convert for display with `NEXT_PUBLIC_USD_TO_BDT_RATE`.
- **Consequences:** Simple data model. Display rate is static; if BDT becomes the charged currency, store the charge currency and rate on each order.

<a id="s12-10"></a>

### 📌 12.10 ADR-010: Image storage fallback chain

- **Status:** ✅ Accepted (with planned change)
- **Context:** Serverless has no persistent disk; zero-config setup was desired.
- **Decision:** S3 bucket if configured, else database `StoredImage`, else local disk (dev).
- **Consequences:** Works everywhere. Database images are slow and uncached by CDN at scale. See ADR-012.

<a id="s12-11"></a>

### 🤖 12.11 ADR-011: Deterministic bilingual AI shopping agent with optional local LLM

- **Status:** ✅ Accepted
- **Context:** Predictable, cheap, safe answers over catalogue data; no external LLM dependency in production.
- **Decision:** Intent-based engine in `lib/ai/custom-shopping-agent.ts`; Ollama only when reachable; rate limit 20/min.
- **Consequences:** Predictable behaviour and no per-token cost, but limited to supported intents.

<a id="s12-12"></a>

### 📌 12.12 ADR-012: Move production images to object storage + CDN

- **Status:** 💡 Proposed
- **Context:** DB-served images raise DB load and hurt LCP.
- **Decision:** Use S3-compatible storage (R2/S3/Vercel Blob/Cloudinary) with immutable hashed URLs and `next/image`; keep DB fallback for dev only.
- **Consequences:** Faster pages, lower DB cost, needs migration script for existing images.

<a id="s12-13"></a>

### 📌 12.13 ADR-013: Locale in URL path instead of cookie

- **Status:** 💡 Proposed
- **Context:** Cookie-based locale is invisible to crawlers, so Bangla pages cannot be indexed; hreflang requires distinct URLs.
- **Decision:** `/en/...` and `/bn/...` route segments, redirect from `/` by Accept-Language/cookie, hreflang alternates.
- **Consequences:** Real Bangla SEO. Requires route restructuring and redirects from existing URLs (301).

<a id="s12-14"></a>

### 📌 12.14 ADR-014: Shared-store rate limiting

- **Status:** 💡 Proposed
- **Context:** Per-instance memory counters are ineffective on serverless.
- **Decision:** Use Redis (e.g. Upstash) with sliding-window limits for sign-in, register, reset, AI, search, coupon.
- **Consequences:** Real protection; adds a small external dependency.

---

<a id="s12-15"></a>

### 🧾 12.15 Template


```md
## ADR-0XX: Title
- **Status:** Proposed | Accepted | Superseded by ADR-0YY
- **Context:** What forces and constraints exist?
- **Decision:** What are we doing?
- **Consequences:** Benefits, costs, follow-ups.
```


<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<a id="ch13"></a>

## 🗺️ 13. Roadmap: Market Readiness

> [!TIP]
> Finish every 🔴 **P0** item before the public launch. They are launch blockers, not nice-to-haves.


Prioritised list of what to add so Kinora is SEO friendly, fast, secure and competitive as an online marketplace. Items reference the detailed guides in this folder.

**Priority:** P0 = launch blocker, P1 = first 1-2 months, P2 = growth phase. **Effort:** S (<= 2 days), M (<= 1 week), L (> 1 week).

<a id="s13-1"></a>

### 🔴 13.1 🔴 P0: Before public launch


| # | Item | Why | Effort | Detail |
|---|---|---|---|---|
| 🔴 P0-1 | Remove public seeded credentials, rotate passwords | Public repo exposes working accounts | S | Security Hardening chapter |
| 🔴 P0-2 | 2FA for Admin/SuperAdmin | Highest-impact accounts | M | Security Hardening chapter |
| 🔴 P0-3 | Email verification + password reset | Basic account security, deliverability | M | Security Hardening chapter |
| 🔴 P0-4 | Verified, idempotent payment webhooks | Prevents fake "paid" orders and double fulfilment | M | Security Hardening chapter |
| 🔴 P0-5 | Security headers + upload validation | Cheap, large risk reduction | S | Security Hardening chapter |
| 🔴 P0-6 | Shared rate limiting (Redis) | In-memory limits do not work across serverless instances | S | Security Hardening chapter |
| 🔴 P0-7 | Locale in URL (`/en`, `/bn`) + hreflang | Bangla content cannot rank with cookie-only locale | M | SEO and Performance chapter |
| 🔴 P0-8 | Per-page metadata, canonical, sitemap, robots | Indexing foundation | M | SEO and Performance chapter |
| 🔴 P0-9 | Legal pages: Privacy, Terms, Returns, Shipping, Contact | Trust, payment-gateway onboarding, ad platforms | S | n/a |
| 🔴 P0-10 | Error tracking + uptime monitoring | You must know before customers tell you | S | Operations chapter |

<a id="s13-2"></a>

### 🟠 13.2 🟠 P1: First 1-2 months


| # | Item | Why | Effort |
|---|---|---|---|
| 🟠 P1-1 | Product JSON-LD, Open Graph images, Merchant Center feed | Rich results and free Shopping listings | M |
| 🟠 P1-2 | Cache strategy: ISR/tags for catalogue, Suspense streaming | Faster TTFB/LCP, lower DB cost | M |
| 🟠 P1-3 | Pooled DB connections, indexes for real filters, region alignment | Predictable latency | S |
| 🟠 P1-4 | Object storage + CDN for images, AVIF/WebP variants | Largest page-weight win; removes DB image reads | M |
| 🟠 P1-5 | Full-text search (pg_trgm/tsvector), typo tolerance, suggestions | Search drives conversion | M |
| 🟠 P1-6 | Courier integration (Pathao, Steadfast, RedX or similar) with tracking | Expected by Bangladesh buyers | L |
| 🟠 P1-7 | Transactional email + SMS (order confirmation, shipped, OTP) | Reduces support load and COD fraud | M |
| 🟠 P1-8 | Returns and refunds workflow in UI (data model exists) | Marketplace trust | M |
| 🟠 P1-9 | Verified-purchase reviews, review moderation | Social proof and quality | S |
| 🟠 P1-10 | GA4 e-commerce events + Meta Pixel/Conversions API with cookie consent | Measure and advertise | M |
| 🟠 P1-11 | CI: lint, typecheck, unit/integration tests, Playwright smoke, Lighthouse CI | Safe fast iteration | M |
| 🟠 P1-12 | Neon PITR verified with a restore drill; automated backups export | Disaster recovery | S |

<a id="s13-3"></a>

### 🟢 13.3 🟢 P2: Growth phase


| # | Item | Why | Effort |
|---|---|---|---|
| 🟢 P2-1 | Seller storefront pages `/store/[slug]` with their own SEO | More ranking surface, seller loyalty | M |
| 🟢 P2-2 | Abandoned-cart emails/SMS, wishlist price-drop alerts | Revenue recovery | M |
| 🟢 P2-3 | Personalised recommendations ("customers also bought") | Basket size | M |
| 🟢 P2-4 | Promotions engine: flash sales, bundles, free-shipping thresholds | Conversion levers | M |
| 🟢 P2-5 | Loyalty points / referral codes | Retention | M |
| 🟢 P2-6 | Product Q&A, seller ratings and response time | Marketplace quality signals | M |
| 🟢 P2-7 | Social login (Google), passkeys | Lower signup friction | S |
| 🟢 P2-8 | PWA (installable, offline cart) | Repeat-visit speed on mobile | M |
| 🟢 P2-9 | Seller analytics and automated payouts with statements | Seller retention, finance hygiene | L |
| 🟢 P2-10 | Admin tools: fraud scoring, dispute management, bulk import/export (CSV) | Operations at scale | L |
| 🟢 P2-11 | Background job queue (emails, payouts, image processing) | Reliability under load | M |
| 🟢 P2-12 | Accessibility audit to WCAG 2.2 AA | Reach and legal risk | M |
| 🟢 P2-13 | Feature flags and A/B testing | Safe experimentation | M |
| 🟢 P2-14 | Upgrade AI agent: LLM-backed retrieval over catalogue with guardrails; keep deterministic fallback | Better assistance without losing predictability | L |

<a id="s13-4"></a>

### 🇧🇩 13.4 Bangladesh-specific market notes


- COD remains a major payment method: add phone OTP confirmation, partial advance payment for high-value orders, and return-to-origin tracking to control fake orders.
- bKash/Nagad via SSLCommerz is correct as default. Consider direct bKash/Nagad merchant APIs later to reduce fees.
- Facebook/Instagram are primary discovery channels: ensure Open Graph previews are excellent, and add Conversions API.
- Offer Bangla product titles and descriptions as real content, not only UI translation, so Bangla search queries can match.
- Mobile-first: most traffic is mid-range Android on variable networks, so the JS and image budgets in SEO and Performance chapter are not optional.

<a id="s13-5"></a>

### 📅 13.5 Suggested sequencing


```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','lineColor':'#6366f1','secondaryColor':'#ccfbf1','tertiaryColor':'#fef3c7','noteBkgColor':'#fef3c7','fontFamily':'Segoe UI, Helvetica, sans-serif'}}}%%
gantt
  dateFormat  YYYY-MM-DD
  title Suggested delivery order
  section P0
  Security basics (P0-1..6)      :a1, 2026-12-01, 14d
  SEO foundation (P0-7..8)       :a2, 2026-12-01, 21d
  Legal + monitoring (P0-9..10)  :a3, after a1, 7d
  section P1
  Performance + images (P1-2..4) :b1, after a2, 21d
  Search + logistics (P1-5..7)   :b2, after b1, 28d
  Growth tracking (P1-10..11)    :b3, after b1, 14d
```


<p align="right"><a href="#top">⬆️ Back to top</a></p>

---

<div align="center">

### 💜 Built for builders

_Kinora docs · Last reviewed 2026-11-29 · Review at least quarterly · Docs change in the same PR as the code._

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,12,18&height=110&section=footer" width="100%" alt="footer wave"/>

</div>