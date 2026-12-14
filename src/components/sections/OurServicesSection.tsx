import React from "react";
import Link from "next/link";
import {
  ShoppingBag,
  TrendingUp,
  Key,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function OurServicesSection() {
  const services = [
    {
      icon: ShoppingBag,
      title: "Buy a Property",
      description:
        "Bespoke acquisition advisory, private off-market sourcing, and expert contract negotiation for trophy estates.",
      href: "/services#buy",
      tag: "Acquisition",
    },
    {
      icon: TrendingUp,
      title: "Sell Your Estate",
      description:
        "High-impact global marketing, elite architectural media, and direct exposure to qualified institutional & private buyers.",
      href: "/services#sell",
      tag: "Disposition",
    },
    {
      icon: Key,
      title: "Luxury Leasing",
      description:
        "Curated high-end residences and executive penthouses available for discerning long-term and seasonal leasing.",
      href: "/services#rent",
      tag: "Leasing",
    },
    {
      icon: ShieldCheck,
      title: "Property Management",
      description:
        "Full-spectrum estate stewardship, 24/7 technical oversight, tenant governance, and asset appreciation optimization.",
      href: "/services#management",
      tag: "Management",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-surface-muted border-b border-[#E2E8E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              End-to-End Real Estate Excellence
            </h2>
            <p className="mt-2 text-sm text-brand-text-muted max-w-xl">
              From initial private consultation to post-closing asset stewardship, our full suite of services caters to every stage of your property journey.
            </p>
          </div>

          <Link
            href="/services"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition shadow-sm"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </Link>
        </div>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-7 border border-[#E2E8E5] transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-primary transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-accent bg-accent/10 px-2.5 py-1 rounded-pill">
                      {srv.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-primary tracking-tight group-hover:text-accent transition-colors">
                    {srv.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-brand-text-muted leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#E2E8E5]/60 flex items-center justify-between">
                  <Link
                    href={srv.href}
                    className="text-xs font-bold text-primary group-hover:text-accent transition-colors flex items-center gap-1.5"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile CTA */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/services"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-pill bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition shadow-sm"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </Link>
        </div>
      </div>
    </section>
  );
}

