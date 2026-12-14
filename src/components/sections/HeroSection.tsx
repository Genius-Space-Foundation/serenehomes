"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Home,
  DollarSign,
  Search,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
} from "lucide-react";

export function HeroSection() {
  const router = useRouter();
  const [listingStatus, setListingStatus] = useState<"ALL" | "SALE" | "RENT">("ALL");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [beds, setBeds] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (listingStatus !== "ALL") params.set("status", listingStatus);
    if (location.trim()) params.set("location", location.trim());
    if (propertyType) params.set("category", propertyType);
    if (priceRange) params.set("priceRange", priceRange);
    if (beds) params.set("beds", beds);

    router.push(`/properties?${params.toString()}`);
  };

  const handleQuickLocation = (loc: string) => {
    setLocation(loc);
    const params = new URLSearchParams();
    if (listingStatus !== "ALL") params.set("status", listingStatus);
    params.set("location", loc);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative bg-primary overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32 text-white">
      {/* Background glow effects */}
      <div className="hero-glow absolute top-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="hero-glow hero-glow-delayed absolute bottom-0 left-10 w-80 h-80 bg-primary-dark/80 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & Floating Search */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Eyebrow */}
            <div className="hero-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-white/10 text-accent text-xs font-semibold tracking-wider uppercase mb-6 border border-white/10 backdrop-blur-sm" style={{ "--motion-delay": "80ms" } as React.CSSProperties}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Luxury Homes. Better Lives.</span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-reveal text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]" style={{ "--motion-delay": "180ms" } as React.CSSProperties}>
              Find More Than a Property. Discover Your{" "}
              <span className="text-accent underline decoration-accent/30 underline-offset-8">
                Next Chapter
              </span>
            </h1>

            {/* Subcopy */}
            <p className="hero-reveal mt-6 text-base sm:text-lg text-white/80 max-w-xl font-light leading-relaxed" style={{ "--motion-delay": "300ms" } as React.CSSProperties}>
              Explore exceptional architectural residences, verified land titles, and prime high-yield investment holdings across Ghana&apos;s most coveted enclaves.
            </p>

            {/* Search Container with Buy / Rent Tabs */}
            <div className="hero-reveal mt-8 w-full max-w-2xl" style={{ "--motion-delay": "420ms" } as React.CSSProperties}>
              {/* Buy / Rent / All Segmented Switcher */}
              <div className="inline-flex p-1 bg-white/10 backdrop-blur-md rounded-pill border border-white/15 mb-3">
                {[
                  { id: "ALL", label: "All Properties" },
                  { id: "SALE", label: "For Sale" },
                  { id: "RENT", label: "For Rent" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setListingStatus(tab.id as "ALL" | "SALE" | "RENT")}
                    className={`px-4 py-1.5 rounded-pill text-xs font-bold transition-all ${
                      listingStatus === tab.id
                        ? "bg-accent text-primary shadow-sm"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Floating White Search Bar */}
              <div className="bg-white rounded-2xl sm:rounded-pill p-3 sm:p-2.5 shadow-elevated border border-white/20">
                <form
                  onSubmit={handleSearch}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-1 text-brand-text"
                >
                  {/* Location */}
                  <div className="flex-1 flex items-center gap-2.5 px-4 py-2 sm:py-1 sm:border-r border-gray-200">
                    <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                    <div className="flex-1">
                      <label htmlFor="search-location" className="block text-[10px] font-semibold uppercase text-brand-text-muted tracking-wider">
                        Location
                      </label>
                      <input
                        id="search-location"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="East Legon, Airport, etc."
                        className="w-full text-xs sm:text-sm font-medium text-brand-text bg-transparent placeholder-gray-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Property Type */}
                  <div className="flex-1 flex items-center gap-2.5 px-4 py-2 sm:py-1 sm:border-r border-gray-200">
                    <Home className="w-4 h-4 text-accent flex-shrink-0" />
                    <div className="flex-1">
                      <label htmlFor="search-type" className="block text-[10px] font-semibold uppercase text-brand-text-muted tracking-wider">
                        Property Type
                      </label>
                      <select
                        id="search-type"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full text-xs sm:text-sm font-medium text-brand-text bg-transparent focus:outline-none cursor-pointer"
                      >
                        <option value="">All Categories</option>
                        <option value="VILLA">Luxury Villa</option>
                        <option value="APARTMENT">Penthouse / Flat</option>
                        <option value="RESIDENTIAL">Prime Residential</option>
                        <option value="COMMERCIAL">Commercial Asset</option>
                        <option value="LAND">Land &amp; Plots</option>
                      </select>
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="flex-1 flex items-center gap-2.5 px-4 py-2 sm:py-1 sm:border-r border-gray-200">
                    <DollarSign className="w-4 h-4 text-accent flex-shrink-0" />
                    <div className="flex-1">
                      <label htmlFor="search-price" className="block text-[10px] font-semibold uppercase text-brand-text-muted tracking-wider">
                        Price Range
                      </label>
                      <select
                        id="search-price"
                        value={priceRange}
                        onChange={(e) => setPriceRange(e.target.value)}
                        className="w-full text-xs sm:text-sm font-medium text-brand-text bg-transparent focus:outline-none cursor-pointer"
                      >
                        <option value="">Any Price</option>
                        <option value="under-5m">Under $5M</option>
                        <option value="5m-15m">$5M – $15M</option>
                        <option value="15m-plus">$15M+</option>
                      </select>
                    </div>
                  </div>

                  {/* Bedrooms */}
                  <div className="w-24 px-3 py-2 sm:py-1">
                    <label htmlFor="search-beds" className="block text-[10px] font-semibold uppercase text-brand-text-muted tracking-wider">
                      Beds
                    </label>
                    <select
                      id="search-beds"
                      value={beds}
                      onChange={(e) => setBeds(e.target.value)}
                      className="w-full text-xs sm:text-sm font-medium text-brand-text bg-transparent focus:outline-none cursor-pointer"
                    >
                      <option value="">Any</option>
                      <option value="1">1+ Bed</option>
                      <option value="2">2+ Beds</option>
                      <option value="3">3+ Beds</option>
                      <option value="4">4+ Beds</option>
                      <option value="5">5+ Beds</option>
                    </select>
                  </div>

                  {/* Gold Search Button */}
                  <button
                    type="submit"
                    className="bg-accent hover:bg-accent-hover text-primary font-bold text-sm px-6 py-3.5 rounded-xl sm:rounded-pill transition-all shadow-sm flex items-center justify-center gap-2 active:scale-95 flex-shrink-0"
                    aria-label="Search properties"
                  >
                    <Search className="w-4 h-4" />
                    <span className="inline">Search</span>
                  </button>
                </form>
              </div>

              {/* Popular Enclave Pills */}
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/70">
                <span className="text-[11px] font-semibold text-accent/90">Popular:</span>
                {[
                  "East Legon",
                  "Airport Residential",
                  "Cantonments",
                  "Trasacco Valley",
                  "Ahodwo Kumasi",
                ].map((enclave) => (
                  <button
                    key={enclave}
                    type="button"
                    onClick={() => handleQuickLocation(enclave)}
                    className="px-2.5 py-0.5 rounded-pill bg-white/10 hover:bg-white/20 text-white text-[11px] transition border border-white/10"
                  >
                    {enclave}
                  </button>
                ))}
              </div>
            </div>

            {/* Action CTAs */}
            <div className="hero-reveal mt-6 flex flex-wrap items-center gap-4" style={{ "--motion-delay": "540ms" } as React.CSSProperties}>
              <Link
                href="/properties"
                className="px-6 py-3 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider transition shadow-card flex items-center gap-2 active:scale-95"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?intent=call"
                className="px-6 py-3 rounded-pill bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition border border-white/20 flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-accent" />
                <span>Speak to an Expert</span>
              </Link>
            </div>

            {/* Quick stats indicator */}
            <div className="hero-reveal mt-8 flex items-center gap-6 text-xs text-white/70" style={{ "--motion-delay": "660ms" } as React.CSSProperties}>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>100% Certified Private Listings</span>
              </div>
              <div className="hidden sm:block h-3 w-px bg-white/20" />
              <div className="hidden sm:flex items-center gap-2">
                <span className="font-semibold text-white">2,500+</span>
                <span>Active Global Trophy Estates</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual with curved photo */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="hero-visual relative w-full max-w-md lg:max-w-none aspect-[4/5] rounded-[32px_140px_32px_32px] overflow-hidden shadow-2xl border-4 border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85"
                alt="Architectural luxury villa with infinity pool"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-black/10" />

              {/* "Premium Properties Worldwide" Floating Pill Badge */}
              <div className="absolute top-6 left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-primary-dark/90 backdrop-blur-md text-white text-xs font-medium border border-accent/30 shadow-elevated">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-accent font-semibold tracking-wide">
                  Premium Properties Worldwide
                </span>
              </div>

              {/* Floating Bottom Card */}
              <div className="hero-card-float absolute bottom-6 left-6 right-6 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-elevated text-brand-text border border-white">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">
                      Featured Sanctuary
                    </span>
                    <h4 className="text-sm font-bold text-primary">The Glass Pavilion Estate</h4>
                    <p className="text-xs text-brand-text-muted">East Legon, Accra</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-brand-text-muted block">Listed at</span>
                    <span className="text-base font-extrabold text-primary">$12,500,000</span>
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

