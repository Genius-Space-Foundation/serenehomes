import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Schedule a Call | RossyRealestate.com",
  description:
    "Direct contact with our managing directors and private advisory desks in Accra, Kumasi, and Takoradi.",
};

export default function ContactPage() {
  return (
    <div className="bg-surface-muted min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-8">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-primary font-medium">Contact &amp; Schedule</span>
        </nav>

        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Private Client Desk</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight leading-tight">
            Initiate a Confidential Dialogue
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-text-muted font-light leading-relaxed">
            Whether you are evaluating a prime acquisition, scheduling an off-market showing, or seeking fiduciary guidance on estate divestment, our senior partners are at your service.
          </p>
        </div>

        {/* Main Grid: Form vs Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Interactive Form */}
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="h-96 bg-white rounded-3xl animate-pulse" />}>
              <ContactForm />
            </Suspense>
          </div>

          {/* Right Column: Office Locations & Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
            {/* Headquarters Card */}
            <div className="bg-[#082B21] text-white rounded-3xl p-8 border border-accent/20 shadow-elevated">
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent block mb-3">
                Global Headquarters
              </span>
              <h3 className="text-xl font-bold text-white mb-6">
                Accra &bull; Kumasi &bull; Takoradi
              </h3>

              <div className="space-y-5 text-xs sm:text-sm text-white/80">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Accra Flagship</span>
                    <p className="text-white/70">12 Independence Avenue, East Legon, Accra, Ghana</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Kumasi Office</span>
                    <p className="text-white/70">24 Royal Crescent, Ahodwo, Kumasi, Ashanti Region</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Direct Telephone</span>
                    <a href="tel:+233302747325" className="hover:text-accent transition">
                      +233 (0) 30 274 7325
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Confidential Inquiries</span>
                    <a href="mailto:advisory@rossyrealestate.com" className="hover:text-accent transition">
                      advisory@rossyrealestate.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Private Client Hours</span>
                    <p className="text-white/70">24/7 dedicated coverage for active transaction principals.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Fiduciary Commitment Badge */}
            <div className="bg-white rounded-2xl p-6 border border-[#E2E8E5] shadow-card">
              <div className="flex items-center gap-3.5 mb-2">
                <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center text-accent flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-primary">
                  Non-Disclosure Guaranteed
                </h4>
              </div>
              <p className="text-xs text-brand-text-muted leading-relaxed">
                We safeguard private client transactions with encrypted correspondence and fiduciary non-disclosure protocols from first contact through post-closing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

