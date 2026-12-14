import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ChevronRight, SlidersHorizontal, ArrowLeft } from "lucide-react";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PropertyFilters } from "@/components/property/PropertyFilters";
import { getAdminProperties } from "@/lib/actions/properties";

export const metadata: Metadata = {
  title: "Luxury Properties For Sale & Rent | RossyRealestate.com",
  description:
    "Browse our handpicked portfolio of luxury villas, penthouses, architectural residences, and prime commercial estates worldwide.",
};

interface PropertiesPageProps {
  searchParams: Promise<{
    category?: string;
    status?: string;
    location?: string;
    minPrice?: string;
    maxPrice?: string;
    beds?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function PropertiesPage(props: PropertiesPageProps) {
  const searchParams = await props.searchParams;
  const category = searchParams.category || "";
  const status = searchParams.status || "";
  const location = (searchParams.location || "").toLowerCase().trim();
  const minPrice = searchParams.minPrice ? parseFloat(searchParams.minPrice) : null;
  const maxPrice = searchParams.maxPrice ? parseFloat(searchParams.maxPrice) : null;
  const beds = searchParams.beds ? parseInt(searchParams.beds, 10) : null;
  const sort = searchParams.sort || "featured";

  const allProperties = await getAdminProperties();

  // Filter listings
  const filtered = allProperties.filter((property) => {
    if (category && property.category !== category) return false;
    if (status && property.status !== status) return false;
    if (location) {
      const matchCity = property.city.toLowerCase().includes(location);
      const matchCountry = property.country.toLowerCase().includes(location);
      const matchAddress = property.address.toLowerCase().includes(location);
      const matchTitle = property.title.toLowerCase().includes(location);
      if (!matchCity && !matchCountry && !matchAddress && !matchTitle) return false;
    }
    if (minPrice !== null && property.price < minPrice) return false;
    if (maxPrice !== null && property.price > maxPrice) return false;
    if (beds !== null && property.beds < beds) return false;
    return true;
  });

  // Sort listings
  if (sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "area-desc") {
    filtered.sort((a, b) => b.areaSqft - a.areaSqft);
  }

  return (
    <div className="bg-surface-muted min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-6">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-primary font-medium">Properties</span>
          {category && (
            <>
              <ChevronRight className="w-3 h-3 text-gray-400" />
              <span className="text-accent font-semibold">{category}</span>
            </>
          )}
        </nav>

        {/* Page Title & Intro */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Portfolio</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
                Prime &amp; Luxury Properties
              </h1>
              <p className="mt-2 text-sm text-brand-text-muted max-w-2xl">
                Browse our verified portfolio of iconic residences, private islands, and architectural sanctuaries across the world&apos;s leading markets.
              </p>
            </div>
            <div className="text-xs font-medium text-brand-text-muted">
              Showing <span className="font-bold text-primary">{filtered.length}</span> luxury listings
            </div>
          </div>
        </div>

        {/* Filter Bar (Wrapped in Suspense for useSearchParams) */}
        <Suspense fallback={<div className="h-28 bg-white rounded-2xl animate-pulse mb-10" />}>
          <PropertyFilters />
        </Suspense>

        {/* Results Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#E2E8E5] shadow-card max-w-xl mx-auto my-12">
            <div className="w-16 h-16 rounded-full bg-surface-muted flex items-center justify-center text-accent mx-auto mb-4">
              <SlidersHorizontal className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-primary">No Matching Properties</h3>
            <p className="mt-2 text-sm text-brand-text-muted">
              We couldn&apos;t find any properties matching your current criteria. Try loosening your price or bedroom filters to see more results.
            </p>
            <Link
              href="/properties"
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-pill bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Clear All Filters</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
