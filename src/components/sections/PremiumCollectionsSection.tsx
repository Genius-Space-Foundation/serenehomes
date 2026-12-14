import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Building2, Trees, Landmark, Castle } from "lucide-react";

export function PremiumCollectionsSection() {
  const collections = [
    {
      icon: Castle,
      title: "Luxury Villas",
      count: "140+ Properties",
      href: "/properties?category=VILLA",
      description: "Contemporary coastal sanctuaries and architectural private compounds.",
    },
    {
      icon: Landmark,
      title: "Modern Penthouses",
      count: "85+ Properties",
      href: "/properties?category=APARTMENT",
      description: "Crown jewel triplexes with 360-degree skyline and park vistas.",
    },
    {
      icon: Building2,
      title: "Commercial Spaces",
      count: "50+ Properties",
      href: "/properties?category=COMMERCIAL",
      description: "Class-A institutional assets, flagship boutiques, and corporate suites.",
    },
    {
      icon: Trees,
      title: "Land & Plots",
      count: "35+ Properties",
      href: "/properties?category=LAND",
      description: "Expansive private vineyard acreage and prime oceanfront development land.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dark Green Big Feature Card */}
        <div className="bg-primary rounded-3xl p-8 sm:p-12 lg:p-16 text-white border border-[#082B21] shadow-elevated relative overflow-hidden">
          {/* Subtle glow background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center relative z-10">
            {/* Left Column: Details & 4 Collections */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Premium Collections</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Designed for Rare, Elevated Living
              </h2>

              <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                Discover curated portfolios organized by architectural typology, geographic distinction, and lifestyle preferences.
              </p>

              {/* 4 Collection Items */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {collections.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={idx}
                      href={item.href}
                      className="group/item p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/40 hover:bg-white/10 transition-all block"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className="w-5 h-5 text-accent" />
                        <span className="text-[10px] font-semibold text-accent/90 uppercase tracking-wider">
                          {item.count}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover/item:text-accent transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11px] text-white/60 line-clamp-2">
                        {item.description}
                      </p>
                    </Link>
                  );
                })}
              </div>

              {/* View All Collections Button */}
              <div className="mt-10">
                <Link
                  href="/properties"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-sm transition shadow-card active:scale-95"
                >
                  <span>View All Collections</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Photo Collage with "Premium Living" badge */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-2 gap-4">
                {/* Large Main Photo */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-white/15 shadow-elevated">
                  <Image
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
                    alt="Luxury waterfront villa collage main"
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                </div>

                {/* Right Stack of 2 Photos */}
                <div className="flex flex-col gap-4">
                  <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-white/15 shadow-elevated">
                    <Image
                      src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
                      alt="Modern luxury penthouse terrace collage"
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-white/15 shadow-elevated">
                    <Image
                      src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80"
                      alt="Kumasi heritage manor collage"
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Floating "Premium Living" Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-6 z-20 inline-flex items-center gap-2.5 px-6 py-3 rounded-pill bg-[#082B21] border border-accent/40 text-white shadow-2xl backdrop-blur-md">
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                <span className="text-xs font-bold tracking-wider uppercase text-accent">
                  Premium Living
                </span>
                <span className="text-xs text-white/80">· Worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

