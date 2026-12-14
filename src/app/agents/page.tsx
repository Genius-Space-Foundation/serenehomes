import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, ChevronRight, Phone, Mail, ArrowUpRight, Award } from "lucide-react";
import { mockAgents, mockProperties } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Private Advisors & Luxury Real Estate Agents | RossyRealestate.com",
  description:
    "Connect with our discreet, top-tier property specialists and architectural advisors worldwide.",
};

export default function AgentsPage() {
  return (
    <div className="bg-surface-muted min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-6">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-primary font-medium">Agents</span>
        </nav>

        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Private Advisory Network</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
            Trusted Advisors for Discerning Clientele
          </h1>
          <p className="mt-3 text-sm sm:text-base text-brand-text-muted leading-relaxed">
            Our managing partners and senior advisors bring decades of international fiduciary excellence, confidential transaction execution, and unrivaled market access.
          </p>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockAgents.map((agent) => {
            const activeListingsCount = mockProperties.filter(
              (p) => p.agentId === agent.id
            ).length;

            return (
              <div
                key={agent.id}
                className="group bg-white rounded-3xl overflow-hidden border border-[#E2E8E5] transition-all duration-300 hover:shadow-elevated hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-muted">
                    <Image
                      src={agent.photoUrl}
                      alt={agent.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Active listings badge */}
                    <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-pill bg-primary/90 backdrop-blur-sm text-accent text-[11px] font-bold shadow-sm">
                      {activeListingsCount} Active {activeListingsCount === 1 ? "Listing" : "Listings"}
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <Link
                        href={`/agents/${agent.slug}`}
                        className="w-full py-2.5 bg-accent text-primary font-bold text-xs rounded-pill text-center shadow-card flex items-center justify-center gap-1.5"
                      >
                        <span>View Full Profile</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6">
                    <h2 className="text-lg font-bold text-primary group-hover:text-accent transition-colors">
                      <Link href={`/agents/${agent.slug}`}>{agent.name}</Link>
                    </h2>
                    <p className="text-xs font-semibold text-accent mt-0.5">
                      {agent.role}
                    </p>
                    <p className="mt-3 text-xs text-brand-text-muted line-clamp-2 leading-relaxed">
                      {agent.bio}
                    </p>
                  </div>
                </div>

                {/* Footer Contact Actions */}
                <div className="p-6 pt-0 border-t border-[#E2E8E5] mt-4 pt-4 space-y-2">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center gap-2 text-xs font-medium text-brand-text hover:text-accent transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                    <span>{agent.phone}</span>
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center gap-2 text-xs font-medium text-brand-text-muted hover:text-accent transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                    <span className="truncate">{agent.email}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Representation Notice */}
        <div className="mt-16 bg-[#082B21] rounded-3xl p-8 sm:p-10 text-white border border-accent/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Discreet Fiduciary Representation</h3>
              <p className="text-xs text-white/70 mt-1 max-w-xl">
                Looking for confidential acquisitions or representing private family trust assets? Our senior partners operate under strict non-disclosure agreements.
              </p>
            </div>
          </div>
          <Link
            href="/contact?intent=call"
            className="px-6 py-3 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider transition whitespace-nowrap shadow-sm"
          >
            Request Private Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}

