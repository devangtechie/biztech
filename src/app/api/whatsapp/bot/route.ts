import { NextRequest, NextResponse } from "next/server";
import { processWhatsAppBotMessage, sendWhatsAppReply } from "@/lib/whatsapp-bot";

export const dynamic = "force-dynamic";

/**
 * 1. GET: Meta Webhook Verification Endpoint
 * When configuring WhatsApp Cloud API in Meta Developer Console, Meta calls this endpoint.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || "biztech_whatsapp_bot_verify_secret_2026";

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("[WhatsApp Webhook Verified Successfully]");
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Verification token mismatch" }, { status: 403 });
}

/**
 * 2. POST: Handles incoming messages from Meta Cloud API OR Direct Test Simulator
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Check if this is a Direct Simulator / Test invocation from frontend or curl:
    if (body.message) {
      const fromPhone = body.phone || body.from || "918920829542";
      const senderName = body.name || "Test Shopper";
      const botResponse = await processWhatsAppBotMessage({
        from: fromPhone,
        senderName: senderName,
        text: body.message,
      });

      return NextResponse.json({
        success: true,
        incomingMessage: body.message,
        botResponse: botResponse.replyText,
        laptopCards: botResponse.laptopCards || [],
        buttons: botResponse.buttons || [],
      });
    }

    // Otherwise, parse Meta WhatsApp Cloud API Webhook payload
    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const message = value?.messages?.[0];

    if (!message) {
      // Acknowledgement for status updates (sent, delivered, read)
      return NextResponse.json({ status: "acknowledged" }, { status: 200 });
    }

    const fromPhone = message.from; // e.g. "919810012345"
    const senderName = value?.contacts?.[0]?.profile?.name || "Customer";
    let messageText = "";

    if (message.type === "text") {
      messageText = message.text?.body || "";
    } else if (message.type === "interactive") {
      // Handle button clicks or list selections
      messageText =
        message.interactive?.button_reply?.title ||
        message.interactive?.list_reply?.title ||
        "";
    }

    if (messageText) {
      const botResponse = await processWhatsAppBotMessage({
        from: fromPhone,
        senderName: senderName,
        text: messageText,
      });

      // Send the reply back to the customer on WhatsApp
      await sendWhatsAppReply(fromPhone, botResponse.replyText);
    }

    return NextResponse.json({ status: "success" }, { status: 200 });
  } catch (error) {
    console.error("[WhatsApp Webhook Handler Error]", error);
    return NextResponse.json({ error: "Internal bot processing error" }, { status: 500 });
  }
}
