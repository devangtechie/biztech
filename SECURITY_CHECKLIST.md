# Neoatom Biztech Solutions - Security Control Checklist
**Target Standard:** OWASP Top 10 (2021) & OWASP ASVS Level 2 Compliance  
**Audited Entity:** Neoatom Biztech Solutions Private Limited

---

## 1. Payments & PCI-DSS Compliance (Section 8.1)

| Control Requirement | Implementation Location | Verification Status |
| :--- | :--- | :--- |
| **No Card/UPI Storage** | Razorpay Standard Checkout hosted client; zero sensitive cardholder data touches frontend, backend, or database. | ✅ Verified (Only `paymentId`, `orderId`, and status are stored) |
| **Server-Side Pricing** | `src/app/api/orders/create/route.ts` recalculates every laptop price and coupon discount from database. Never trusts client payload. | ✅ Verified (Recalculated in paise from DB) |
| **Signature Verification** | `src/lib/crypto.ts` (`verifyRazorpaySignature`) implements HMAC-SHA256 constant-time verification. | ✅ Verified (`crypto.timingSafeEqual`) |
| **Race-Condition & Stock Safety** | `prisma.$transaction` locks row and decrements inventory atomically, preventing double-selling. | ✅ Verified (Atomic DB transaction) |
| **Refund RBAC & Audit** | Admin-only refund execution requiring authorized role and writing immutable record in `AuditLog`. | ✅ Verified (`AuditLog` table logged) |

---

## 2. Authentication, Authorization & RBAC (Section 8.2)

| Control Requirement | Implementation Location | Verification Status |
| :--- | :--- | :--- |
| **Password Hashing** | `src/lib/auth.ts` uses `bcryptjs` with cost factor 12 (OWASP recommended work factor). | ✅ Verified (Salted bcrypt cost 12) |
| **Token Storage** | Signed JWTs stored in `HttpOnly`, `Secure`, `SameSite=Strict` cookies. Zero tokens in `localStorage`. | ✅ Verified (`src/app/api/admin/auth/login/route.ts`) |
| **Role-Based Authorization** | `isAdminRole` and role checks enforced on server-side API endpoints (`ADMIN`, `MANAGER`, `STAFF`, `CUSTOMER`). | ✅ Verified (Server-side RBAC) |
| **IDOR Protection** | Server-side user ownership checks on orders, meetings, and data download endpoints. | ✅ Verified |
| **Immutable Audit Logs** | `prisma.auditLog.create` logs actor, action, IP, target entity, and timestamp for all admin and DPDP actions. | ✅ Verified (`AuditLog` schema) |

---

## 3. Application Security & Injection Defense (Section 8.3)

| Control Requirement | Implementation Location | Verification Status |
| :--- | :--- | :--- |
| **Input Validation** | `src/lib/validation.ts` defines strict Zod schemas for Checkout, Video Demo Booking, Sell To Us, Contact, and Reviews. | ✅ Verified (All endpoints parse via Zod) |
| **SQL Injection Defense** | Prisma ORM uses parameterized queries exclusively; no raw string concatenation queries. | ✅ Verified |
| **Brute Force & Rate Limiting** | `src/lib/rate-limit.ts` implements in-memory sliding window rate limiter on auth, checkout, demo booking, and contact endpoints. | ✅ Verified |
| **Security Headers** | `next.config.mjs` & `nginx.conf`: HSTS preload, CSP, X-Content-Type-Options: nosniff, X-Frame-Options: SAMEORIGIN, Permissions-Policy. | ✅ Verified |
| **Robots Exclusion for Sensitive Paths** | `src/app/robots.ts` excludes `/admin`, `/meet/*`, `/cart`, and `/account`. | ✅ Verified |

---

## 4. Video Demo Security (Section 10.3)

| Control Requirement | Implementation Location | Verification Status |
| :--- | :--- | :--- |
| **Unguessable Tokens** | `src/lib/auth.ts` (`generateMeetingToken`) creates cryptographically random 16-character room tokens. | ✅ Verified |
| **No Public Indexing** | `src/app/meet/[token]/page.tsx` sets `robots: { index: false, follow: false }`. | ✅ Verified |
| **No Default Recording** | WebRTC stream runs strictly point-to-point without persistent server archiving. | ✅ Verified |
| **PII Masking in Admin** | `src/app/admin/meetings/meetings-client.tsx` masks phone numbers (`98****542`) by default. | ✅ Verified |
