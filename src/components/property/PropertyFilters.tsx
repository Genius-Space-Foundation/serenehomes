"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  RotateCcw,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { label: "All Properties", value: "" },
  { label: "Villas", value: "VILLA" },
  { label: "Apartments", value: "APARTMENT" },
  { label: "Residential", value: "RESIDENTIAL" },
  { label: "Commercial", value: "COMMERCIAL" },
  { label: "Land & Plots", value: "LAND" },
];

const statuses = [
  { label: "All Status", value: "" },
  { label: "For Sale", value: "SALE" },
  { label: "For Rent", value: "RENT" },
];

export function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "";
  const currentStatus = searchParams.get("status") || "";
  const currentSort = searchParams.get("sort") || "featured";
  const currentLocation = searchParams.get("location") || "";
  const currentMinPrice = searchParams.get("minPrice") || "";
  const currentMaxPrice = searchParams.get("maxPrice") || "";
  const currentBeds = searchParams.get("beds") || "";

  const [locationInput, setLocationInput] = useState(currentLocation);
  const [mobileOpen, setMobileOpen] = useState(false);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page"); // Reset to page 1 on filter change
    router.push(`/properties?${params.toString()}`);
  };

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateParam("location", locationInput.trim());
  };

  const resetFilters = () => {
    setLocationInput("");
    router.push("/properties");
  };

  const hasActiveFilters =
    Boolean(currentCategory || currentStatus || currentLocation || currentMinPrice || currentMaxPrice || currentBeds);

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8E5] p-5 shadow-sm mb-10">
      {/* Top Filter Bar: Category Tabs & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E2E8E5]">
        {/* Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const isActive = currentCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => updateParam("category", cat.value)}
                className={cn(
                  "px-4 py-2 rounded-pill text-xs font-semibold whitespace-nowrap transition-all active:scale-95",
                  isActive
                    ? "bg-primary text-accent shadow-sm"
                    : "bg-surface-muted text-brand-text hover:bg-gray-200/80"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search Input & Mobile Filter Toggle */}
        <div className="flex items-center gap-3">
          <form
            onSubmit={handleLocationSubmit}
            className="relative flex-1 sm:w-64"
          >
            <MapPin className="w-4 h-4 text-accent absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              placeholder="Search location or city..."
              className="w-full pl-9 pr-8 py-2 rounded-pill bg-surface-muted text-xs font-medium text-brand-text placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent border border-[#E2E8E5]"
            />
            {locationInput && (
              <button
                type="button"
                onClick={() => {
                  setLocationInput("");
                  updateParam("location", "");
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-text"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {/* Mobile Filter Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-pill bg-surface-muted border border-[#E2E8E5] text-brand-text hover:bg-gray-200"
            aria-label="Toggle filters"
          >
            <SlidersHorizontal className="w-4 h-4 text-primary" />
          </button>
        </div>
      </div>

      {/* Secondary Filter Bar: Status, Price, Beds & Sorting */}
      <div
        className={cn(
          "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 items-center",
          mobileOpen ? "grid" : "hidden lg:grid"
        )}
      >
        {/* Status Dropdown */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-text-muted mb-1">
            Status
          </label>
          <div className="relative">
            <select
              value={currentStatus}
              onChange={(e) => updateParam("status", e.target.value)}
              className="w-full bg-surface-muted border border-[#E2E8E5] rounded-xl px-3 py-2 text-xs font-medium text-brand-text focus:outline-none focus:ring-2 focus:ring-accent appearance-none cursor-pointer"
            >
              {statuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Min Price */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-text-muted mb-1">
            Min Price
          </label>
          <div className="relative">
            <select
              value={currentMinPrice}
              onChange={(e) => updateParam("minPrice", e.target.value)}
              className="w-full bg-surface-muted border border-[#E2E8E5] rounded-xl px-3 py-2 text-xs font-medium text-brand-text focus:outline-none focus:ring-2 focus:ring-accent appearance-none cursor-pointer"
            >
              <option value="">No Minimum</option>
              <option value="1000000">$1,000,000</option>
              <option value="5000000">$5,000,000</option>
              <option value="10000000">$10,000,000</option>
              <option value="15000000">$15,000,000</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Max Price */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-text-muted mb-1">
            Max Price
          </label>
          <div className="relative">
            <select
              value={currentMaxPrice}
              onChange={(e) => updateParam("maxPrice", e.target.value)}
              className="w-full bg-surface-muted border border-[#E2E8E5] rounded-xl px-3 py-2 text-xs font-medium text-brand-text focus:outline-none focus:ring-2 focus:ring-accent appearance-none cursor-pointer"
            >
              <option value="">No Maximum</option>
              <option value="5000000">$5,000,000</option>
              <option value="10000000">$10,000,000</option>
              <option value="15000000">$15,000,000</option>
              <option value="25000000">$25,000,000</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-text-muted mb-1">
            Bedrooms
          </label>
          <div className="relative">
            <select
              value={currentBeds}
              onChange={(e) => updateParam("beds", e.target.value)}
              className="w-full bg-surface-muted border border-[#E2E8E5] rounded-xl px-3 py-2 text-xs font-medium text-brand-text focus:outline-none focus:ring-2 focus:ring-accent appearance-none cursor-pointer"
            >
              <option value="">Any Bedrooms</option>
              <option value="3">3+ Beds</option>
              <option value="4">4+ Beds</option>
              <option value="5">5+ Beds</option>
              <option value="6">6+ Beds</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Sort By & Clear */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-text-muted mb-1">
            Sort By
          </label>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <select
                value={currentSort}
                onChange={(e) => updateParam("sort", e.target.value)}
                className="w-full bg-surface-muted border border-[#E2E8E5] rounded-xl px-3 py-2 text-xs font-medium text-brand-text focus:outline-none focus:ring-2 focus:ring-accent appearance-none cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area-desc">Area: Largest First</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset all filters"
                title="Reset all filters"
                className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition border border-red-200 flex-shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
