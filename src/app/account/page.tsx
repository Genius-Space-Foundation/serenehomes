import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  ChevronRight,
  User,
  Shield,
  Clock,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Client Portal & Account Preferences | RossyRealestate.com",
  description:
    "Manage your private account settings, saved consultations, and showing requests on RossyRealestate.com.",
};

export default function AccountPage() {
  const pendingRequests = [
    {
      id: "req-1",
      property: "The Glass Pavilion Estate",
      location: "East Legon, Accra",
      date: "Scheduled for Tomorrow at 10:00 AM EST",
      status: "Confirmed with Advisor",
      agent: "Kwame Mensah",
    },
    {
      id: "req-2",
      property: "Skyline Triplex Penthouse",
      location: "Airport Residential, Accra",
      date: "Pending Advisory Review",
      status: "Under Review",
      agent: "Akosua Adjei",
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
          <span className="text-primary font-medium">Client Account</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Private Client Portal</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight leading-tight">
            Client Account &amp; Consultations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-text-muted font-light leading-relaxed">
            Monitor upcoming private showings, confidential inquiry status, and communications with your assigned estate advisors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Client Profile Summary */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-8 border border-[#E2E8E5] shadow-card">
            <div className="text-center pb-6 border-b border-[#E2E8E5]">
              <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 border-2 border-accent">
                <User className="w-10 h-10" />
              </div>
              <h2 className="text-xl font-bold text-primary">Private Client</h2>
              <span className="text-xs font-bold uppercase tracking-wider text-accent bg-accent/15 px-3 py-1 rounded-pill inline-block mt-1">
                Verified Principal
              </span>
              <p className="text-xs text-brand-text-muted mt-2">
                Member ID: #PC-77402
              </p>
            </div>

            <div className="py-6 space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-brand-text-muted">Security Tier</span>
                <span className="font-semibold text-primary flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-accent" />
                  Encrypted NDA
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-brand-text-muted">Assigned Desk</span>
                <span className="font-semibold text-primary">Accra &bull; Kumasi</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-brand-text-muted">Direct Line</span>
                <span className="font-semibold text-accent">+233 (0) 30 274 7325</span>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E2E8E5] space-y-3">
              <Link
                href="/contact?intent=call"
                className="w-full py-3 px-4 rounded-pill bg-primary hover:bg-primary-dark text-white text-xs font-bold tracking-wider uppercase transition shadow-sm flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-accent" />
                <span>Call Assigned Partner</span>
              </Link>
              <Link
                href="/wishlist"
                className="w-full py-3 px-4 rounded-pill bg-surface-muted hover:bg-gray-200 text-brand-text text-xs font-bold tracking-wider uppercase transition border border-[#E2E8E5] flex items-center justify-center"
              >
                View Saved Wishlist
              </Link>
            </div>
          </div>

          {/* Right Column: Consultations & Requests */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-[#E2E8E5] shadow-card">
              <h3 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" />
                <span>Active Showing Requests &amp; Consultations</span>
              </h3>

              <div className="space-y-4">
                {pendingRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-5 rounded-2xl bg-surface-muted border border-[#E2E8E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-accent block">
                        {req.location}
                      </span>
                      <h4 className="text-base font-bold text-primary">{req.property}</h4>
                      <p className="text-xs text-brand-text-muted mt-1">{req.date}</p>
                      <p className="text-xs font-medium text-brand-text mt-0.5">
                        Senior Advisor: <span className="font-semibold text-primary">{req.agent}</span>
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-primary/10 text-primary text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                        <span>{req.status}</span>
                      </span>
                      <Link
                        href="/contact"
                        className="text-xs font-bold text-accent hover:underline"
                      >
                        Modify Consultation
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

