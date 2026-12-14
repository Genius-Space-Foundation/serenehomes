import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Clock, Calendar } from "lucide-react";
import { mockPosts } from "@/lib/mock-data";

export function InsightsSection() {
  return (
    <section className="py-20 lg:py-28 bg-surface-muted border-b border-[#E2E8E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Market Intelligence</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              Real Estate Insights &amp; Tips
            </h2>
            <p className="mt-2 text-sm text-brand-text-muted max-w-xl">
              Perspectives on global prime markets, architectural innovation, and wealth preservation strategies.
            </p>
          </div>

          <Link
            href="/blog"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition shadow-sm"
          >
            <span>View All Blogs</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </Link>
        </div>

        {/* 3 Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E2E8E5] transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                {/* Cover Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
                  <Image
                    src={post.coverUrl}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-pill bg-primary/90 backdrop-blur-sm text-accent text-[11px] font-bold uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta: Date & Read Time */}
                  <div className="flex items-center gap-4 text-xs text-brand-text-muted mb-3">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      <span>{post.publishedAt as string}</span>
                    </div>
                    <span>&bull;</span>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-accent" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="mt-2.5 text-xs text-brand-text-muted line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read More Footer */}
              <div className="px-6 pb-6 pt-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-primary group-hover:text-accent transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/blog"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-pill bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition shadow-sm"
          >
            <span>View All Blogs</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </Link>
        </div>
      </div>
    </section>
  );
}

