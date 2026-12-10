import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { SellToUsSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateLimit = checkRateLimit(`sell_${ip}`, 5, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Too many submissions. Please wait a minute." }, { status: 429 });
    }

    const body = await req.json();
    const parsed = SellToUsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Validation failed" }, { status: 400 });
    }

    const {
      brand,
      modelName,
      ageMonths,
      conditionGrade,
      processor,
      ramGb,
      storageGb,
      hasOriginalCharger,
      hasOriginalBox,
      physicalDefects,
      batteryBackup,
      expectedPrice,
      customerName,
      customerPhone,
      customerEmail,
      pickupCity,
      pickupPincode,
      notes,
    } = parsed.data;

    const request = await prisma.sellRequest.create({
      data: {
        brand,
        modelName,
        ageMonths,
        conditionGrade,
        processor,
        ramGb,
        storageGb,
        hasOriginalCharger,
        hasOriginalBox,
        physicalDefects: physicalDefects || null,
        batteryBackup: batteryBackup || null,
        expectedPrice: expectedPrice || null,
        customerName,
        customerPhone,
        customerEmail,
        pickupCity,
        pickupPincode,
        notes: notes || null,
        status: "PENDING",
      },
    });

    return NextResponse.json({ success: true, request });
  } catch (err) {
    console.error("[Sell Request Error]", err);
    return NextResponse.json({ error: "Failed to submit request" }, { status: 500 });
  }
}
