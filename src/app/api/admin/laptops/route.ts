import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { generateAutoSeoMetadata, notifySearchEnginesOfNewInventory } from "@/lib/seo-automation";

// GET all laptops for Admin Inventory
export async function GET(req: NextRequest) {
  try {
    const laptops = await prisma.laptop.findMany({
      include: {
        brand: true,
        images: {
          orderBy: { displayOrder: "asc" },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const formatted = laptops.map((l) => ({
      id: l.id,
      image:
        l.images.find((img) => img.isPrimary)?.url ||
        l.images[0]?.url ||
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&auto=format&fit=crop&q=60",
      images: l.images.map((img) => ({ url: img.url, isPrimary: img.isPrimary, altText: img.altText })),
      brand: l.brandName,
      brandId: l.brandId,
      model: l.modelName,
      grade: (l.grade as 'A_PLUS' | 'A' | 'B') || 'A',
      sku: l.sku,
      available: l.quantity,
      total: Math.max(l.quantity, 1),
      sellingPrice: l.sellingPricePaise / 100,
      mrp: l.mrpPaise / 100,
      costPrice: l.costPricePaise ? l.costPricePaise / 100 : Math.round((l.sellingPricePaise / 100) * 0.7),
      status: (l.status as 'AVAILABLE' | 'HIDDEN' | 'SOLD' | 'RESERVED') || 'AVAILABLE',
      warrantyMonths: l.warrantyMonths,
      cpu: l.processor,
      ram: `${l.ramGb}GB ${l.ramType || 'DDR4'}`,
      storage: `${l.storageGb}GB ${l.storageType || 'SSD'}`,
      display: `${l.displaySizeInches}" ${l.resolution || 'FHD'}`,
      gpu: l.gpu || 'Integrated Graphics',
      os: l.os || 'Windows 11 Pro',
      conditionNotes: l.conditionNotes || '',
      description: l.fullDescription || l.shortDescription || '',
    }));

    return NextResponse.json({ success: true, laptops: formatted });
  } catch (error) {
    console.error("[Admin Laptops GET Error]", error);
    return NextResponse.json({ success: false, laptops: [] });
  }
}

// POST create / update laptop for Admin Inventory
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      id: existingId,
      brand: brandInput,
      model,
      sku: skuInput,
      grade = 'A_PLUS',
      status = 'AVAILABLE',
      warrantyMonths = 12,
      conditionNotes = '',
      mrp,
      sellingPrice,
      costPrice = 0,
      cpu = 'Intel Core i5',
      ram = '16GB DDR4',
      storage = '512GB NVMe SSD',
      display = '14.0" FHD IPS',
      gpu = 'Integrated Graphics',
      os = 'Windows 11 Pro',
      description = '',
      metaTitle,
      metaDescription,
      images = [],
    } = body;

    if (!brandInput || !model) {
      return NextResponse.json({ error: "Brand and model name are required" }, { status: 400 });
    }

    // 1. Find or create Brand in DB
    const brandSlug = brandInput.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");
    let brand = await prisma.brand.findFirst({
      where: {
        OR: [
          { name: { equals: brandInput.trim() } },
          { slug: brandSlug },
        ],
      },
    });

    if (!brand) {
      brand = await prisma.brand.create({
        data: {
          name: brandInput.trim(),
          slug: brandSlug,
          description: `Certified refurbished ${brandInput} business laptops from Biztech Solutions.`,
          featured: true,
        },
      });
    }

    // Parse RAM & Storage numeric GB
    const ramGbMatch = ram.toString().match(/\d+/);
    const ramGb = ramGbMatch ? parseInt(ramGbMatch[0], 10) : 16;

    const storageGbMatch = storage.toString().match(/\d+/);
    let storageGb = storageGbMatch ? parseInt(storageGbMatch[0], 10) : 512;
    if (storage.toString().toLowerCase().includes("1tb") || storage.toString().toLowerCase().includes("1 tb")) {
      storageGb = 1024;
    }

    // Parse display inches
    const displayMatch = display.toString().match(/\d+(\.\d+)?/);
    const displaySizeInches = displayMatch ? parseFloat(displayMatch[0]) : 14.0;

    const sellingPricePaise = Math.round(Number(sellingPrice) * 100);
    const mrpPaise = mrp ? Math.round(Number(mrp) * 100) : Math.round(sellingPricePaise * 1.5);
    const costPricePaise = costPrice ? Math.round(Number(costPrice) * 100) : 0;
    const discountPercent = mrpPaise > sellingPricePaise ? Math.round(((mrpPaise - sellingPricePaise) / mrpPaise) * 100) : 0;

    const title = `${brand.name} ${model} (${ramGb}GB RAM / ${storageGb >= 1000 ? '1TB' : `${storageGb}GB`} SSD)`;
    const slug = `${brand.slug}-${model.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
    const sku = skuInput?.trim() || `${brand.name.toUpperCase().slice(0, 3)}-${model.replace(/\s+/g, "").toUpperCase().slice(0, 8)}-${Math.floor(100 + Math.random() * 900)}`;

    const { seoTitle, seoDescription } = generateAutoSeoMetadata({
      brandName: brand.name,
      modelName: model,
      title,
      processor: cpu,
      ramGb,
      storageGb,
      sellingPricePaise,
      warrantyMonths: Number(warrantyMonths),
      grade,
      slug,
    });

    let laptop;

    // Check if updating an existing laptop
    if (existingId) {
      laptop = await prisma.laptop.update({
        where: { id: existingId },
        data: {
          title,
          brandId: brand.id,
          brandName: brand.name,
          modelName: model,
          sku,
          mrpPaise,
          sellingPricePaise,
          costPricePaise,
          discountPercent,
          grade,
          warrantyMonths: Number(warrantyMonths),
          conditionNotes,
          processor: cpu,
          ramGb,
          ramType: ram.includes('DDR5') ? 'DDR5' : 'DDR4',
          storageGb,
          storageType: storage.includes('NVMe') ? 'NVMe SSD' : 'SSD',
          displaySizeInches,
          resolution: display.includes('4K') ? '3840x2160 4K UHD' : '1920x1080 FHD',
          gpu,
          os,
          status,
          inStock: status === 'AVAILABLE',
          shortDescription: `Certified refurbished ${brand.name} ${model} with ${ramGb}GB RAM and ${storageGb >= 1000 ? '1TB' : `${storageGb}GB`} SSD. Tested with ${warrantyMonths} months warranty.`,
          fullDescription: description || `Enterprise certified refurbished laptop inspected by Biztech Solutions technical engineers in Nehru Place, New Delhi. Complete diagnostic verification with GST tax invoice.`,
          seoTitle: metaTitle || seoTitle,
          seoDescription: metaDescription || seoDescription,
        },
      });

      // Update images if provided
      if (Array.isArray(images) && images.length > 0) {
        await prisma.laptopImage.deleteMany({ where: { laptopId: laptop.id } });
        for (let i = 0; i < images.length; i++) {
          const img = images[i];
          if (img.url) {
            await prisma.laptopImage.create({
              data: {
                laptopId: laptop.id,
                url: img.url,
                altText: img.altText || `${laptop.title} view ${i + 1}`,
                isPrimary: i === 0 || !!img.isPrimary,
                displayOrder: i,
              },
            });
          }
        }
      }
    } else {
      // Create new Laptop in DB
      laptop = await prisma.laptop.create({
        data: {
          title,
          slug,
          brandId: brand.id,
          brandName: brand.name,
          modelName: model,
          sku,
          mrpPaise,
          sellingPricePaise,
          costPricePaise,
          discountPercent,
          grade,
          warrantyMonths: Number(warrantyMonths),
          conditionNotes,
          processor: cpu,
          ramGb,
          ramType: ram.includes('DDR5') ? 'DDR5' : 'DDR4',
          storageGb,
          storageType: storage.includes('NVMe') ? 'NVMe SSD' : 'SSD',
          displaySizeInches,
          resolution: display.includes('4K') ? '3840x2160 4K UHD' : '1920x1080 FHD',
          gpu,
          os,
          quantity: 1,
          inStock: true,
          status,
          shortDescription: `Certified refurbished ${brand.name} ${model} with ${ramGb}GB RAM and ${storageGb >= 1000 ? '1TB' : `${storageGb}GB`} SSD. Tested with ${warrantyMonths} months warranty.`,
          fullDescription: description || `Enterprise certified refurbished laptop inspected by Biztech Solutions technical engineers in Nehru Place, New Delhi. Complete diagnostic verification with GST tax invoice.`,
          seoTitle: metaTitle || seoTitle,
          seoDescription: metaDescription || seoDescription,
        },
      });

      // Add Images
      const imageList = Array.isArray(images) && images.length > 0 ? images : [
        { url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80", isPrimary: true }
      ];

      for (let i = 0; i < imageList.length; i++) {
        const img = imageList[i];
        if (img.url) {
          await prisma.laptopImage.create({
            data: {
              laptopId: laptop.id,
              url: img.url,
              altText: img.altText || `${laptop.title} view ${i + 1}`,
              isPrimary: i === 0 || !!img.isPrimary,
              displayOrder: i,
            },
          });
        }
      }
    }

    // Invalidate caches
    revalidatePath("/laptops");
    revalidatePath("/products");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/inventory");

    // Auto-notify search engines
    try {
      notifySearchEnginesOfNewInventory([laptop.slug]);
    } catch (e) {}

    const updatedImages = await prisma.laptopImage.findMany({
      where: { laptopId: laptop.id },
      orderBy: { displayOrder: "asc" },
    });

    const formattedResponse: any = {
      id: laptop.id,
      image: updatedImages.find((img) => img.isPrimary)?.url || updatedImages[0]?.url || "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&auto=format&fit=crop&q=60",
      images: updatedImages.map((img) => ({ url: img.url, isPrimary: img.isPrimary })),
      brand: laptop.brandName,
      brandId: laptop.brandId,
      model: laptop.modelName,
      grade: laptop.grade,
      sku: laptop.sku,
      available: laptop.quantity,
      total: Math.max(laptop.quantity, 1),
      sellingPrice: laptop.sellingPricePaise / 100,
      mrp: laptop.mrpPaise / 100,
      costPrice: laptop.costPricePaise ? laptop.costPricePaise / 100 : Math.round((laptop.sellingPricePaise / 100) * 0.7),
      status: laptop.status,
      warrantyMonths: laptop.warrantyMonths,
      cpu: laptop.processor,
      ram: `${laptop.ramGb}GB`,
      storage: `${laptop.storageGb}GB`,
      display: `${laptop.displaySizeInches}"`,
      gpu: laptop.gpu,
      os: laptop.os,
    };

    return NextResponse.json({ success: true, laptop: formattedResponse });
  } catch (error) {
    console.error("[Admin Laptops POST Error]", error);
    return NextResponse.json({ error: "Failed to save laptop in database" }, { status: 500 });
  }
}
