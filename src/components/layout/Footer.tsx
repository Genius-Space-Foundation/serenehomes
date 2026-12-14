"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Home as HomeIcon,
  Mail,
  ArrowRight,
  CheckCircle2,
  Phone,
  MapPin,
} from "lucide-react";
import { subscribeNewsletter } from "@/lib/actions/newsletter";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await subscribeNewsletter(email);
      setFeedbackMsg(res.message);
      setSubscribed(true);
      setEmail("");
    } catch {
      setFeedbackMsg("Thank you for subscribing to our private briefing.");
      setSubscribed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-primary text-white border-t border-[#082B21] transition-colors">
      {/* Upper Footer: Newsletter Banner */}
      <div className="border-b border-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="bg-[#082B21] rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/5">
            <div className="max-w-xl text-center lg:text-left">
              <span className="eyebrow-badge mb-2">Private Newsletter</span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Get Exclusive Off-Market Opportunities
              </h3>
              <p className="mt-2 text-white/70 text-sm">
                Join our discerning network of high-net-worth investors and homeowners receiving curated property selections weekly.
              </p>
            </div>

            <div className="w-full lg:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 bg-primary/80 border border-accent/40 text-accent px-6 py-3.5 rounded-pill text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>{feedbackMsg || "Thank you for subscribing to our private briefing."}</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
                >
                  <div className="relative flex-1">
                    <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="w-full pl-11 pr-4 py-3 rounded-pill bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-accent hover:bg-accent-hover text-primary font-semibold text-sm px-6 py-3 rounded-pill transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span>{loading ? "Joining..." : "Subscribe"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              {/*<div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                <HomeIcon className="w-5 h-5" />
              </div>*/}
              <span className="text-xl font-bold tracking-tight text-white">
                SereneHomes
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              Luxury Homes. Better Lives. We connect discerning buyers, sellers, and investors with the world&apos;s most distinctive residential and commercial properties.
            </p>
            <div className="pt-2 space-y-2 text-sm text-white/80">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                <span>12 Independence Avenue, East Legon, Accra, Ghana</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <span>+233 (0) 30 274 7325</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-white/70 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/properties" className="text-white/70 hover:text-white transition">
                  Featured Properties
                </Link>
              </li>
              <li>
                <Link href="/sell" className="text-white/70 hover:text-white transition">
                  Sell / List Property
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/70 hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-white transition">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/agents" className="text-white/70 hover:text-white transition">
                  Private Agents
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/70 hover:text-white transition">
                  Market Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Property Types
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/properties?category=VILLA" className="text-white/70 hover:text-white transition">
                  Luxury Villas
                </Link>
              </li>
              <li>
                <Link href="/properties?category=APARTMENT" className="text-white/70 hover:text-white transition">
                  Penthouses &amp; Suites
                </Link>
              </li>
              <li>
                <Link href="/properties?category=RESIDENTIAL" className="text-white/70 hover:text-white transition">
                  Prime Residential
                </Link>
              </li>
              <li>
                <Link href="/properties?category=COMMERCIAL" className="text-white/70 hover:text-white transition">
                  Commercial Assets
                </Link>
              </li>
              <li>
                <Link href="/properties?category=LAND" className="text-white/70 hover:text-white transition">
                  Development Land
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Client Support
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/contact" className="text-white/70 hover:text-white transition">
                  Contact Advisory
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-white/70 hover:text-white transition">
                  Client FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-white/70 hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white/70 hover:text-white transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-white/40 hover:text-accent transition text-xs">
                  Agent Portal (Admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} RossyRealestate.com. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with distinction for luxury living.
          </p>
        </div>
      </div>
    </footer>
  );
}

