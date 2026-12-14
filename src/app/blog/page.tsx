import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, ChevronRight, Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { mockPosts } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Real Estate Market Insights & Architectural Trends | RossyRealestate.com",
  description:
    "Expert perspectives on prime global luxury residential markets, capital allocation, and modern architectural innovations.",
};

interface BlogPageProps {
  searchParams: Promise<{
    category?: string;
  }>;
}

export default async function BlogPage(props: BlogPageProps) {
  const searchParams = await props.searchParams;
  const currentCategory = searchParams.category || "ALL";

  const categories = ["ALL", "Market Trends", "Architecture", "Investment"];

  const filteredPosts =
    currentCategory === "ALL"
      ? mockPosts
      : mockPosts.filter((p) => p.category.toLowerCase() === currentCategory.toLowerCase());

  const featuredPost = mockPosts[0];

  return (
    <div className="bg-surface-muted min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-6">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-primary font-medium">Market Insights</span>
        </nav>

        {/* Page Title */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Market Intelligence &amp; Perspective</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
            Real Estate Insights &amp; Advisory
          </h1>
          <p className="mt-3 text-sm sm:text-base text-brand-text-muted leading-relaxed">
            Delivering data-driven macroeconomic analysis, architectural breakthroughs, and high-value asset strategies for private wealth holders.
          </p>
        </div>

        {/* Featured Hero Article */}
        <div className="bg-white rounded-3xl overflow-hidden border border-[#E2E8E5] shadow-card mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
              <Image
                src={featuredPost.coverUrl}
                alt={featuredPost.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute top-6 left-6 z-10 px-4 py-1.5 rounded-pill bg-primary/95 text-accent text-xs font-bold uppercase tracking-wider shadow-sm">
                Featured Analysis
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs text-brand-text-muted mb-3">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    <span>{featuredPost.publishedAt as string}</span>
                  </div>
                  <span>&bull;</span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-accent" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight leading-snug hover:text-accent transition-colors">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="mt-4 text-sm text-brand-text-muted leading-relaxed line-clamp-4">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E8E5]">
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider transition shadow-sm"
                >
                  <span>Read Full Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isActive = currentCategory.toLowerCase() === cat.toLowerCase();
            return (
              <Link
                key={cat}
                href={cat === "ALL" ? "/blog" : `/blog?category=${cat}`}
                className={`px-5 py-2.5 rounded-pill text-xs font-semibold whitespace-nowrap transition-all shadow-sm ${
                  isActive
                    ? "bg-primary text-accent shadow-card"
                    : "bg-white text-brand-text hover:bg-gray-100 border border-[#E2E8E5]"
                }`}
              >
                {cat === "ALL" ? "All Insights" : cat}
              </Link>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E2E8E5] transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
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

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-brand-text-muted mb-3">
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

                  <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-2.5 text-xs text-brand-text-muted line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-primary group-hover:text-accent transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Full Article</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

