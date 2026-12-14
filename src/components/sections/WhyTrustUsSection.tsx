import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  LayoutGrid,
  FileCheck2,
  Network,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function WhyTrustUsSection() {
  const features = [
    {
      icon: Compass,
      title: "Expert Guidance",
      description:
        "Dedicated senior advisors with deep architectural acumen and proven transaction mastery.",
    },
    {
      icon: LayoutGrid,
      title: "Wide Selection",
      description:
        "Unrivaled access to prime public listings as well as highly discreet off-market portfolios.",
    },
    {
      icon: FileCheck2,
      title: "Transparent Process",
      description:
        "Fiduciary transparency, audited title records, and streamlined institutional legal closing.",
    },
    {
      icon: Network,
      title: "Global Network",
      description:
        "Deep cross-border syndication with private wealth offices across premier international financial capitals.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#082B21] text-white overflow-hidden relative">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual with Curved Photo */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] rounded-[140px_32px_32px_32px] overflow-hidden shadow-2xl border-4 border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
                alt="Architectural luxury interior"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />

              {/* Floating trust stat badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-primary/95 backdrop-blur-md rounded-2xl p-4 border border-accent/30 shadow-elevated">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent font-bold text-lg">
                    99%
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-accent block">Client Satisfaction</span>
                    <p className="text-xs text-white/80">Over $3.5B+ in closed premier transactions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Why Trust Us Content */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Why Trust Us</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              A Legacy of Discretion, Mastery &amp; Distinction
            </h2>

            <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-xl">
              We redefine real estate advisory by pairing architectural connoisseurship with uncompromised integrity. Whether buying, selling, or investing, our fiduciary commitment safeguards your vision.
            </p>

            {/* 4 Feature Items */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/40 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center text-accent mb-3">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-base font-bold text-white tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-white/70 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Learn More Button */}
            <div className="mt-10">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-sm transition shadow-card active:scale-95"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

