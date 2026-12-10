import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://biztechsolutions.in";

  let laptops: Array<{ slug: string; updatedAt: Date }> = [];
  let brands: Array<{ slug: string }> = [];
  let priceBands: Array<{ slug: string }> = [];
  let blogs: Array<{ slug: string; updatedAt: Date }> = [];

  try {
    [laptops, brands, priceBands, blogs] = await Promise.all([
      prisma.laptop.findMany({
        where: { status: "AVAILABLE" },
        select: { slug: true, updatedAt: true },
      }),
      prisma.brand.findMany({ select: { slug: true } }),
      prisma.priceBand.findMany({ select: { slug: true } }),
      prisma.blog.findMany({ select: { slug: true, updatedAt: true } }),
    ]);
  } catch {
    // Fallback to static routes if database is not connected during build
  }

  const staticRoutes = [
    { route: "", priority: 1.0, freq: "daily" as const },
    { route: "/laptops", priority: 0.95, freq: "daily" as const },
    { route: "/macbook", priority: 0.95, freq: "daily" as const },
    { route: "/gaming", priority: 0.9, freq: "daily" as const },
    { route: "/collections/macbook", priority: 0.9, freq: "daily" as const },
    { route: "/collections/laptops", priority: 0.9, freq: "daily" as const },
    { route: "/collections/gaming-laptops", priority: 0.9, freq: "daily" as const },
    { route: "/collections/refurbished-laptops-under-25000", priority: 0.9, freq: "daily" as const },
    { route: "/bulk-order", priority: 0.9, freq: "weekly" as const },
    { route: "/pages/bulk-order", priority: 0.85, freq: "weekly" as const },
    { route: "/sell-to-us", priority: 0.9, freq: "weekly" as const },
    { route: "/pages/sell-to-us", priority: 0.85, freq: "weekly" as const },
    { route: "/book-demo", priority: 0.85, freq: "weekly" as const },
    { route: "/reviews", priority: 0.8, freq: "daily" as const },
    { route: "/faq", priority: 0.8, freq: "weekly" as const },
    { route: "/blog", priority: 0.8, freq: "daily" as const },
    { route: "/blogs/latest-blogs", priority: 0.8, freq: "daily" as const },
    { route: "/about", priority: 0.7, freq: "monthly" as const },
    { route: "/contact", priority: 0.8, freq: "monthly" as const },
    { route: "/support", priority: 0.7, freq: "monthly" as const },
    { route: "/policies/delivery-information", priority: 0.6, freq: "monthly" as const },
    { route: "/policies/shipping-and-delivery", priority: 0.6, freq: "monthly" as const },
    { route: "/policies/return-and-refund", priority: 0.6, freq: "monthly" as const },
    { route: "/policies/warranty", priority: 0.6, freq: "monthly" as const },
    { route: "/policies/terms-and-conditions", priority: 0.6, freq: "monthly" as const },
    { route: "/policies/privacy", priority: 0.6, freq: "monthly" as const },
  ].map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: new Date(),
    changeFrequency: item.freq,
    priority: item.priority,
  }));

  // Dynamic Product Pages (/products/[slug])
  const productPages = laptops.map((l) => ({
    url: `${baseUrl}/products/${l.slug}`,
    lastModified: l.updatedAt,
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  // Dynamic Brand Category Pages (/brand/[brand])
  const brandPages = brands.map((b) => ({
    url: `${baseUrl}/brand/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  // Dynamic Price Filter Pages (/price/[range])
  const pricePages = priceBands.map((p) => ({
    url: `${baseUrl}/price/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  // Dynamic Blog Posts (/blog/[slug])
  const blogPages = blogs.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: b.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...productPages, ...brandPages, ...pricePages, ...blogPages];
}
