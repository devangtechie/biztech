# DPDP Act 2023 Privacy Compliance Checklist
## Neoatom Biztech Solutions Private Limited

This document outlines the technical and organizational measures implemented across the Neoatom Biztech Solutions platform to achieve strict compliance with the **Digital Personal Data Protection Act, 2023 (DPDP Act 2023)** of India and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.

---

## 1. Compliance Matrix & Statutory Mapping

| DPDP Section | Legal Requirement | Technical Implementation | File / Component Reference | Status |
|---|---|---|---|---|
| **Section 5** | Notice prior to or at time of consent | Plain-language, multilingual-ready notice presented before data capture on all forms. | [`src/components/cookie-consent.tsx`](file:///D:/my/biztech/src/components/cookie-consent.tsx)<br>[`src/app/cart/page.tsx`](file:///D:/my/biztech/src/app/cart/page.tsx) | Verified |
| **Section 6** | Free, specific, informed, unconditional, and unambiguous consent | Unbundled consent checkboxes (no pre-ticked boxes); independent opt-ins for Marketing, WhatsApp, Video Call, and Cookies. | [`src/app/account/privacy/page.tsx`](file:///D:/my/biztech/src/app/account/privacy/page.tsx)<br>[`prisma/schema.prisma`](file:///D:/my/biztech/prisma/schema.prisma) (`ConsentLog`) | Verified |
| **Section 6(7)** | Right to withdraw consent easily | Dedicated Privacy Center where users can revoke marketing and analytics consent with a single toggle. | [`src/app/account/privacy/page.tsx`](file:///D:/my/biztech/src/app/account/privacy/page.tsx) | Verified |
| **Section 8(4)** | Data Accuracy & Completeness | User dashboard enables direct updates to profile, address, and contact details. | [`src/app/account/page.tsx`](file:///D:/my/biztech/src/app/account/page.tsx) | Verified |
| **Section 8(5)** | Security Safeguards & Reasonable Precautions | AES-256-GCM encryption of sensitive PII, TLS 1.3 in transit, strict CSP, role-based access control, hashed passwords (bcrypt). | [`src/lib/encryption.ts`](file:///D:/my/biztech/src/lib/encryption.ts)<br>[`next.config.mjs`](file:///D:/my/biztech/next.config.mjs) | Verified |
| **Section 8(6)** | Personal Data Breach Notification | 72-hour mandatory breach notification workflow to the Data Protection Board of India (DPBI) and affected users. | [`INCIDENT_RESPONSE.md`](file:///D:/my/biztech/INCIDENT_RESPONSE.md) | Documented |
| **Section 8(7)** | Data Erasure upon purpose completion or consent withdrawal | Automated deletion pipeline and manual Data Subject Request queue for erasure. | [`src/app/api/privacy/data-request/route.ts`](file:///D:/my/biztech/src/app/api/privacy/data-request/route.ts)<br>[`src/app/admin/privacy-requests/page.tsx`](file:///D:/my/biztech/src/app/admin/privacy-requests/page.tsx) | Verified |
| **Section 8(9)** | Grievance Redressal Mechanism | Published Grievance Officer contact details, response SLAs (within 48h ack, 30 days resolution). | [`src/app/policies/grievance-officer/page.tsx`](file:///D:/my/biztech/src/app/policies/grievance-officer/page.tsx) | Verified |
| **Section 9** | Processing of Personal Data of Children | Retail sales and video calls restricted to individuals aged 18+; mandatory age affirmation checkpoint. | [`src/lib/validation.ts`](file:///D:/my/biztech/src/lib/validation.ts)<br>[`src/app/book-demo/book-demo-form.tsx`](file:///D:/my/biztech/src/app/book-demo/book-demo-form.tsx) | Verified |
| **Section 11** | Right to Information about personal data | Data Principal self-service JSON export containing all profile, order, meeting, and consent records. | [`src/app/account/privacy/page.tsx`](file:///D:/my/biztech/src/app/account/privacy/page.tsx) | Verified |
| **Section 12** | Right to Correction and Erasure | Formal self-service ticket mechanism to rectify inaccurate records or request total erasure. | [`src/app/api/privacy/data-request/route.ts`](file:///D:/my/biztech/src/app/api/privacy/data-request/route.ts) | Verified |
| **Section 13** | Right of Grievance Redressal | Direct routing to the designated Data Protection / Grievance Officer before escalating to DPBI. | [`src/app/policies/grievance-officer/page.tsx`](file:///D:/my/biztech/src/app/policies/grievance-officer/page.tsx) | Verified |

---

## 2. Technical Architecture & Enforcement

### 2.1 Consent Ledger (`ConsentLog`)
Every affirmative action is recorded immutably in the database:
- **Identifier:** `userId` or session cookie hash.
- **Timestamp:** ISO 8601 UTC timestamp.
- **Consent Type:** `TERMS_PRIVACY`, `MARKETING`, `WHATSAPP`, `VIDEO_CALL`, `COOKIES_ANALYTICS`.
- **Status:** Granted / Revoked boolean.
- **Audit Metadata:** Client IP address and User-Agent string.
- **Policy Version:** Version tag (e.g. `2026.1`) for re-consent tracking upon policy amendments.

### 2.2 Data Encryption & Cryptographic Separation
- **At Rest:** Sensitive fields (phone numbers, full postal addresses, identity documents if requested for high-value warranty) are encrypted using authenticated `AES-256-GCM` via [`src/lib/encryption.ts`](file:///D:/my/biztech/src/lib/encryption.ts).
- **Key Management:** Cryptographic key stored in environment variable `ENCRYPTION_SECRET` (256-bit hexadecimal string), decoupled from database backups.
- **In Transit:** Enforced TLS 1.3 with HSTS (`Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`).

### 2.3 Staff Access Controls & PII Masking
- In the Staff/Manager admin dashboard ([`src/app/admin/meetings/page.tsx`](file:///D:/my/biztech/src/app/admin/meetings/page.tsx)):
  * Customer phone numbers are masked by default (`+91 98*** **421`).
  * Customer email addresses are masked (`de***@gmail.com`).
  * Unmasking PII requires explicit user action, which logs an audit entry in [`AuditLog`](file:///D:/my/biztech/src/app/admin/audit-logs/page.tsx) with the staff member's ID, timestamp, and IP address.

### 2.4 Data Retention & Disposal Schedule

| Data Category | Purpose | Retention Period | Disposal Action |
|---|---|---|---|
| **Completed Orders** | Tax & GST compliance (Section 36 CGST Act) | 7 years from financial year end | Archived to cold storage; active DB anonymized |
| **Live Video Demo Bookings** | Hardware inspection demonstration | 30 days after meeting completion | Permanently purged via scheduled cron job |
| **Customer Support Tickets** | Warranty and transit claims | Duration of active warranty + 180 days | Anonymized to aggregated metrics |
| **Sell-to-Us Inquiries** | Laptop valuation requests | 90 days if rejected/unfulfilled; 3 years if purchased | Automated purge of photos and contact details |
| **Consent & Audit Logs** | Statutory legal defense under DPDP Act | 5 years | Cryptographic archive |

---

## 3. Data Principal Rights (DSR) Implementation

1. **Right to Access (Download Data):**
   * Endpoint: `POST /api/privacy/data-request` with `{ requestType: "DOWNLOAD_DATA" }`.
   * Execution: Compiles user profile, order history, demo sessions, and consent history into a structured `.json` export delivered instantly in the user's dashboard.
2. **Right to Rectification:**
   * Endpoint: `POST /api/privacy/data-request` with `{ requestType: "RECTIFICATION", details: "..." }`.
   * Execution: Creates a ticket in the Admin Privacy Requests queue; staff update within 72 business hours.
3. **Right to Erasure (Forget Me):**
   * Endpoint: `POST /api/privacy/data-request` with `{ requestType: "DELETION" }`.
   * Execution: Soft-deletes user credentials, anonymizes customer names in historical orders (required for GST audit), and cascades deletion across marketing/session tables.

---

## 4. Grievance Redressal Officer Contact

In accordance with Section 8(9) of the DPDP Act 2023, the designated Grievance Officer is:
- **Officer Name:** `[Designated Grievance Officer Name]` *(Client placeholder to confirm)*
- **Organization:** Neoatom Biztech Solutions Private Limited
- **Postal Address:** B24, Deepali Building, Nehru Place, New Delhi, Delhi 110019, India
- **Email:** `grievance@neoatom.in` / `privacy@neoatom.in`
- **Phone:** `+91 89208 29542`
- **Response SLA:** Acknowledgment within 48 hours; full resolution within 30 days.
