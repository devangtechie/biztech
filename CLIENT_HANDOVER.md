# Client Project Handover Document
## Biztech Solutions - Refurbished Laptops E-Commerce Platform

---

### 1. Administrative Access (Admin Panel)

* **Admin Panel URL:** `https://yourdomain.com/admin` (or `http://localhost:3000/admin` locally)
* **Login URL:** `https://yourdomain.com/admin/login`
* **Default Super Admin Credentials:**
  * **Email:** `admin@neoatom.in` *(Can be updated to your official email)*
  * **Temporary Password:** `Admin@Neoatom2026!`
  * **Role:** Super Administrator (Full access to Inventory, Orders, GST Reports, Staff, Settings)

> ⚠️ **Important Security Note:** Pehle login ke baad **Admin Panel → Users & Customers** me jaakar password turant change karein.

---

### 2. Day-to-Day Operations Guide for Client

1. **New Laptop Inventory Add Karna:**
   * Go to **Admin Panel → Inventory**.
   * Click **"+ Add Laptop"** button.
   * Model, Brand (Dell/HP/Lenovo/Apple/Asus), Specs, Selling Price, MRP, Grade (A+/A/B), aur Images upload karein.
   * Save karte hi website par turant live dikhne lagega.

2. **Customer Orders & Razorpay Refunds:**
   * Go to **Admin Panel → Orders**.
   * Yahan sabhi placed orders live aayenge.
   * Agar customer online pay karta hai, toh **"Check Razorpay Live Status"** button par click karke direct payment capture verify karein.
   * Agar order cancel hota hai, toh **"Issue Razorpay Refund"** button se 1-click me direct customer ke bank account me paisa wapas chala jayega.

3. **18% GST Tax Reports & CA Filing:**
   * Go to **Admin Panel → Reports & Analytics**.
   * Har mahine ke end me **"Export GST CSV"** button dabayein.
   * Yeh file directly apne Chartered Accountant (CA) ko bhej dein GSTR-1 aur GSTR-3B return file karne ke liye.

4. **Continuous Top Announcement Line Change Karna:**
   * Go to **Admin Panel → Content → Banners & Top Line**.
   * Continuous ticker me offers/discounts likhein aur **"Save & Publish"** karein. Website ke top bar me turant update ho jayega.

---

### 3. Accounts Needed from Client for Live Launch

Client ko ye accounts ready rakhne honge:

1. **Hostinger Hosting & Domain:**
   * Domain (e.g. `biztechsolutions.in`)
   * Hostinger VPS ya Cloud Web Hosting
2. **Razorpay Live Merchant Account:**
   * KYC complete karke **Live API Key** (`rzp_live_...`) aur **Key Secret** lena hoga taaki payment direct client ke bank account me aaye.
3. **Business WhatsApp Number & Automated Bot:**
   * Active WhatsApp number for customer support, video demos, and automated WhatsApp bot (`+91 89208 29542`).
   * Automated WhatsApp bot is pre-built at `/api/whatsapp/bot` (See `WHATSAPP_BOT_GUIDE.md` for Meta Cloud API connection).
4. **GSTIN Number (Optional for B2B Invoices):**
   * Customer tax invoice par print karne ke liye company ka 15-digit GST number.
