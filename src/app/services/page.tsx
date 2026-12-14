import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  ChevronRight,
  ShoppingBag,
  TrendingUp,
  Key,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Bespoke Real Estate Services | RossyRealestate.com",
  description:
    "Comprehensive real estate solutions: prime acquisitions, high-impact asset dispositions, luxury leasing, and full-spectrum property management.",
};

export default function ServicesPage() {
  const serviceSections = [
    {
      id: "buy",
      icon: ShoppingBag,
      title: "Prime Property Acquisition",
      tagline: "Uncovering Rarity and Securing Generational Assets",
      description:
        "Navigating the acquisition of trophy residential and commercial holdings demands exceptional discretion, architectural analysis, and formidable negotiation acumen.",
      features: [
        "Confidential off-market sourcing & private family office portfolios",
        "Rigorous architectural, structural, and legal title due diligence",
        "Discreet buyer representation and institutional negotiation",
        "Cross-border transaction coordination and sovereign tax structuring",
      ],
      intent: "buy",
    },
    {
      id: "sell",
      icon: TrendingUp,
      title: "High-Impact Asset Disposition",
      tagline: "Global Exposure to Qualified Ultra-High-Net-Worth Buyers",
      description:
        "Selling an exceptional architectural residence requires an editorial presentation, targeted international PR, and vetted private showings.",
      features: [
        "Editorial architectural videography, drone cinematography, and 3D scans",
        "Direct syndication to global private banks and luxury buyer databases",
        "Curated invitation-only previews for qualified investors",
        "Fiduciary representation ensuring highest achievable valuation",
      ],
      intent: "sell",
    },
    {
      id: "rent",
      icon: Key,
      title: "Luxury Leasing & Relocation",
      tagline: "Exclusive Residences for Discerning Temporary & Long-Term Living",
      description:
        "Connecting executives, diplomats, and international families with prestigious fully-serviced penthouses and coastal estates.",
      features: [
        "Curated inventory of fully-furnished prime metropolitan suites",
        "Discreet tenant screening and bespoke lease agreements",
        "Seamless concierge move-in and utility onboarding",
        "Flexible lease tenures tailored to international schedules",
      ],
      intent: "rent",
    },
    {
      id: "management",
      icon: ShieldCheck,
      title: "Estate Stewardship & Asset Management",
      tagline: "Protecting and Elevating the Long-Term Value of Your Property",
      description:
        "A comprehensive asset management program designed for second-home owners and multi-property portfolio holders who demand white-glove stewardship.",
      features: [
        "24/7 technical oversight, smart-home monitoring, and preventative maintenance",
        "Staff management, security coordination, and landscaping stewardship",
        "Transparent financial accounting, vendor auditing, and expense optimization",
        "Periodic architectural condition audits to ensure value appreciation",
      ],
      intent: "call",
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
          <span className="text-primary font-medium">Services</span>
        </nav>

        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Full-Spectrum Solutions</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight leading-tight">
            Comprehensive Real Estate Advisory
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-text-muted font-light leading-relaxed">
            From sourcing off-market architectural masterpieces to orchestrating global sales campaigns and continuous estate stewardship, our specialized divisions deliver uncompromised results.
          </p>
        </div>

        {/* Detailed Service Pillars */}
        <div className="space-y-12 mb-20">
          {serviceSections.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                id={srv.id}
                className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2E8E5] shadow-card scroll-mt-28"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-accent uppercase tracking-widest block">
                          Pillar 0{idx + 1}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                          {srv.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-accent mb-3">
                      {srv.tagline}
                    </p>

                    <p className="text-sm text-brand-text-muted leading-relaxed mb-6">
                      {srv.description}
                    </p>

                    <div className="space-y-3">
                      {srv.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-brand-text">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-surface-muted rounded-2xl p-6 sm:p-8 border border-[#E2E8E5] flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-primary mb-2">
                        Initiate a Private Advisory Request
                      </h3>
                      <p className="text-xs text-brand-text-muted mb-6 leading-relaxed">
                        Speak directly with a dedicated division director to review tailored strategies for your property requirements.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <Link
                        href={`/contact?intent=${srv.intent}`}
                        className="w-full py-3 px-6 rounded-pill bg-primary hover:bg-primary-dark text-white font-semibold text-xs tracking-wider uppercase transition shadow-sm flex items-center justify-center gap-2"
                      >
                        <span>Request Service Consultation</span>
                        <ArrowRight className="w-4 h-4 text-accent" />
                      </Link>

                      <Link
                        href="/contact?intent=call"
                        className="w-full py-3 px-6 rounded-pill bg-white hover:bg-gray-100 text-brand-text font-semibold text-xs tracking-wider uppercase border border-[#E2E8E5] transition flex items-center justify-center gap-2"
                      >
                        <PhoneCall className="w-4 h-4 text-accent" />
                        <span>Schedule Advisory Call</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

