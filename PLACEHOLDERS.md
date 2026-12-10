# Pre-Launch Placeholders & Production Checklist
## Neoatom Biztech Solutions Private Limited

Before deploying the Neoatom Biztech Solutions platform to the live production domain (`https://neoatom.in`), the site owner and system administrators must review and replace all placeholder data, default passwords, and mock credentials documented below.

---

## 1. Statutory & Corporate Identifiers

| Placeholder / Field | Current Default / Placeholder | Target File(s) to Update | Real Value Required |
|---|---|---|---|
| **GSTIN** | `[GSTIN: 07XXXXXXXXXXXZX]` | [`src/styles/tokens.ts`](file:///D:/my/biztech/src/styles/tokens.ts)<br>[`src/components/footer.tsx`](file:///D:/my/biztech/src/components/footer.tsx)<br>[`src/app/api/orders/create/route.ts`](file:///D:/my/biztech/src/app/api/orders/create/route.ts)<br>Policy pages | Official 15-character Goods & Services Tax Identification Number issued by Delhi GST department. |
| **CIN** | `[CIN: U72900DL2026PTC000000]` | [`src/styles/tokens.ts`](file:///D:/my/biztech/src/styles/tokens.ts)<br>[`src/components/footer.tsx`](file:///D:/my/biztech/src/components/footer.tsx)<br>Terms & Privacy policies | 21-digit Corporate Identification Number registered with the Ministry of Corporate Affairs (MCA). |
| **Grievance Officer Name** | `[Designated Grievance Officer Name]` | [`src/app/policies/grievance-officer/page.tsx`](file:///D:/my/biztech/src/app/policies/grievance-officer/page.tsx)<br>[`src/app/policies/privacy/page.tsx`](file:///D:/my/biztech/src/app/policies/privacy/page.tsx)<br>[`PRIVACY_CHECKLIST.md`](file:///D:/my/biztech/PRIVACY_CHECKLIST.md) | Full legal name and direct corporate contact details of the statutory Grievance Officer appointed under DPDP Act 2023. |
| **Corporate Bank Account (for COD Refunds)** | Placeholder instruction in policies | Support & Return policy templates | Official current account IFSC, Account number, and Bank Name (Nehru Place branch) for disbursing return/cancellation NEFT/RTGS refunds. |

---

## 2. Environment Variables & Third-Party API Keys

Update `.env.production` on the production server with real live keys:

```ini
# Base Application URL
NEXT_PUBLIC_APP_URL=https://neoatom.in
NODE_ENV=production

# Database (Production PostgreSQL)
# Replace SQLite with PostgreSQL connection pool (e.g. AWS RDS / Supabase / Neon / Self-hosted)
DATABASE_URL=postgresql://neoatom_user:SECURE_PASSWORD@postgres-host:5432/neoatom_db?sslmode=require&pgbouncer=true

# Cryptography & Security
# Generate with: openssl rand -base64 32
JWT_SECRET=GENERATE_STRONG_RANDOM_BASE64_KEY_HERE
# Generate with: openssl rand -hex 32 (must be exactly 64 hex characters for AES-256-GCM)
ENCRYPTION_SECRET=GENERATE_64_HEX_CHARACTERS_FOR_AES_GCM_ENCRYPTION_HERE

# Payment Gateway (Razorpay India)
# Switch from rzp_test_ to live credentials in Razorpay Merchant Dashboard
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_XXXXXXXXXXXXXXXXXXXX
RAZORPAY_KEY_SECRET=YOUR_LIVE_RAZORPAY_SECRET_KEY
RAZORPAY_WEBHOOK_SECRET=YOUR_RAZORPAY_WEBHOOK_VERIFICATION_SECRET

# WebRTC Live Video Demonstration (LiveKit Cloud or Self-Hosted)
LIVEKIT_URL=wss://live.neoatom.in
LIVEKIT_API_KEY=YOUR_LIVEKIT_API_KEY
LIVEKIT_API_SECRET=YOUR_LIVEKIT_API_SECRET

# Email Notifications (SMTP / Resend / AWS SES)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=SG.YOUR_SENDGRID_PRODUCTION_KEY
EMAIL_FROM="Neoatom Support <support@neoatom.in>"

# WhatsApp Business API / SMS Gateway (Gupshup / Twilio / Meta Cloud API)
WHATSAPP_API_TOKEN=YOUR_PRODUCTION_META_WHATSAPP_TOKEN
WHATSAPP_PHONE_NUMBER_ID=YOUR_PHONE_NUMBER_ID
```

---

## 3. Administrative Credentials & Password Cycling

Default seed accounts in [`prisma/seed.ts`](file:///D:/my/biztech/prisma/seed.ts) use temporary bootstrap credentials that **MUST be cycled immediately upon initial startup**:

| Role | Default Seed Email | Temporary Seed Password | Action Required |
|---|---|---|---|
| **Super Admin** | `admin@neoatom.in` | `Admin@Neoatom2026!` | Log into `/admin/login`, navigate to staff settings, and update password with a 16+ character passphrase + MFA. |
| **Inventory Manager** | `manager@neoatom.in` | `Manager@Neoatom2026!` | Cycle password immediately. |
| **Support Staff** | `staff@neoatom.in` | `Staff@Neoatom2026!` | Cycle password immediately. |
| **Sample Customer** | `customer@sample.com` | `Customer@12345!` | Delete or disable in production database. |

---

## 4. Media, Video & Marketing Assets

| Asset Type | Current State | Production Replacement Action |
|---|---|---|
| **Product Laptop Photography** | Unsplash / Sample high-grade tech placeholders | Upload authentic photographs of the actual refurbished units inspected at the B24 Deepali Nehru Place facility. Include 360-degree shots, keyboard layout, port condition, and grade stickers. |
| **"Watch Before You Buy" Video** | Placeholder video modal showcasing inspection process | Replace video embed URL in [`src/app/page.tsx`](file:///D:/my/biztech/src/app/page.tsx) with genuine high-definition video walkthrough demonstrating Neoatom's 48-point grading bench in Nehru Place. |
| **Promotional Hero Banners** | 3 responsive CSS hero slides | Customize promotional copy, discount codes, or festival season promotions (Diwali, Republic Day, Back-to-College) in the admin panel. |
| **Customer Testimonials** | 8 sample verified reviews | As real customer orders are fulfilled, approve genuine user testimonials via [`/admin/content`](file:///D:/my/biztech/src/app/admin/content/page.tsx). |

---

## 5. Domain, DNS & Infrastructure Hardening

1. **DNS Records:**
   * `A` record pointing `neoatom.in` to reverse proxy IP.
   * `CNAME` record pointing `www.neoatom.in` to `neoatom.in`.
   * `SPF` record: `v=spf1 include:sendgrid.net include:_spf.google.com ~all`.
   * `DMARC` record: `v=DMARC1; p=reject; rua=mailto:dmarc-reports@neoatom.in`.
2. **TLS / SSL Certificates:**
   * Run Certbot on Nginx host:
     ```bash
     certbot --nginx -d neoatom.in -d www.neoatom.in
     ```
3. **Database Migration:**
   * Switch datasource provider in `prisma/schema.prisma` from `sqlite` to `postgresql`.
   * Run `npx prisma db push` or `npx prisma migrate deploy` on production PostgreSQL database.
