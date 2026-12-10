import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: { publishedAt: "desc" },
    });

    const formatted = blogs.map((b) => ({
      id: b.id,
      title: b.title,
      slug: b.slug,
      category: b.tags?.split(",")[0]?.trim() || "Buying Guide",
      excerpt: b.excerpt,
      content: b.content,
      featuredImage: b.coverImage,
      isPublished: b.published,
      publishedAt: new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(b.publishedAt)),
      views: 1200,
    }));

    return NextResponse.json({ success: true, blogs: formatted });
  } catch (error: any) {
    console.error("[Admin Blogs GET Error]", error);
    return NextResponse.json({ success: false, blogs: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, title, slug, excerpt, content, featuredImage, isPublished, category } = body;

    const blogSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    if (id && id.length > 10) {
      // Update existing
      const updated = await prisma.blog.update({
        where: { id },
        data: {
          title,
          slug: blogSlug,
          excerpt: excerpt || title,
          content: content || excerpt || title,
          coverImage: featuredImage || "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600",
          published: Boolean(isPublished),
          tags: category || "Buying Guide",
        },
      });
      return NextResponse.json({ success: true, blog: updated });
    } else {
      // Create new
      const created = await prisma.blog.create({
        data: {
          title,
          slug: `${blogSlug}-${Date.now().toString().slice(-4)}`,
          excerpt: excerpt || title,
          content: content || excerpt || title,
          coverImage: featuredImage || "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600",
          published: isPublished !== false,
          tags: category || "Buying Guide",
        },
      });
      return NextResponse.json({ success: true, blog: created });
    }
  } catch (error: any) {
    console.error("[Admin Blogs POST Error]", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });

    await prisma.blog.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "Blog post deleted" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
