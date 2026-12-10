# 🤖 Biztech Solutions - WhatsApp Automated Bot Guide

The **WhatsApp Automated Bot Engine** is fully built and integrated into the Biztech Solutions platform (`/api/whatsapp/bot`).

---

## 🌟 What the WhatsApp Bot Does Automatically:

1. **24/7 Smart Laptop Catalog Search:**
   * Customer asks: *"Dell laptop under 25000"* or *"MacBook"* or *"ThinkPad for coding"*.
   * The bot queries the live MySQL database and instantly sends the top 3 certified laptops with specs, grade, pricing, discount, and direct buy link.

2. **Real-Time Order Tracking:**
   * Customer types: *"Track NBS-2026-1001"* or sends their registered phone number.
   * The bot checks the database and replies with order status (`Packed`, `Shipped`), courier name, and live AWB tracking link.

3. **1-Click Live Video Inspection Booking:**
   * Customer asks for a video demo to inspect physical condition & battery.
   * The bot generates a private 1-click WebRTC video room link (`https://yourdomain.com/meet/[token]`) so customer and store staff can inspect the laptop live without installing any app.

4. **Sell & Exchange Laptop Valuation:**
   * Customer asks to sell or exchange their old laptop.
   * The bot captures details and directs them to `/sell-to-us` or logs the lead for the Nehru Place valuation desk.

5. **Nehru Place Store Location & Hours:**
   * Sends Google Maps link, metro guidance, and store timings (Mon-Sat 10am-7:30pm).

6. **Human Agent Escalation:**
   * If customer asks to speak with an agent, it connects them directly to the store phone line (`+91 89208 29542`).

---

## 🚀 How to Connect Your Official WhatsApp Number (Meta Cloud API):

Meta's official WhatsApp Cloud API provides **1,000 free conversations per month** and ensures your phone number never gets blocked or banned.

### Step 1: Create a Free Meta Developer Account
1. Go to [developers.facebook.com](https://developers.facebook.com/) and log in with your Facebook account.
2. Click **My Apps** → **Create App**.
3. Select **Other** → **Business** → Give app name (e.g. `Biztech WhatsApp Bot`).

### Step 2: Set Up WhatsApp Product
1. On the app dashboard, find **WhatsApp** and click **Set Up**.
2. Meta gives you a temporary test phone number and API token immediately.
3. In **Step 5 (Add a phone number)**, enter your official business number (`+91 89208 29542`) and verify it via SMS OTP.

### Step 3: Configure Webhook in Meta Dashboard
1. In the left sidebar, click **WhatsApp** → **Configuration**.
2. Click **Edit** next to **Webhook**:
   * **Callback URL:** `https://yourdomain.com/api/whatsapp/bot`
   * **Verify Token:** `biztech_whatsapp_bot_verify_secret_2026` (or whatever secret you set in `.env`)
3. Click **Verify and Save**.
4. Under **Webhook fields**, click **Manage** and subscribe to **`messages`**.

### Step 4: Add Keys to Hostinger `.env`
Update your production `.env` file on Hostinger:
```env
WHATSAPP_API_TOKEN="EAA..." # Permanent System User Access Token from Meta Business Manager
WHATSAPP_PHONE_NUMBER_ID="123456789012345" # Phone Number ID from WhatsApp Setup tab
WHATSAPP_VERIFY_TOKEN="biztech_whatsapp_bot_verify_secret_2026"
```

Restart the Next.js process (`pm2 restart biztech`). Your automated bot is now live for all incoming WhatsApp messages!

---

## 🧪 How to Test Right Now (Local / Simulation Mode):

You can test the bot engine right now using the built-in simulator API:

```bash
# Test 1: Search laptops
curl -X POST http://localhost:3000/api/whatsapp/bot \
  -H "Content-Type: application/json" \
  -d "{\"message\": \"Dell under 25000\", \"phone\": \"918920829542\"}"

# Test 2: Book video demo
curl -X POST http://localhost:3000/api/whatsapp/bot \
  -H "Content-Type: application/json" \
  -d "{\"message\": \"Book video demo\", \"phone\": \"918920829542\"}"
```
