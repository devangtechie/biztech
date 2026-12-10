import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { z } from "zod";

const BulkOrderSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  companyName: z.string().optional(),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Valid email required"),
  city: z.string().min(2, "City is required"),
  quantity: z.string().min(1, "Quantity is required"),
  preferredBrand: z.string().default("Any / All"),
  budgetPerUnit: z.string().optional(),
  notes: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateLimit = checkRateLimit(`bulk_order_${ip}`, 5, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 });
    }

    const body = await req.json();
    const parsed = BulkOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input data" },
        { status: 400 }
      );
    }

    const {
      fullName,
      companyName,
      phone,
      email,
      city,
      quantity,
      preferredBrand,
      budgetPerUnit,
      notes,
    } = parsed.data;

    const formattedMessage = [
      `BULK ORDER INQUIRY:`,
      `Customer / Contact Person: ${fullName}`,
      companyName ? `Company / Institution: ${companyName}` : null,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Location: ${city}`,
      `Quantity Needed: ${quantity}`,
      `Preferred Brand/Type: ${preferredBrand}`,
      budgetPerUnit ? `Target Budget per Unit: ${budgetPerUnit}` : null,
      notes ? `Requirements / Notes:\n${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const contactMessage = await prisma.contactMessage.create({
      data: {
        name: fullName,
        email,
        phone,
        subject: `Bulk Order Inquiry: ${companyName ? `${companyName} (${quantity})` : `${fullName} (${quantity})`}`,
        message: formattedMessage,
        status: "UNREAD",
      },
    });

    return NextResponse.json({ success: true, messageId: contactMessage.id });
  } catch (err) {
    console.error("[Bulk Order API Error]", err);
    return NextResponse.json({ error: "Failed to submit bulk order request" }, { status: 500 });
  }
}
