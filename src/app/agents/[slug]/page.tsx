import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Phone,
  Mail,
  Award,
  Globe2,
  Building,
} from "lucide-react";
import { mockAgents, mockProperties } from "@/lib/mock-data";
import { PropertyCard } from "@/components/property/PropertyCard";

interface AgentProfilePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata(props: AgentProfilePageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const agent = mockAgents.find((a) => a.slug === slug);

  if (!agent) {
    return { title: "Agent Not Found | RossyRealestate.com" };
  }

  return {
    title: `${agent.name} - ${agent.role} | RossyRealestate.com`,
    description: agent.bio,
  };
}

export default async function AgentProfilePage(props: AgentProfilePageProps) {
  const { slug } = await props.params;
  const agent = mockAgents.find((a) => a.slug === slug);

  if (!agent) {
    notFound();
  }

  const agentProperties = mockProperties.filter((p) => p.agentId === agent.id);

  return (
    <div className="bg-surface-muted min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-8">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <Link href="/agents" className="hover:text-primary transition">
            Agents
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-primary font-medium">{agent.name}</span>
        </nav>

        {/* Agent Bio Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2E8E5] shadow-card mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Agent Photo */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative aspect-[4/5] w-full max-w-sm rounded-2xl overflow-hidden shadow-elevated border-4 border-surface-muted">
                <Image
                  src={agent.photoUrl}
                  alt={agent.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Agent Narrative */}
            <div className="lg:col-span-8">
              <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-2">
                Senior Real Estate Advisor
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
                {agent.name}
              </h1>
              <p className="text-sm font-semibold text-accent mt-1">
                {agent.role} &bull; License #RE-904821
              </p>

              <div className="mt-6 pt-6 border-t border-[#E2E8E5] space-y-4 text-sm text-brand-text-muted leading-relaxed">
                <p>{agent.bio}</p>
                <p>
                  Recognized among the top 1% of global luxury brokers, specializing in architectural landmark acquisitions, waterfront compounds, and discretionary off-market placements. Serving high-net-worth individuals, institutional funds, and international family offices.
                </p>
              </div>

              {/* Direct Credentials Badges */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-muted border border-[#E2E8E5]">
                  <Award className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-xs font-semibold text-primary">Master Negotiator</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-muted border border-[#E2E8E5]">
                  <Globe2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-xs font-semibold text-primary">Global Syndication</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-muted border border-[#E2E8E5]">
                  <Building className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-xs font-semibold text-primary">Prime Residential &amp; Comms</span>
                </div>
              </div>

              {/* Contact Actions */}
              <div className="mt-8 pt-6 border-t border-[#E2E8E5] flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${agent.phone}`}
                  className="px-6 py-3 rounded-pill bg-primary hover:bg-primary-dark text-white font-semibold text-xs transition shadow-sm flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  <span>Call {agent.phone}</span>
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="px-6 py-3 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-xs transition shadow-sm flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Advisor</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Current Exclusive Listings by Agent */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-1">
                Portfolio
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                Listings Represented by {agent.name}
              </h2>
            </div>
            <span className="text-xs font-semibold text-brand-text-muted">
              {agentProperties.length} Current Properties
            </span>
          </div>

          {agentProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {agentProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 text-center border border-[#E2E8E5]">
              <p className="text-sm text-brand-text-muted">
                Currently managing off-market private placements. Contact directly for private portfolio access.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

