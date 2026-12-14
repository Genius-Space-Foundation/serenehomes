import React from "react";
import { CheckCircle2, UserCheck, ShieldCheck, Globe2 } from "lucide-react";

export function TrustRowSection() {
  const trustItems = [
    {
      icon: CheckCircle2,
      title: "Verified Listings",
      description: "Every residence is rigorously vetted, legally verified, and architecturally authenticated.",
    },
    {
      icon: UserCheck,
      title: "Trusted Agents",
      description: "Advised by top-tier luxury specialists with discreet, multi-decade market mastery.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Deals",
      description: "End-to-end confidentiality, institutional security, and seamless fiduciary execution.",
    },
    {
      icon: Globe2,
      title: "Global Reach",
      description: "Direct connectivity to ultra-high-net-worth buyers across 45+ premier worldwide capitals.",
    },
  ];

  return (
    <section className="bg-surface-muted py-12 border-b border-[#E2E8E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-xl bg-white border border-[#E2E8E5]/70 shadow-sm transition hover:shadow-card hover:-translate-y-0.5"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-primary tracking-tight">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-brand-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

