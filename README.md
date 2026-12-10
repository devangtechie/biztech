# Neoatom Biztech Solutions — E-Commerce & Refurbished Laptop Storefront

> Production-ready, lightweight, SEO-optimized, secure e-commerce platform and administrative portal for **Neoatom Biztech Solutions Private Limited**, an Indian refurbished laptop specialist based in Nehru Place, New Delhi.

---

## 1. Executive Summary & Business Scope

- **Legal Entity:** Neoatom Biztech Solutions Private Limited
- **Headquarters & Inspection Desk:** B24, Deepali Building, Nehru Place, New Delhi, Delhi 110019, India
- **Geographic Coordinates:** `28.5485246, 77.2530104`
- **Phone / WhatsApp:** `+91 89208 29542`
- **Email:** `support@neoatom.in` | `sales@neoatom.in`
- **Business Scope (STRICT CONSTRAINT):** Retail only (**B2C single-unit sales** to individual consumers, students, and software engineers). **NO B2B, NO bulk wholesale, and NO corporate reseller transactions.**

---

## 2. Technical Architecture & Tech Stack

```
                                  ┌────────────────────────┐
                                  │   Cloudflare CDN / WAF │
                                  └───────────┬────────────┘
                                              │ TLS 1.3 / HSTS
                                  ┌───────────▼────────────┐
                                  │  Hardened Nginx Proxy  │
                                  └───────────┬────────────┘
                                              │ HTTP/2 Proxy
                        ┌─────────────────────▼─────────────────────┐
                        │        Next.js 14 App Router (Node)        │
                        │  - React Server Components (RSC)          │
                        │  - Zero-flash Theme Provider (Light/Dark)  │
                        │  - Dynamic Meta & Product JSON-LD         │
                        │  - AES-256-GCM Encrypted Storage Engine   │
                        └─────────────┬──────────────────┬──────────┘
                                      │                  │
                ┌─────────────────────▼───────┐  ┌───────▼──────────────────┐
                │  Prisma 5.22 ORM Data Layer │  │ Third-Party Integrations │
                │  - SQLite (Local Dev)       │  │  - Razorpay India (UPI)  │
                │  - PostgreSQL (Production)  │  │  - WebRTC Video Demo     │
                │  - Strict Audit & Consent   │  │  - WhatsApp & Email Alerts│
                └─────────────────────────────┘  └──────────────────────────┘
```

- **Framework:** Next.js 14.2.18 (App Router, Server Actions & Route Handlers)
- **Language:** TypeScript 5 (Strict Mode enabled)
- **Styling:** Tailwind CSS 3.4 with custom design tokens and semantic CSS variables
- **Database ORM:** Prisma 5.22.0
  * Local Development: Zero-dependency SQLite database (`prisma/dev.db`)
  * Production Deployment: PostgreSQL with connection pooling (`prisma/schema.postgresql.prisma`)
- **Validation:** Zod 3.23 (Runtime schema validation for all client & server payloads)
- **Authentication & Cryptography:** bcryptjs (salted passwords), jsonwebtoken (RBAC signed cookies), AES-256-GCM authenticated encryption
- **Icons:** Lucide React

---

## 3. Design System & Theme System

The design system enforces a custom, modern aesthetic with bento layouts, soft layered shadows, and zero-flash theme persistence:

### 3.1 Dual-Theme Architecture
- **Light Theme (Default / Auto):**
  * Background: Pure white `#FFFFFF` with soft blue tinted section alternatives `#F3F8FF` / `#EAF4FF`.
  * Surfaces / Cards: `#FFFFFF` with 1px `#DCE8F7` borders and soft blue glow shadows.
  * Primary: Sky Blue `#2B8CFF` (Hover: `#1F73DB`).
  * Text: High-contrast slate `#0F1B2D` (Headings) and `#44566C` (Body).
- **Dark Theme:**
  * Background: Near-black `#07090F` with deep slate section alternatives `#0B1220`.
  * Surfaces / Cards: Deep midnight blue `#0E1A33` with 1px `#1B2B4D` borders.
  * Primary: Vibrant Sky Blue `#4C9DFF` (Hover: `#78B3FF`).
  * Text: High-contrast platinum `#E8EEF9` (Headings) and `#AEBBD3` (Body).
- **Shared Accent:** Warm Amber `#FF9F1C` (Discount badges, CTAs, "Only X left" countdowns).
- **Accessibility:** 100% WCAG AA contrast compliance verified in both modes.
- **Centralized Tokens File:** [`src/styles/tokens.ts`](file:///D:/my/biztech/src/styles/tokens.ts).

---

## 4. Feature & Operational Parity

The platform faithfully implements the reference operational workflows in 100% original copy:

1. **Announcement Bar:** Ticker displaying 7-day replacement, warranty up to 12 months, flat ₹500 prepaid discount coupon (`NEO500`), and certified refurbished quality.
2. **7-Day Replacement / Return Policy:** Complete customer choice of replacement or return & refund within 7 days of delivery.
3. **Mandatory Unboxing Video:** Requirement for transit damage claims within 24 hours to prevent courier fraud.
4. **Hardware Warranty:** 3 to 12 months comprehensive hardware service warranty (6 months on Apple MacBooks, 6-12 months on enterprise ThinkPads/EliteBooks).
5. **Pre-Dispatch Protocol:** 48-point diagnostic testing, fresh genuine OS installation, sanitized deep cleaning, and branded protective packaging.
6. **Live Video Inspection Room (`/meet/[token]`):** 1-on-1 private WebRTC video calls with front/rear camera switching, pinned laptop specs overlay, in-call chat, and post-call feedback ratings.
7. **Sell-To-Us Trade-in Portal (`/sell-to-us`):** Dynamic instant valuation calculator with pickup city coverage and administrative review inbox.
8. **Pan-India Delivery & Live Pincode Checker:** Real-time pincode serviceability calculator with metro (2-4 days) vs tier 2/3 (4-7 days) delivery estimates.
9. **Transparent Transparency Matrix (`/compare`):** Direct side-by-side comparison between Neoatom Certified Refurbished vs Generic Local Market alternatives.

---

## 5. Administrative Portal (`/admin`)

- **Role-Based Access Control (RBAC):** `SUPER_ADMIN`, `MANAGER`, and `STAFF` roles.
- **KPI Dashboard:** Real-time gross revenue, active orders, low stock alerts, and today's demo calendar.
- **Inventory CRUD:** Add new laptops, adjust quantity with single-click `+` / `-`, manage grades and specifications.
- **Order Pipeline & Invoicing:** Track orders from `PLACED` -> `PACKED` -> `SHIPPED` -> `DELIVERED`, enter courier tracking, and generate GST-compliant invoices (`NBS-INV-2026-XXXX`).
- **Demo Management & PII Unmasking:** Technician video call management with customer phone/email masking by default and audit-logged unmasking.
- **Customer Reviews Moderation:** Approve or reject submitted user testimonials.
- **DPDP Privacy Requests:** Dedicated handling of Data Subject Requests (access, rectification, erasure).
- **Audit Trail:** Immutable append-only log recording every sensitive action with IP address and timestamp.

---

## 6. DevSecOps & Statutory Compliance

- **DPDP Act 2023 Compliance:** Mapped and verified in [`PRIVACY_CHECKLIST.md`](file:///D:/my/biztech/PRIVACY_CHECKLIST.md).
- **Security Incident Response Plan:** Full SOP for CERT-In 6-hour and DPBI 72-hour notifications in [`INCIDENT_RESPONSE.md`](file:///D:/my/biztech/INCIDENT_RESPONSE.md).
- **Vulnerability Disclosure Policy:** Coordinated disclosure and RFC 9116 `security.txt` support in [`SECURITY.md`](file:///D:/my/biztech/SECURITY.md).
- **Pre-Launch Checklist:** Detailed guide to replacing client placeholders in [`PLACEHOLDERS.md`](file:///D:/my/biztech/PLACEHOLDERS.md).
- **Staff Operations Guide:** Step-by-step workflow documentation in [`ADMIN_GUIDE.md`](file:///D:/my/biztech/ADMIN_GUIDE.md).
- **OWASP / ASVS Hardening:** Security controls cataloged in [`SECURITY_CHECKLIST.md`](file:///D:/my/biztech/SECURITY_CHECKLIST.md).
- **Hardened HTTP Headers:** Enforced via [`next.config.mjs`](file:///D:/my/biztech/next.config.mjs) (CSP, HSTS 2-year preload, X-Content-Type-Options, X-Frame-Options DENY, Permissions-Policy).
- **Hardened Reverse Proxy:** Production-ready configuration in [`nginx.conf`](file:///D:/my/biztech/nginx.conf).
- **Containerization:** Multi-stage non-root Docker build in [`Dockerfile`](file:///D:/my/biztech/Dockerfile) and orchestration in [`docker-compose.yml`](file:///D:/my/biztech/docker-compose.yml).
- **Automated CI/CD:** GitHub Actions workflow in [`.github/workflows/ci.yml`](file:///D:/my/biztech/.github/workflows/ci.yml).

---

## 7. Local Development Quickstart

### Prerequisites
- Node.js 18.x or 20.x LTS
- npm 9+

### Setup Instructions

```bash
# 1. Clone repository and navigate to directory
cd D:\my\biztech

# 2. Install dependencies
npm.cmd install

# 3. Initialize SQLite database & generate Prisma client
npx.cmd prisma db push
npx.cmd prisma generate

# 4. Seed database with 20 sample laptops, FAQs, blogs, and reviews
npx.cmd tsx prisma/seed.ts

# 5. Start development server
npm.cmd run dev
```

Visit [`http://localhost:3000`](http://localhost:3000) to view the storefront, or [`http://localhost:3000/admin`](http://localhost:3000/admin) to access the admin portal.

### Seed Admin Credentials
- **Super Admin:** `admin@neoatom.in` | `Admin@Neoatom2026!`
- **Manager:** `manager@neoatom.in` | `Manager@Neoatom2026!`
- **Staff:** `staff@neoatom.in` | `Staff@Neoatom2026!`

---

## 8. Production Deployment

### Option A: Docker Compose (Recommended)

```bash
# 1. Configure production environment
cp .env.example .env.production
# Edit .env.production with live keys and PostgreSQL credentials

# 2. Build and launch services in background
docker compose up -d --build

# 3. Apply database migrations
docker compose exec web npx prisma migrate deploy
```

### Option B: Bare Metal / Reverse Proxy
1. Point domain `neoatom.in` to server public IP.
2. Build Next.js application: `npm run build`.
3. Start production server: `npm run start`.
4. Run Nginx with configuration from [`nginx.conf`](file:///D:/my/biztech/nginx.conf).
5. Install SSL certificate via Let's Encrypt: `certbot --nginx -d neoatom.in -d www.neoatom.in`.

---

## 9. Key Documentation Index

- [`PRIVACY_CHECKLIST.md`](file:///D:/my/biztech/PRIVACY_CHECKLIST.md): DPDP Act 2023 statutory compliance mapping.
- [`INCIDENT_RESPONSE.md`](file:///D:/my/biztech/INCIDENT_RESPONSE.md): Cybersecurity incident response & regulatory breach notification SOP.
- [`SECURITY.md`](file:///D:/my/biztech/SECURITY.md): Vulnerability disclosure policy and RFC 9116 specification.
- [`PLACEHOLDERS.md`](file:///D:/my/biztech/PLACEHOLDERS.md): Pre-launch verification checklist for client identifiers and live credentials.
- [`ADMIN_GUIDE.md`](file:///D:/my/biztech/ADMIN_GUIDE.md): Complete staff operating manual for store management.
- [`SECURITY_CHECKLIST.md`](file:///D:/my/biztech/SECURITY_CHECKLIST.md): OWASP / ASVS Level 2 controls documentation.

---

&copy; 2026 Neoatom Biztech Solutions Private Limited. All rights reserved.
