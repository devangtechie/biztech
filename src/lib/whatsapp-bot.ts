import { prisma } from "@/lib/prisma";
import { generateMeetingToken } from "@/lib/auth";
import { tokens } from "@/styles/tokens";

export interface BotIncomingMessage {
  from: string; // Customer phone number, e.g. "918920829542"
  senderName?: string;
  text: string;
}

export interface BotResponse {
  replyText: string;
  buttons?: Array<{ id: string; title: string }>;
  laptopCards?: Array<{
    title: string;
    price: string;
    specs: string;
    url: string;
  }>;
}

/**
 * Core Bot Engine: Processes incoming text message and returns intelligent, structured reply
 */
export async function processWhatsAppBotMessage(incoming: BotIncomingMessage): Promise<BotResponse> {
  const query = (incoming.text || "").trim().toLowerCase();
  const phone = incoming.from.replace(/[^0-9]/g, "");
  const customerName = incoming.senderName || "Valued Customer";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://neoatom.in";

  // 1. GREETING / MAIN MENU
  if (
    !query ||
    query === "hi" ||
    query === "hello" ||
    query === "hey" ||
    query === "menu" ||
    query === "start" ||
    query === "help" ||
    query === "namaste" ||
    query === "0"
  ) {
    return {
      replyText:
        `👋 *Hello ${customerName}! Welcome to ${tokens.brand.name}*\n` +
        `📍 *Nehru Place, New Delhi* - India's Certified Refurbished Business Laptop Hub.\n\n` +
        `How can we help you today? Reply with a number or ask anything:\n\n` +
        `1️⃣ *Search Laptops* (e.g., "Dell under 25000", "ThinkPad i7", "MacBook", "Gaming")\n` +
        `2️⃣ *Track My Order* (Send your Order ID or registered mobile)\n` +
        `3️⃣ *Book Live Video Demo* (Inspect physical condition & battery on video before buying)\n` +
        `4️⃣ *Sell / Exchange Old Laptop* (Instant buyback valuation)\n` +
        `5️⃣ *Store Address & Timings* (Nehru Place store visit)\n` +
        `6️⃣ *Talk to Human Specialist* (+91 89208 29542)\n\n` +
        `💡 *Tip:* You can type directly like *"Show laptops under 20k"* or *"Track NBS-2026-1001"*!`,
      buttons: [
        { id: "BTN_SEARCH", title: "🔍 Search Laptops" },
        { id: "BTN_TRACK", title: "📦 Track Order" },
        { id: "BTN_DEMO", title: "🎥 Video Demo" },
      ],
    };
  }

  // 2. TRACK ORDER
  if (query.includes("track") || query.startsWith("nbs-") || query.includes("order") || /^\d{10}$/.test(query)) {
    // Extract order number if present
    const orderMatch = query.match(/nbs-\d{4}-\d+/i);
    const searchOrderNumber = orderMatch ? orderMatch[0].toUpperCase() : null;

    // Search by orderNumber or customer phone
    const order = await prisma.order.findFirst({
      where: searchOrderNumber
        ? { orderNumber: searchOrderNumber }
        : {
            OR: [
              { guestPhone: { contains: phone.slice(-10) } },
              { shippingPhone: { contains: phone.slice(-10) } },
            ],
          },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    if (order) {
      const itemsList = order.items.map((i) => `• ${i.laptopTitle} (x${i.quantity})`).join("\n");
      const trackingInfo = order.trackingNumber
        ? `🚚 *Courier:* ${order.courierName || "Insured Express"}\n📋 *AWB / Tracking No:* ${order.trackingNumber}\n🔗 *Track Link:* ${order.trackingUrl || "https://shiprocket.co/tracking/" + order.trackingNumber}`
        : `📦 *Status Details:* Order is packed and awaiting courier dispatch today.`;

      return {
        replyText:
          `📦 *ORDER STATUS: ${order.orderNumber}*\n\n` +
          `Status: *${order.status}*\n` +
          `Total: *₹${(order.totalPaise / 100).toLocaleString("en-IN")}* (18% GST Invoice Included)\n` +
          `Shipping to: *${order.shippingCity}, ${order.shippingState}*\n\n` +
          `*Items:*\n${itemsList}\n\n` +
          `${trackingInfo}\n\n` +
          `🛡️ *Warranty:* 6-12 Months Hardware Replacement Warranty Active.\n` +
          `Need help? Reply *AGENT* to speak with our dispatch team.`,
      };
    } else {
      return {
        replyText:
          `🔍 We couldn't find any recent orders associated with *${query}*.\n\n` +
          `Please reply with your exact Order ID (e.g. *NBS-2026-1001*) or call our support team directly at *${tokens.brand.phone}*.`,
      };
    }
  }

  // 3. BOOK LIVE VIDEO DEMO
  if (query.includes("demo") || query.includes("video") || query.includes("inspect") || query === "3") {
    const token = generateMeetingToken();
    const meetingUrl = `${appUrl}/meet/${token}`;

    try {
      const now = Date.now();
      await prisma.videoMeeting.create({
        data: {
          meetingToken: token,
          customerName: customerName,
          customerPhone: `+${phone}`,
          customerEmail: `${phone}@customer.biztechsolutions.in`,
          status: "SCHEDULED",
          scheduledAt: new Date(now + 15 * 60 * 1000),
          endAt: new Date(now + 45 * 60 * 1000),
          internalNotes: "Auto-booked via WhatsApp Automated Bot",
          userConsentGiven: true,
        },
      });
    } catch {
      // Continue even if logging fails
    }

    return {
      replyText:
        `🎥 *Live Video Demo Call Booked!*\n\n` +
        `Inspect any refurbished laptop live from our Nehru Place inventory before purchasing. We will show you:\n` +
        `✔️ Physical condition & body grade\n` +
        `✔️ Screen, keyboard & trackpad test\n` +
        `✔️ Battery health & original serial number\n\n` +
        `🔗 *Join Video Call Now:*\n${meetingUrl}\n\n` +
        `Our technician is ready. You can join directly from your phone browser without installing any app!`,
    };
  }

  // 4. SELL / EXCHANGE OLD LAPTOP
  if (query.includes("sell") || query.includes("exchange") || query.includes("purana") || query === "4") {
    return {
      replyText:
        `💰 *Sell or Exchange Your Old Laptop for Cash!*\n\n` +
        `We offer top buyback prices for Dell, HP, Lenovo, Apple, and Asus laptops.\n\n` +
        `*Quick Process:*\n` +
        `1️⃣ Share brand, model & processor (e.g. "Dell i5 8th Gen")\n` +
        `2️⃣ Free doorstep inspection in Delhi-NCR (or courier across India)\n` +
        `3️⃣ Instant Bank Transfer / UPI cash payment\n\n` +
        `👉 Submit details online in 60 seconds: *${appUrl}/sell-to-us*\n` +
        `Or reply here with your laptop details and our valuation expert will quote you immediately!`,
    };
  }

  // 5. STORE LOCATION & TIMINGS
  if (
    query.includes("location") ||
    query.includes("address") ||
    query.includes("store") ||
    query.includes("shop") ||
    query.includes("nehru place") ||
    query === "5"
  ) {
    return {
      replyText:
        `📍 *Visit Our Nehru Place Store*\n\n` +
        `*Address:*\n` +
        `${tokens.brand.address.line1}, ${tokens.brand.address.area}\n` +
        `${tokens.brand.address.city}, ${tokens.brand.address.state} ${tokens.brand.address.pincode}, India\n` +
        `(Near Nehru Place Metro Station - Violet Line)\n\n` +
        `🕒 *Timings:* Mon - Sat: 10:00 AM – 7:30 PM (Sunday Closed)\n` +
        `📞 *Store Phone:* ${tokens.brand.phone}\n` +
        `🗺️ *Google Maps:* ${tokens.brand.address.mapUrl}\n\n` +
        `Come test over 150+ genuine laptops in person with live benchmarks!`,
    };
  }

  // 6. TALK TO HUMAN AGENT
  if (query.includes("agent") || query.includes("human") || query.includes("call") || query.includes("talk") || query === "6") {
    return {
      replyText:
        `👨‍💻 *Connecting with Senior Laptop Specialist*\n\n` +
        `Our team at Nehru Place has been notified about your message.\n\n` +
        `• *Phone / Direct WhatsApp:* ${tokens.brand.phone}\n` +
        `• *Email:* ${tokens.brand.email}\n` +
        `• *Store Location:* Nehru Place, New Delhi\n\n` +
        `A representative will message or call you shortly during store hours (10:00 AM - 7:30 PM IST).`,
    };
  }

  // 7. CATALOG SEARCH & LAPTOP RECOMMENDATIONS
  let priceMax = 10000000; // default 1 Lakh
  if (query.includes("15000") || query.includes("15k")) priceMax = 1600000;
  else if (query.includes("20000") || query.includes("20k")) priceMax = 2100000;
  else if (query.includes("25000") || query.includes("25k")) priceMax = 2600000;
  else if (query.includes("30000") || query.includes("30k")) priceMax = 3100000;
  else if (query.includes("35000") || query.includes("35k")) priceMax = 3600000;
  else if (query.includes("40000") || query.includes("40k")) priceMax = 4100000;
  else if (query.includes("50000") || query.includes("50k")) priceMax = 5100000;

  // Detect Brand
  let brandFilter: string | undefined;
  if (query.includes("dell")) brandFilter = "Dell";
  else if (query.includes("hp")) brandFilter = "HP";
  else if (query.includes("lenovo") || query.includes("thinkpad")) brandFilter = "Lenovo";
  else if (query.includes("apple") || query.includes("macbook")) brandFilter = "Apple";
  else if (query.includes("asus")) brandFilter = "Asus";

  // Build query
  const whereClause: any = {
    status: "AVAILABLE",
    sellingPricePaise: { lte: priceMax },
  };

  if (brandFilter) {
    whereClause.brandName = brandFilter;
  }

  // Fetch top 3 matches
  const laptops = await prisma.laptop.findMany({
    where: whereClause,
    take: 3,
    orderBy: { sellingPricePaise: "asc" },
    include: {
      brand: true,
      images: { take: 1 },
    },
  });

  if (laptops.length > 0) {
    let reply = `💻 *Top Certified Laptops Matching "${incoming.text}"*\n\n`;

    laptops.forEach((lap, idx) => {
      const price = `₹${(lap.sellingPricePaise / 100).toLocaleString("en-IN")}`;
      const mrp = `₹${(lap.mrpPaise / 100).toLocaleString("en-IN")}`;
      const discount = Math.round(((lap.mrpPaise - lap.sellingPricePaise) / lap.mrpPaise) * 100);

      reply +=
        `*${idx + 1}. ${lap.title}*\n` +
        `• *Price:* ${price} ~${mrp}~ (${discount}% OFF)\n` +
        `• *Specs:* ${lap.processor} | ${lap.ramGb}GB RAM | ${lap.storageGb}GB SSD\n` +
        `• *Grade:* ${lap.grade} (Tested & Certified)\n` +
        `• *Warranty:* ${lap.warrantyMonths} Months Hardware Warranty\n` +
        `🔗 *View Photos & Order:* ${appUrl}/products/${lap.slug}\n\n`;
    });

    reply +=
      `🛡️ All laptops include original charger, bill with 18% GST, & 7-day replacement.\n\n` +
      `Reply *DEMO* to inspect on a live video call or *MENU* for main options.`;

    return {
      replyText: reply,
      laptopCards: laptops.map((lap) => ({
        title: lap.title,
        price: `₹${(lap.sellingPricePaise / 100).toLocaleString("en-IN")}`,
        specs: `${lap.processor} | ${lap.ramGb}GB RAM | ${lap.storageGb}GB SSD`,
        url: `${appUrl}/products/${lap.slug}`,
      })),
    };
  }

  // Fallback: If no direct match, show general guidance
  return {
    replyText:
      `I searched our 150+ certified laptops for *"${incoming.text}"*.\n\n` +
      `Browse our complete collection online:\n` +
      `👉 *All Laptops:* ${appUrl}/laptops\n` +
      `👉 *Under ₹25,000:* ${appUrl}/price/under-25000\n` +
      `👉 *MacBooks:* ${appUrl}/brand/apple\n\n` +
      `Or reply *MENU* to see all options or *AGENT* to speak directly with our team!`,
  };
}

/**
 * Dispatch reply to WhatsApp Cloud API
 */
export async function sendWhatsAppReply(toPhone: string, text: string): Promise<boolean> {
  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  console.log(`[WhatsApp Bot Outgoing] -> ${toPhone}:\n${text}`);

  if (!token || token.includes("sample")) {
    // Development / Simulator mode
    return true;
  }

  try {
    const res = await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: toPhone.replace(/[^0-9]/g, ""),
        type: "text",
        text: { body: text },
      }),
    });
    return res.ok;
  } catch (error) {
    console.error("[WhatsApp Bot Send Error]", error);
    return false;
  }
}
