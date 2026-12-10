import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Clock, User, Calendar, ArrowLeft, Share2 } from "lucide-react";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const blog = await prisma.blog.findUnique({
    where: { slug: params.slug },
  });

  if (!blog) return { title: "Article Not Found" };

  return {
    title: blog.seoTitle || blog.title,
    description: blog.seoDescription || blog.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const blog = await prisma.blog.findUnique({
    where: { slug: params.slug },
  });

  if (!blog) {
    notFound();
  }

  // Schema.org BlogPosting JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    image: [blog.coverImage],
    datePublished: blog.publishedAt.toISOString(),
    dateModified: blog.updatedAt.toISOString(),
    author: {
      "@type": "Organization",
      name: blog.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Neoatom Biztech Solutions Private Limited",
      logo: {
        "@type": "ImageObject",
        url: "https://neoatom.in/og-image.jpg",
      },
    },
    description: blog.excerpt,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Articles</span>
        </Link>

        {/* Title & Metadata */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          {blog.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-semibold">
            <User className="w-3.5 h-3.5 text-primary" /> {blog.author}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(blog.publishedAt).toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" })}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {blog.readingTimeMinutes} min read
          </span>
        </div>

        {/* Featured Cover */}
        <div className="my-8 rounded-3xl overflow-hidden aspect-[16/9] shadow-lg border border-slate-200 dark:border-slate-800">
          <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        {/* Rich Content Article */}
        <article className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line">
          {blog.content}
        </article>

        {/* CTA Box at Bottom */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Ready to Upgrade to a Certified Refurbished Laptop?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              All devices come with a 7-day replacement guarantee & up to 12 months hardware warranty.
            </p>
          </div>
          <Link
            href="/laptops"
            className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold shrink-0 transition-colors shadow-md"
          >
            Explore Laptops
          </Link>
        </div>
      </div>
    </>
  );
}
