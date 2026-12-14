import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Building2,
  Award,
  Globe2,
  TrendingUp,
  FileCheck,
} from "lucide-react";
import { SellPropertyForm } from "@/components/forms/SellPropertyForm";

export const metadata: Metadata = {
  title: "Sell or List Your Luxury Property | RossyRealestate.com",
  description:
    "Confidential valuation, bespoke marketing, and global representation for prime residential estates, penthouses, and commercial holdings in Ghana.",
  openGraph: {
    title: "Sell or List Your Luxury Property | RossyRealestate.com",
    description:
      "Exclusive representation for high-value properties across Accra, Kumasi, and Takoradi. Connect with vetted global buyers.",
  },
};

export default function SellPage() {
  const pillars = [
    {
      icon: Award,
      title: "Targeted Global Reach",
      description: "Direct syndication to our verified network of high-net-worth investors, family offices, and diplomatic corps.",
    },
    {
      icon: ShieldCheck,
      title: "Title & Legal Diligence",
      description: "In-house legal advisory ensuring smooth title clearance at the Lands Commission for confident transactions.",
    },
    {
      icon: TrendingUp,
      title: "Accurate Market Appraisal",
      description: "Data-driven comparative market analyses reflecting current transaction benchmarks in East Legon, Cantonments, and Airport.",
    },
    {
      icon: FileCheck,
      title: "Discreet Off-Market Option",
      description: "Private client marketing protocols where sensitive properties are shown only under strict non-disclosure agreements.",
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
          <span className="text-primary font-medium">Sell or List Property</span>
        </nav>

        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Owners &amp; Landlords</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight leading-tight">
            Distinguished Representation for Your Architectural Asset
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-text-muted font-light leading-relaxed">
            Whether positioning a legacy family compound, prime development acreage, or a luxury rental asset, our senior partners ensure optimal valuation, maximum liquidity, and complete transaction privacy.
          </p>
        </div>

        {/* Value Proposition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#E2E8E5] shadow-xs hover:shadow-card transition"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-accent mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-primary mb-2">{p.title}</h3>
                <p className="text-xs text-brand-text-muted leading-relaxed">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Main Grid: Form vs Trust Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Intake Form */}
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="h-96 bg-white rounded-3xl animate-pulse" />}>
              <SellPropertyForm />
            </Suspense>
          </div>

          {/* Right Column: Advisory & Track Record */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-primary text-white rounded-3xl p-8 border border-accent/20 shadow-elevated">
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent block mb-2">
                Advisory Standards
              </span>
              <h3 className="text-xl font-bold text-white mb-4">
                The Rossy Standard
              </h3>
              <p className="text-xs text-white/80 leading-relaxed mb-6">
                Every property represented by RossyRealestate undergoes rigorous architectural curation and document verification, establishing unrivaled buyer confidence from day one.
              </p>

              <div className="space-y-4 border-t border-primary-dark pt-6 text-xs text-white/80">
                <div className="flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Comprehensive architectural asset packaging</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe2 className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Direct reach across Europe, Americas &amp; Gulf diaspora</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Fiduciary oversight by senior managing partners</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#E2E8E5] shadow-card">
              <h4 className="text-sm font-bold text-primary mb-2">
                Prefer a Confidential Discussion First?
              </h4>
              <p className="text-xs text-brand-text-muted leading-relaxed mb-4">
                Speak directly with our managing partner regarding off-market acquisitions and divestments.
              </p>
              <a
                href="tel:+233302747325"
                className="inline-flex items-center gap-2 text-xs font-bold text-accent hover:underline"
              >
                <span>Call +233 (0) 30 274 7325</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
