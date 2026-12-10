import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const settings = await prisma.siteSetting.findMany();
    const settingsMap: Record<string, any> = {};

    for (const s of settings) {
      try {
        settingsMap[s.key] = JSON.parse(s.value);
      } catch {
        settingsMap[s.key] = s.value;
      }
    }

    return NextResponse.json({ success: true, settings: settingsMap });
  } catch (error: any) {
    console.error("[Admin Settings GET Error]", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Iterate over provided settings and upsert
    for (const [key, val] of Object.entries(body)) {
      const stringValue = typeof val === "string" ? val : JSON.stringify(val);
      await prisma.siteSetting.upsert({
        where: { key },
        update: {
          value: stringValue,
          updatedAt: new Date(),
        },
        create: {
          key,
          value: stringValue,
          description: `Site setting for ${key}`,
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: "Platform settings saved successfully to live database",
    });
  } catch (error: any) {
    console.error("[Admin Settings POST Error]", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
