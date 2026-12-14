import React from "react";
import Link from "next/link";
import { Phone, Mail, Calendar, ArrowRight, Sparkles, MapPin } from "lucide-react";

export function CtaBannerSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-3xl p-8 sm:p-12 lg:p-16 text-white border border-[#082B21] shadow-elevated relative overflow-hidden">
          {/* Subtle glow accent */}
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left Column: Heading & Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Begin Your Journey</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Your Dream Property Is Just a Click Away
              </h2>

              <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                Connect with our private advisory desk for confidential discussions, curated portfolios, and bespoke showings worldwide.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/contact?intent=call"
                  className="px-8 py-4 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-sm transition shadow-card flex items-center justify-center gap-2 active:scale-95"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule a Private Call</span>
                </Link>

                <Link
                  href="/contact"
                  className="px-8 py-4 rounded-pill bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition border border-white/20 flex items-center justify-center gap-2"
                >
                  <span>Send an Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Direct Contact Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#082B21] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-elevated">
                <h3 className="text-base font-bold text-white tracking-tight mb-1">
                  Private Client Desk
                </h3>
                <p className="text-xs text-white/60 mb-6">
                  Direct line to our senior managing partners
                </p>

                <div className="space-y-4 text-xs sm:text-sm">
                  <a
                    href="tel:+233302747325"
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition border border-white/5"
                  >
                    <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-accent block">Direct Phone</span>
                      <span className="font-semibold text-white">+233 (0) 30 274 7325</span>
                    </div>
                  </a>

                  <a
                    href="mailto:advisory@rossyrealestate.com"
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition border border-white/5"
                  >
                    <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <span className="text-[10px] uppercase font-bold text-accent block">Confidential Email</span>
                      <span className="font-semibold text-white truncate block">advisory@rossyrealestate.com</span>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-accent block">Headquarters</span>
                      <span className="font-semibold text-white">Accra &middot; Kumasi &middot; Takoradi</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

