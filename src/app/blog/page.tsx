import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Clock, ArrowRight, BookOpen } from "lucide-react";

export const metadata = {
  title: "Blog & Tech Guides | Refurbished Laptops India",
  description: "Read expert buying guides, ThinkPad vs EliteBook comparisons, battery health tips, and laptop hardware advice from Neoatom Biztech Solutions.",
};

export default async function BlogIndexPage() {
  const blogs = await prisma.blog.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Knowledge Base & Guides
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-1 tracking-tight">
          Refurbished Laptop Buying & Care Guides
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Unbiased insights written by our Nehru Place technical team to help you make informed hardware decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <article
            key={blog.id}
            className="group rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-card hover:border-primary/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{blog.readingTimeMinutes} min read</span>
                  <span>•</span>
                  <span>{new Date(blog.publishedAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</span>
                </div>

                <Link href={`/blog/${blog.slug}`}>
                  <h2 className="font-bold text-base text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary transition-colors">
                    {blog.title}
                  </h2>
                </Link>

                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {blog.excerpt}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link
                href={`/blog/${blog.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
