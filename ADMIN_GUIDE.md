# Administrative Operations Manual
## Neoatom Biztech Solutions — Staff & Management Guide

Welcome to the **Neoatom Biztech Solutions** administration manual. This guide instructs store administrators, inventory managers, and customer support engineers on managing day-to-day retail operations, inventory, customer orders, live WebRTC video demonstrations, content moderation, and statutory privacy compliance.

---

## 1. Access & Role-Based Access Control (RBAC)

The administrative panel is located at:
**`https://neoatom.in/admin`** *(or `http://localhost:3000/admin` in development)*

### 1.1 Permission Matrix

| Role | Permitted Actions | Restrictions |
|---|---|---|
| **SUPER_ADMIN** | Full platform authority: system settings, staff user creation, inventory deletion, price overrides, DPDP erasure approvals, full audit log access. | None |
| **MANAGER** | Catalog updates, inventory CRUD, order status transitions, tracking uploads, valuation approvals, review moderation. | Cannot delete staff accounts or purge audit trails. |
| **STAFF** | Video demonstration host, order lookup, meeting status updates, viewing unmasked customer phone numbers (logged). | Cannot alter base selling prices or delete laptop listings. |

### 1.2 Authentication & Security Controls
- **Login Endpoint:** [`/admin/login`](file:///D:/my/biztech/src/app/admin/login/page.tsx).
- **Session Tokens:** Issued as cryptographically signed, encrypted JSON Web Tokens (`JWT`) stored in an `HttpOnly`, `SameSite=Lax`, `Secure` cookie named `admin_token`.
- **Brute-Force Protection:** Rate-limited to 5 failed attempts per IP address per 15 minutes.
- **Auto-Logout:** Administrative sessions automatically expire after 24 hours of inactivity.

---

## 2. Dashboard Overview (`/admin`)

Upon logging in, the primary operational dashboard displays four real-time KPI metrics:
1. **Total Gross Revenue:** Lifetime settled revenue across prepaid (Razorpay) and delivered COD orders.
2. **Active Orders:** Orders requiring warehouse action (Placed, Packed, or Out for Delivery).
3. **Low Stock Alert:** Refurbished laptops with 0 or 1 units remaining.
4. **Scheduled Video Demos:** Upcoming customer live inspection calls.

**Alert Banners:** Immediate notification strips highlight any video meetings starting within the next 60 minutes or orders pending shipment for more than 48 hours.

---

## 3. Inventory & Catalog Management (`/admin/inventory`)

Every refurbished laptop on the storefront is tracked as an individual catalog item with specific grade attributes.

### 3.1 Viewing & Filtering Inventory
Navigate to [`/admin/inventory`](file:///D:/my/biztech/src/app/admin/inventory/page.tsx) to view all laptops. You can filter by:
- Brand (`Dell`, `HP`, `Lenovo`, `Apple`, `Asus`)
- Stock status (`In Stock`, `Sold Out`)
- Refurbishment Grade (`Grade A+`, `Grade A`, `Grade B`)

### 3.2 Quick Stock Adjustment
- Use the **`+`** and **`-`** buttons on any row to instantly adjust quantity on hand.
- When stock reaches `0`, the platform automatically displays a "Sold Out" badge on the storefront, moves the card to the end of collection grids, and disables the "Add to Cart" button.

### 3.3 Adding a New Refurbished Laptop
1. Click the **"Add New Laptop"** button in the top right.
2. Fill in required hardware specifications:
   - **Title & Model Name:** e.g., `ThinkPad T14 Gen 2 (Core i7 11th Gen)`.
   - **Brand:** Select from Dell, HP, Lenovo, Apple, Asus, or Acer.
   - **Grade:** Select `Grade A+` (Flawless), `Grade A` (Minimal signs), or `Grade B` (Light cosmetic wear).
   - **Warranty:** Select 3 Months, 6 Months (default for MacBooks), or 12 Months.
   - **Pricing:**
     * `MRP (₹)`: Original retail list price when new.
     * `Selling Price (₹)`: Neoatom competitive refurbished price.
     * System automatically calculates the discount percentage badge (e.g. `Save 62%`).
   - **Key Specs:** Processor, RAM (GB), RAM Type (DDR4/DDR5/LPDDR), Storage (GB & NVMe SSD), Display size & resolution, Battery health percentage (minimum 80% required for Grade A).
   - **Image URLs:** Paste high-resolution photos of the device.
3. Click **"Save Laptop"**. The listing is published immediately to the storefront and price collection pages.

---

## 4. Order Management & Invoicing (`/admin/orders`)

Navigate to [`/admin/orders`](file:///D:/my/biztech/src/app/admin/orders/page.tsx) to manage customer purchases.

### 4.1 Order Lifecycle Pipeline
Orders move through the following sequential states:
```
[ PLACED ] ──> [ PACKED ] ──> [ SHIPPED ] ──> [ DELIVERED ]
     │                              │
     └──> [ CANCELLED ]             └──> [ RETURNED / REPLACED ]
```

1. **PLACED:** New order created by customer. Review payment status (`PAID` via Razorpay or `PENDING` via COD).
2. **PACKED:** Device has passed final 48-point pre-dispatch hardware check, fresh OS installed, sanitized, and sealed in bubble suspension packaging with GST invoice and warranty card.
3. **SHIPPED:** Handed over to Blue Dart / Delhivery courier.
   * Enter the **Tracking Number** and **Courier Name**.
   * Customer automatically receives email/WhatsApp dispatch alert with live tracking link.
4. **DELIVERED:** Courier confirms successful hand-off. The 7-day replacement/return window begins on this delivery timestamp.

### 4.2 Handling 7-Day Return & Replacement Requests
- Customers must notify support within 7 days of delivery with their unboxing video and order number.
- In the order details drawer, verify:
  1. Serial number matches the dispatched unit.
  2. Issue qualifies (hardware failure, defective port, misdescribed specification).
  3. Physical damage post-delivery is excluded.
- If approved, update status to `REPLACED` (ship replacement unit) or `RETURNED` (disburse refund via original method or NEFT for COD within 5–7 days).

---

## 5. Live Video Demo Appointments (`/admin/meetings`)

Neoatom offers 1-on-1 private video inspection calls allowing customers across India to see the actual laptop screen, keyboard, ports, and battery health before purchasing.

### 5.1 Joining as Meeting Host
1. Navigate to [`/admin/meetings`](file:///D:/my/biztech/src/app/admin/meetings/page.tsx).
2. Locate the appointment scheduled for the current time slot.
3. Click **"Join Call as Host"**.
4. You will be redirected to the secure meeting room [`/meet/[meetingToken]`](file:///D:/my/biztech/src/app/meet/[token]/page.tsx).
5. Switch camera to rear/environment mode to point your device's camera at the laptop.
6. Walk the customer through:
   - Physical condition of screen, bezels, and hinges.
   - Keyboard responsiveness and backlighting.
   - System properties window (CPU, RAM, SSD health).
   - Battery cycle count and health report.

### 5.2 Customer Privacy Protection (PII Masking)
- Phone numbers and email addresses are masked by default to prevent data harvesting.
- If staff must contact the customer due to a technical glitch, click **"Unmask PII"**.
- This action is recorded in the immutable **Audit Log** with your user ID and timestamp.

---

## 6. Sell-To-Us Trade-in Requests (`/admin/sell-requests`)

Navigate to [`/admin/sell-requests`](file:///D:/my/biztech/src/app/admin/sell-requests/page.tsx) to review laptops submitted by individual consumers for valuation.

1. **Review Submission:** Check brand, age, processor, RAM, storage, charger presence, and uploaded photos.
2. **Estimate Valuation:** The system generates an algorithmic valuation estimate based on market refurbished pricing. Adjust the estimate if physical cosmetic defects or low battery health are noted.
3. **Status Workflow:**
   * Move from `PENDING` to `ESTIMATE_SENT` (sends quote via WhatsApp and email).
   * If customer accepts, move to `PICKUP_SCHEDULED` (dispatches doorstep courier pickup).
   * Upon physical receipt at Nehru Place and technical inspection, disburse instant bank transfer and mark `COMPLETED`.

---

## 7. Content & Review Moderation (`/admin/content`)

Navigate to [`/admin/content`](file:///D:/my/biztech/src/app/admin/content/page.tsx).

- **Customer Reviews:** Real submitted reviews appear in the moderation queue with `PENDING` status. Review content for authentic feedback, verify against order database, and click **Approve** or **Reject**. Only approved reviews appear on the homepage and [`/reviews`](file:///D:/my/biztech/src/app/reviews/page.tsx).
- **FAQ Management:** Add, modify, or reorder frequently asked questions displayed in the storefront accordion.

---

## 8. DPDP Privacy Center & DSR Handling (`/admin/privacy-requests`)

To comply with India's **DPDP Act 2023**, users can submit statutory requests through their account portal:
- **Download Data (Access):** Automatically processed; user receives instant JSON archive.
- **Rectification:** Staff update records within 72 hours and mark request `COMPLETED`.
- **Erasure ("Right to be Forgotten"):** Super Admin verifies that the customer has no active orders or open warranty periods, then approves erasure. The user account is soft-deleted, contact details are anonymized in order ledgers, and marketing consent is permanently purged.

---

## 9. Security Audit Log (`/admin/audit-logs`)

Navigate to [`/admin/audit-logs`](file:///D:/my/biztech/src/app/admin/audit-logs/page.tsx).
- Every administrative action (login, price change, stock manual overwrite, PII unmasking, order cancellation, and refund approval) is appended to an append-only ledger.
- Records include UTC timestamp, staff username, IP address, target entity ID, and exact action details.
- Audit records cannot be edited or deleted by any user level.
