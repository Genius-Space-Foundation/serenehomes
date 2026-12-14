import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, ArrowRight, Sparkles } from "lucide-react";
import { mockAgents } from "@/lib/mock-data";

export function AgentsSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Private Advisors</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              Professional Agents. Real Support.
            </h2>
            <p className="mt-2 text-sm text-brand-text-muted max-w-xl">
              Meet our senior partners providing unrivaled local intelligence, off-market access, and discreet fiduciary advocacy.
            </p>
          </div>

          <Link
            href="/agents"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-pill border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition shadow-sm"
          >
            <span>View All Agents</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Agent Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockAgents.map((agent) => (
            <div
              key={agent.id}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E2E8E5] transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 flex flex-col"
            >
              {/* Agent Photo */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-muted">
                <Image
                  src={agent.photoUrl}
                  alt={agent.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <Link
                    href={`/agents/${agent.slug}`}
                    className="w-full py-2 bg-accent text-primary font-bold text-xs rounded-pill text-center shadow-sm"
                  >
                    View Agent Profile
                  </Link>
                </div>
              </div>

              {/* Agent Info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-primary group-hover:text-accent transition-colors">
                    <Link href={`/agents/${agent.slug}`}>{agent.name}</Link>
                  </h3>
                  <p className="text-xs font-medium text-brand-text-muted mt-0.5">
                    {agent.role}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#E2E8E5] space-y-2">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center gap-2 text-xs text-brand-text hover:text-accent transition-colors font-medium"
                  >
                    <Phone className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                    <span>{agent.phone}</span>
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center gap-2 text-xs text-brand-text-muted hover:text-accent transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                    <span className="truncate">{agent.email}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/agents"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-pill border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition shadow-sm"
          >
            <span>View All Agents</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

