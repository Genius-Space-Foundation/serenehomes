"use client";

import React, { useState } from "react";
import {
  Building2,
  DollarSign,
  MapPin,
  FileCheck,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  User,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { createContactSubmission } from "@/lib/actions/leads";

export function SellPropertyForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [intentType, setIntentType] = useState<"SALE" | "RENT" | "MANAGEMENT">("SALE");
  const [category, setCategory] = useState("VILLA");
  const [city, setCity] = useState("East Legon, Accra");
  const [address, setAddress] = useState("");
  const [estimatedPrice, setEstimatedPrice] = useState("");
  const [titleStatus, setTitleStatus] = useState("Land Title Certificate (Lands Commission)");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const compiledMessage = `[OWNER LISTING SUBMISSION]
Intent: ${intentType}
Category: ${category}
Location: ${city} (${address})
Estimated Target Price/Rate: $${estimatedPrice}
Title Status: ${titleStatus}
Details: ${description}`;

    try {
      const res = await createContactSubmission({
        name: fullName,
        email,
        phone,
        intent: "sell",
        subject: `Property Listing Request: ${category} in ${city}`,
        message: compiledMessage,
      });

      if (res.success) {
        setIsSuccess(true);
      } else {
        setErrorMsg(res.message);
      }
    } catch {
      setErrorMsg("An unexpected error occurred transmitting your listing request. Please contact our advisory desk directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-[#082B21] border border-accent/40 rounded-3xl p-8 sm:p-12 text-center text-white shadow-elevated">
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-white tracking-tight">
          Property Listing Dossier Received
        </h3>
        <p className="mt-3 text-sm text-white/70 max-w-lg mx-auto leading-relaxed">
          Thank you, <span className="text-accent font-semibold">{fullName}</span>. A senior acquisitions director from RossyRealestate will conduct an initial appraisal and contact you within 24 hours to schedule an on-site confidential evaluation.
        </p>
        <button
          type="button"
          onClick={() => {
            setIsSuccess(false);
            setFullName("");
            setEmail("");
            setPhone("");
            setAddress("");
            setEstimatedPrice("");
            setDescription("");
          }}
          className="mt-8 px-8 py-3 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider transition shadow-sm"
        >
          Submit Another Property
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2E8E5] shadow-card">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Fiduciary Representation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
          List Your Property with RossyRealestate
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-brand-text-muted leading-relaxed">
          Connect with high-net-worth buyers, diplomatic missions, and institutional funds. All submissions are privately appraised prior to bespoke syndication.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Listing Intent Selector */}
        <div>
          <label className="block text-xs font-semibold text-brand-text mb-2">
            Representation Type *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: "SALE", label: "Exclusive Sale" },
              { id: "RENT", label: "Prime Rental / Lease" },
              { id: "MANAGEMENT", label: "Full Property Management" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setIntentType(t.id as "SALE" | "RENT" | "MANAGEMENT")}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition text-center ${
                  intentType === t.id
                    ? "bg-primary text-accent border-primary shadow-sm"
                    : "bg-surface-muted text-brand-text border-[#E2E8E5] hover:bg-gray-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Owner Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Full Legal Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Dr. Kwabena Mensah"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@familyoffice.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Telephone (WhatsApp Enabled) *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+233 24 000 0000"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
        </div>

        {/* Property Typology & Location */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Property Category *
            </label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
              >
                <option value="VILLA">Luxury Villa / Private Estate</option>
                <option value="APARTMENT">Penthouse / Luxury Flat</option>
                <option value="RESIDENTIAL">Gated Residential Compound</option>
                <option value="COMMERCIAL">Commercial Tower / Corporate Suite</option>
                <option value="LAND">Prime Development Land / Acreage</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Enclave / City *
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
              >
                <option value="East Legon, Accra">East Legon, Accra</option>
                <option value="Airport Residential, Accra">Airport Residential, Accra</option>
                <option value="Cantonments, Accra">Cantonments, Accra</option>
                <option value="Trasacco Valley, Accra">Trasacco Valley, Accra</option>
                <option value="Labone, Accra">Labone, Accra</option>
                <option value="Ridge / Osu, Accra">Ridge / Osu, Accra</option>
                <option value="Ahodwo, Kumasi">Ahodwo, Kumasi</option>
                <option value="Takoradi, Western Region">Takoradi, Western Region</option>
                <option value="Other Prime Enclave">Other Prime Enclave</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Target Valuation / Asking Price (USD)
            </label>
            <div className="relative">
              <DollarSign className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={estimatedPrice}
                onChange={(e) => setEstimatedPrice(e.target.value)}
                placeholder="e.g. 2,500,000 or Open to Appraisal"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
        </div>

        {/* Address and Documentation Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Exact Address or Landmark *
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Near Ambassadorial Enclave, East Legon"
              className="w-full px-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Legal Title Documentation Status *
            </label>
            <div className="relative">
              <FileCheck className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={titleStatus}
                onChange={(e) => setTitleStatus(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
              >
                <option value="Land Title Certificate (Lands Commission)">
                  Land Title Certificate (Registered at Lands Commission)
                </option>
                <option value="Deed of Assignment / Stamped Indenture">
                  Deed of Assignment / Stamped Indenture
                </option>
                <option value="State Lease / TDC Document">
                  State / TDC Lease Document
                </option>
                <option value="Pending Title Perfection">
                  In Process / Legal Title Perfection Pending
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Description / Architectural Highlights */}
        <div>
          <label className="block text-xs font-semibold text-brand-text mb-1">
            Property Specifications &amp; Architectural Features *
          </label>
          <textarea
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Outline square footage, number of bedrooms/baths, private amenities (swimming pool, standby solar/generators, staff quarters, security installations)..."
            className="w-full px-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-8 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-sm tracking-wider uppercase transition shadow-card flex items-center justify-center gap-2 disabled:opacity-50 active:scale-98"
        >
          <Send className="w-4 h-4" />
          <span>{isSubmitting ? "Transmitting Dossier..." : "Submit Property for Private Valuation"}</span>
        </button>

        <div className="flex items-center justify-center gap-2 text-xs text-brand-text-muted pt-2">
          <ShieldCheck className="w-4 h-4 text-accent" />
          <span>Strict fiduciary non-disclosure. We never publish without an executed representation agreement.</span>
        </div>
      </form>
    </div>
  );
}
