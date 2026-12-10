import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, BookOpen } from "lucide-react";

export interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  readingTimeMinutes: number;
  publishedAt: string | Date;
}

export function LatestBlogs({ blogs }: { blogs: BlogItem[] }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Knowledge Hub
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
            Latest Laptop Guides & Buying Tips
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Expert insights on refurbished hardware, benchmark comparisons, and maintenance advice.
          </p>
        </div>

        <Link
          href="/blog"
          className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          <span>View All Articles</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogs.slice(0, 3).map((blog) => (
          <article
            key={blog.id}
            className="group rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-card hover:border-primary/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{blog.readingTimeMinutes} min read</span>
                </div>

                <Link href={`/blog/${blog.slug}`}>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary transition-colors">
                    {blog.title}
                  </h3>
                </Link>

                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {blog.excerpt}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <Link
                href={`/blog/${blog.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
