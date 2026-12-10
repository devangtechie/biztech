import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { notifySearchEnginesOfNewInventory } from "@/lib/seo-automation";

export async function POST(req: NextRequest) {
  try {
    const { laptopId, quantity } = await req.json();
    if (!laptopId || quantity === undefined) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const updated = await prisma.laptop.update({
      where: { id: laptopId },
      data: {
        quantity,
        inStock: quantity > 0,
        status: quantity > 0 ? "AVAILABLE" : "SOLD",
      },
    });

    // Revalidate paths for real-time Googlebot crawl
    revalidatePath(`/products/${updated.slug}`);
    revalidatePath(`/laptops/${updated.slug}`);
    revalidatePath("/laptops");
    revalidatePath("/sitemap.xml");

    // Ping search engines for updated stock
    notifySearchEnginesOfNewInventory([updated.slug]);

    return NextResponse.json({ success: true, laptop: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update stock" }, { status: 500 });
  }
}
