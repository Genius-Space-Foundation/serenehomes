import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Calendar, Clock, ArrowLeft, Share2, Bookmark } from "lucide-react";
import { mockPosts } from "@/lib/mock-data";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata(props: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const post = mockPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Article Not Found | RossyRealestate.com" };
  }

  return {
    title: `${post.title} | RossyRealestate.com Insights`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverUrl, alt: post.title }],
    },
  };
}

export default async function BlogPostPage(props: BlogPostPageProps) {
  const { slug } = await props.params;
  const post = mockPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = mockPosts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <article className="bg-surface-muted min-h-screen py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-8">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <Link href="/blog" className="hover:text-primary transition">
            Insights
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-primary font-medium truncate max-w-xs">{post.title}</span>
        </nav>

        {/* Article Header Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2E8E5] shadow-card mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3.5 py-1 rounded-pill bg-accent/20 text-primary text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-brand-text-muted">
              <Calendar className="w-3.5 h-3.5 text-accent" />
              <span>{post.publishedAt as string}</span>
            </div>
            <span className="text-gray-300">&bull;</span>
            <div className="flex items-center gap-1.5 text-xs text-brand-text-muted">
              <Clock className="w-3.5 h-3.5 text-accent" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-brand-text-muted leading-relaxed font-light">
            {post.excerpt}
          </p>

          <div className="mt-8 pt-6 border-t border-[#E2E8E5] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary text-accent font-bold text-xs flex items-center justify-center">
                RE
              </div>
              <div>
                <span className="text-xs font-bold text-primary block">
                  RossyRealestate.com Global Research Desk
                </span>
                <span className="text-[11px] text-brand-text-muted">
                  Senior Strategic Intelligence Group
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Share article"
                className="p-2 rounded-full bg-surface-muted text-brand-text hover:text-accent transition"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Bookmark article"
                className="p-2 rounded-full bg-surface-muted text-brand-text hover:text-accent transition"
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Cover Image */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-elevated border border-[#E2E8E5] mb-12">
          <Image
            src={post.coverUrl}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
          />
        </div>

        {/* Main Article Content */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2E8E5] shadow-card space-y-6 text-brand-text leading-relaxed text-sm sm:text-base">
          <p className="font-medium text-primary text-lg leading-relaxed">
            As global capital markets recalibrate, the ultra-prime residential and trophy architectural sector continues to establish new benchmarks for resilience, discreet wealth preservation, and lifestyle enhancement.
          </p>

          <h2 className="text-2xl font-bold text-primary tracking-tight pt-4">
            1. The Flight to Sovereign Architectural Integrity
          </h2>
          <p className="text-brand-text-muted">
            High-net-worth buyers are prioritizing properties that marry aesthetic permanence with self-sustaining operational independence. Modern trophy homes are no longer merely retreats; they are integrated sanctuaries complete with sovereign solar arrays, subterranean filtration systems, and bespoke biometric security architecture.
          </p>

          {/* Quote Callout */}
          <div className="my-8 p-6 rounded-2xl bg-[#082B21] text-white border-l-4 border-accent">
            <p className="text-sm sm:text-base italic font-serif">
              &ldquo;In ultra-prime real estate, architectural rarity is the ultimate hedge. When a residence cannot be duplicated, its value transcends macroeconomic cycles.&rdquo;
            </p>
            <span className="block text-xs font-bold text-accent mt-2 uppercase tracking-wider">
              &mdash; Kwame Mensah, Senior Luxury Specialist
            </span>
          </div>

          <h2 className="text-2xl font-bold text-primary tracking-tight pt-4">
            2. Strategic Geographies and Off-Market Capital Flows
          </h2>
          <p className="text-brand-text-muted">
            The traditional boundaries of prime luxury markets have expanded. While East Legon, Kumasi, Airport Residential, and Cantonments retain iconic standing, emerging enclaves in Trasacco Valley, Takoradi, and Cape Coast are seeing sustained year-round demand from family offices seeking multi-generational security and coastal lifestyle appeal.
          </p>

          <h2 className="text-2xl font-bold text-primary tracking-tight pt-4">
            3. Summary &amp; Advisory Implications
          </h2>
          <p className="text-brand-text-muted">
            For institutional investors and private collectors alike, timing and off-market access remain decisive. Engaging specialized senior advisory before assets reach public syndication provides a critical strategic edge.
          </p>

          <div className="mt-10 pt-8 border-t border-[#E2E8E5] flex items-center justify-between">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-accent transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Insights</span>
            </Link>

            <Link
              href="/contact?intent=call"
              className="px-6 py-2.5 rounded-pill bg-accent hover:bg-accent-hover text-primary text-xs font-bold uppercase tracking-wider transition shadow-sm"
            >
              Speak with a Senior Advisor
            </Link>
          </div>
        </div>

        {/* Related Insights */}
        {relatedPosts.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl font-bold text-primary mb-6">
              Related Strategic Briefings
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="group p-5 rounded-2xl bg-white border border-[#E2E8E5] shadow-sm hover:shadow-card transition flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
                      {rel.category}
                    </span>
                    <h4 className="text-sm font-bold text-primary group-hover:text-accent transition-colors mt-1">
                      {rel.title}
                    </h4>
                  </div>
                  <span className="text-xs text-brand-text-muted mt-3">
                    {rel.readTime}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

