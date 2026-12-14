"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PropertyCard } from "@/components/property/PropertyCard";
import { mockProperties } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const filterTabs = [
  { label: "All", value: "ALL" },
  { label: "Residential", value: "RESIDENTIAL" },
  { label: "Commercial", value: "COMMERCIAL" },
  { label: "Land", value: "LAND" },
  { label: "Villa", value: "VILLA" },
  { label: "Apartment", value: "APARTMENT" },
];

export function FeaturedPropertiesSection() {
  const [activeTab, setActiveTab] = useState("ALL");

  const filteredProperties =
    activeTab === "ALL"
      ? mockProperties
      : mockProperties.filter((p) => p.category === activeTab);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Featured Properties</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              Handpicked Properties Just for You
            </h2>
            <p className="mt-2 text-sm text-brand-text-muted max-w-xl">
              Explore our hand-selected portfolio of exceptional architectural residences and trophy estates.
            </p>
          </div>

          <Link
            href="/properties"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-pill border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition shadow-sm"
          >
            <span>View All Properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  "px-5 py-2.5 rounded-pill text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shadow-sm active:scale-95",
                  isActive
                    ? "bg-primary text-accent shadow-card"
                    : "bg-surface-muted text-brand-text hover:bg-gray-200/70 border border-[#E2E8E5]"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Empty state if category has no properties */}
        {filteredProperties.length === 0 && (
          <div className="text-center py-16 bg-surface-muted rounded-2xl border border-dashed border-[#E2E8E5]">
            <p className="text-sm font-medium text-brand-text-muted">
              No properties found in this category right now.
            </p>
            <button
              onClick={() => setActiveTab("ALL")}
              className="mt-3 text-xs font-semibold text-accent hover:underline"
            >
              Reset to All Properties
            </button>
          </div>
        )}

        {/* Mobile View All Button */}
        <div className="mt-12 text-center md:hidden">
          <Link
            href="/properties"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-pill border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition shadow-sm"
          >
            <span>View All Properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

