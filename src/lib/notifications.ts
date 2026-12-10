import { tokens } from "@/styles/tokens";

export interface WhatsAppMessagePayload {
  toPhone: string;
  templateName: string;
  parameters: Record<string, string>;
}

export interface EmailMessagePayload {
  toEmail: string;
  subject: string;
  htmlContent: string;
  calendarIcs?: string;
}

/**
 * Dispatch WhatsApp notification via WhatsApp Cloud API
 */
export async function sendWhatsAppNotification(payload: WhatsAppMessagePayload): Promise<boolean> {
  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  console.log(`[WhatsApp Notification Log] Sending to ${payload.toPhone} with template ${payload.templateName}`, payload.parameters);

  if (!token || token.includes("sample")) {
    // In sandbox/dev mode, simulate delivery and log
    return true;
  }

  try {
    const res = await fetch(`https://graph.facebook.com/v18.0/${phoneId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: payload.toPhone.replace(/[^0-9]/g, ""),
        type: "template",
        template: {
          name: payload.templateName,
          language: { code: "en" },
          components: [
            {
              type: "body",
              parameters: Object.entries(payload.parameters).map(([_, val]) => ({
                type: "text",
                text: val,
              })),
            },
          ],
        },
      }),
    });
    return res.ok;
  } catch (error) {
    console.error("[WhatsApp Send Error]", error);
    return false;
  }
}

/**
 * Dispatch Email notification via Resend / SMTP
 */
export async function sendEmailNotification(payload: EmailMessagePayload): Promise<boolean> {
  console.log(`[Email Notification Log] Sending to ${payload.toEmail} - Subject: ${payload.subject}`);
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey || apiKey.includes("sample")) {
    return true; // simulated in development
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Neoatom Biztech <${process.env.ADMIN_NOTIFICATION_EMAIL || "support@neoatom.in"}>`,
        to: payload.toEmail,
        subject: payload.subject,
        html: payload.htmlContent,
      }),
    });
    return res.ok;
  } catch (error) {
    console.error("[Email Send Error]", error);
    return false;
  }
}

/**
 * Generate iCalendar (.ics) string for Live Video Demo meetings
 */
export function generateIcsCalendar(
  meetingTitle: string,
  meetingDescription: string,
  startTime: Date,
  endTime: Date,
  meetingUrl: string
): string {
  const formatDate = (date: Date) =>
    date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Neoatom Biztech Solutions//Live Video Demo//EN
CALSCALE:GREGORIAN
METHOD:REQUEST
BEGIN:VEVENT
SUMMARY:${meetingTitle}
DESCRIPTION:${meetingDescription}\\nJoin Video Call: ${meetingUrl}
LOCATION:${meetingUrl}
DTSTART:${formatDate(startTime)}
DTEND:${formatDate(endTime)}
STATUS:CONFIRMED
ORGANIZER;CN="Neoatom Biztech Support":MAILTO:${tokens.brand.email}
END:VEVENT
END:VCALENDAR`;
}
