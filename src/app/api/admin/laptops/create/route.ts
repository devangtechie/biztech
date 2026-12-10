import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { generateAutoSeoMetadata, notifySearchEnginesOfNewInventory } from "@/lib/seo-automation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      title,
      brandId,
      modelName,
      sellingPricePaise,
      mrpPaise,
      grade = "A",
      warrantyMonths = 6,
      processor,
      ramGb,
      storageGb,
      quantity = 1,
    } = body;

    const brand = await prisma.brand.findUnique({ where: { id: brandId } });
    if (!brand) return NextResponse.json({ error: "Invalid brand" }, { status: 400 });

    const slug = `${brand.slug}-${modelName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
    const sku = `${brand.name.toUpperCase().slice(0, 3)}-${modelName.replace(/\s+/g, "").toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    const discountPercent =
      mrpPaise > sellingPricePaise ? Math.round(((mrpPaise - sellingPricePaise) / mrpPaise) * 100) : 0;

    // Automated high-intent SEO metadata for Google & Bing search ranking
    const { seoTitle, seoDescription } = generateAutoSeoMetadata({
      brandName: brand.name,
      modelName,
      title,
      processor,
      ramGb,
      storageGb,
      sellingPricePaise,
      warrantyMonths,
      grade,
      slug,
    });

    const laptop = await prisma.laptop.create({
      data: {
        title,
        slug,
        brandId,
        brandName: brand.name,
        modelName,
        sku,
        mrpPaise,
        sellingPricePaise,
        discountPercent,
        grade,
        warrantyMonths,
        processor,
        ramGb,
        storageGb,
        quantity,
        inStock: quantity > 0,
        status: quantity > 0 ? "AVAILABLE" : "SOLD",
        displaySizeInches: 14.0,
        shortDescription: `Certified refurbished ${brand.name} ${modelName} with ${ramGb}GB RAM and ${storageGb}GB SSD. Tested with ${warrantyMonths} months warranty.`,
        fullDescription: `Enterprise certified refurbished laptop inspected by Biztech Solutions technical engineers in Nehru Place, New Delhi. Complete diagnostic verification with GST tax invoice.`,
        seoTitle,
        seoDescription,
      },
    });

    // Add primary sample image
    await prisma.laptopImage.create({
      data: {
        laptopId: laptop.id,
        url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
        altText: laptop.title,
        isPrimary: true,
        displayOrder: 0,
      },
    });

    // Invalidate static caches so new inventory is live immediately
    revalidatePath("/laptops");
    revalidatePath("/products");
    revalidatePath("/sitemap.xml");
    revalidatePath(`/brand/${brand.slug}`);

    // Auto-notify search engines (Google sitemap ping & IndexNow API)
    notifySearchEnginesOfNewInventory([laptop.slug]);

    return NextResponse.json({ success: true, laptop });
  } catch (err) {
    console.error("[Create Laptop Error]", err);
    return NextResponse.json({ error: "Failed to create laptop" }, { status: 500 });
  }
}
