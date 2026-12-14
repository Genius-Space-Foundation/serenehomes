import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Compass,
  Award,
  Globe2,
  ArrowRight,
} from "lucide-react";
import { mockAgents } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "About Us | Luxury Homes. Better Lives. | RossyRealestate.com",
  description:
    "Learn about our heritage, fiduciary principles, and global network dedicated to curating the world's most distinctive architectural properties.",
};

export default function AboutPage() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Absolute Discretion",
      description:
        "We uphold uncompromising confidentiality, safeguarding private client identities and wealth structures across every transaction.",
    },
    {
      icon: Compass,
      title: "Architectural Acumen",
      description:
        "Every listing is evaluated by architectural historians and structural experts to verify provenance, engineering, and long-term rarity.",
    },
    {
      icon: Award,
      title: "Fiduciary Integrity",
      description:
        "We act as devoted fiduciaries, delivering audited valuations, transparent negotiations, and institutional-grade legal closing.",
    },
    {
      icon: Globe2,
      title: "Global Connectivity",
      description:
        "Direct syndication across 45+ premier worldwide capitals connects our clients to exclusive off-market buyers and sellers.",
    },
  ];

  return (
    <div className="bg-surface-muted min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-8">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-primary font-medium">About Us</span>
        </nav>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Heritage &amp; Vision</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight leading-tight">
              Curating Extraordinary Properties for Better Lives
            </h1>
            <p className="mt-6 text-base sm:text-lg text-brand-text-muted font-light leading-relaxed">
              Founded on the belief that a home is the cornerstone of generational legacy, RossyRealestate.com connects discerning buyers, developers, and investors with the planet&apos;s most distinctive architectural sanctuaries.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Link
                href="/properties"
                className="px-8 py-3.5 rounded-pill bg-primary hover:bg-primary-dark text-white font-semibold text-xs uppercase tracking-wider transition shadow-sm"
              >
                Explore Listings
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-pill bg-white hover:bg-gray-100 text-brand-text font-semibold text-xs uppercase tracking-wider border border-[#E2E8E5] transition"
              >
                Contact Advisory
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full aspect-[4/5] rounded-[32px_140px_32px_32px] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury estate architecture"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-elevated border border-white">
                <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">
                  Global Fiduciary Excellence
                </span>
                <p className="text-sm font-bold text-primary">Over $3.5B+ in Closed Trophy Transactions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <div className="bg-white rounded-2xl p-6 sm:p-8 text-center border border-[#E2E8E5] shadow-card">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary block tracking-tight">
              $3.5B+
            </span>
            <span className="text-xs font-semibold text-brand-text-muted mt-1 block">
              Closed Volume
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 text-center border border-[#E2E8E5] shadow-card">
            <span className="text-3xl sm:text-4xl font-extrabold text-accent block tracking-tight">
              45+
            </span>
            <span className="text-xs font-semibold text-brand-text-muted mt-1 block">
              International Markets
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 text-center border border-[#E2E8E5] shadow-card">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary block tracking-tight">
              99%
            </span>
            <span className="text-xs font-semibold text-brand-text-muted mt-1 block">
              Client Satisfaction
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 text-center border border-[#E2E8E5] shadow-card">
            <span className="text-3xl sm:text-4xl font-extrabold text-accent block tracking-tight">
              2,500+
            </span>
            <span className="text-xs font-semibold text-brand-text-muted mt-1 block">
              Verified Trophy Properties
            </span>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-2">
              Our Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
              The Tenets That Guide Every Transaction
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-[#E2E8E5] shadow-sm hover:shadow-card transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-primary mb-2">
                    {val.title}
                  </h3>
                  <p className="text-xs text-brand-text-muted leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Senior Advisory Leadership */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-1">
                Leadership
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                Our Senior Managing Partners
              </h2>
            </div>
            <Link
              href="/agents"
              className="text-xs font-bold text-primary hover:text-accent transition flex items-center gap-1"
            >
              <span>View All Advisors</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockAgents.map((agent) => (
              <div
                key={agent.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#E2E8E5] shadow-sm hover:shadow-card transition"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-surface-muted">
                  <Image
                    src={agent.photoUrl}
                    alt={agent.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-base font-bold text-primary">
                    <Link href={`/agents/${agent.slug}`} className="hover:text-accent transition">
                      {agent.name}
                    </Link>
                  </h3>
                  <p className="text-xs font-medium text-accent mt-0.5">{agent.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
