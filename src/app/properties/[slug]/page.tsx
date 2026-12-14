import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Check,
  ChevronRight,
  Phone,
  Mail,
  Home,
  Compass,
  Sparkles,
} from "lucide-react";
import { mockAgents } from "@/lib/mock-data";
import { formatPrice, formatArea } from "@/lib/utils";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyVideoTour } from "@/components/property/PropertyVideoTour";
import { PropertyInquiryForm } from "@/components/forms/PropertyInquiryForm";
import { PropertyCard } from "@/components/property/PropertyCard";
import { getAdminProperties } from "@/lib/actions/properties";

interface PropertyDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata(props: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const allProperties = await getAdminProperties();
  const property = allProperties.find((p) => p.slug === slug);

  if (!property) {
    return {
      title: "Property Not Found | RossyRealestate.com",
    };
  }

  return {
    title: `${property.title} | ${property.city} | RossyRealestate.com`,
    description: property.description,
    openGraph: {
      title: `${property.title} - ${formatPrice(property.price)}`,
      description: property.description,
      images: [
        {
          url: property.images[0]?.url || "",
          alt: property.title,
        },
      ],
    },
  };
}

export default async function PropertyDetailPage(props: PropertyDetailPageProps) {
  const { slug } = await props.params;
  const allProperties = await getAdminProperties();
  const property = allProperties.find((p) => p.slug === slug);

  if (!property) {
    notFound();
  }

  const agent = mockAgents.find((a) => a.id === property.agentId) || mockAgents[0];
  const similarProperties = allProperties
    .filter((p) => p.id !== property.id)
    .slice(0, 3);

  const amenities = [
    "Private Zero-Edge Infinity Pool",
    "Floor-to-Ceiling Thermal Glass",
    "Smart-Home Integrated Climate & Audio",
    "Custom Wine Cellar & Tasting Lounge",
    "Private Subterranean Motor Court",
    "24/7 Monitored Fiduciary Security",
    "Outdoor Chef's Kitchen & Terrace",
    "Primary Suite with Dual Dressing Rooms",
    "Private Spa & Steam Sanctuary",
  ];

  const propertyJsonLd = {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    name: property.title,
    description: property.description,
    image: property.images.map((img) => img.url),
    address: {
      "@type": "PostalAddress",
      streetAddress: property.address,
      addressLocality: property.city,
      addressCountry: property.country,
    },
    numberOfRooms: property.beds,
    numberOfBedrooms: property.beds,
    numberOfBathroomsTotal: property.baths,
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.areaSqft,
      unitCode: "FTK",
    },
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: property.currency || "USD",
      availability: "https://schema.org/InStock",
      url: `https://rossyrealestate.com/properties/${property.slug}`,
    },
  };

  return (
    <div className="bg-surface-muted min-h-screen py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(propertyJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-6">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <Link href="/properties" className="hover:text-primary transition">
            Properties
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-primary font-medium truncate max-w-xs sm:max-w-md">
            {property.title}
          </span>
        </nav>

        {/* Top Header: Title, Location & Price */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#E2E8E5] shadow-card mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-pill bg-accent/15 text-accent text-xs font-bold uppercase tracking-wider">
                  {property.category}
                </span>
                <span className="px-3 py-1 rounded-pill bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  {property.status === "SALE" ? "For Sale" : "For Rent"}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-primary tracking-tight">
                {property.title}
              </h1>
              <p className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-brand-text-muted">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                <span>{property.address}</span>
              </p>
            </div>

            <div className="lg:text-right border-t lg:border-t-0 pt-4 lg:pt-0 border-gray-100">
              <span className="text-xs uppercase font-bold text-brand-text-muted tracking-wider block">
                Offered At
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight mt-0.5">
                {formatPrice(property.price, property.currency)}
                {property.status === "RENT" && (
                  <span className="text-base font-normal text-brand-text-muted"> /month</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Gallery & Details vs. Sidebar Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Gallery, Specs, Overview, Amenities, Map */}
          <div className="lg:col-span-8 space-y-8">
            {/* Gallery */}
            <PropertyGallery
              images={property.images}
              title={property.title}
              status={property.status}
            />

            {/* Quick Specs Grid */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E2E8E5] shadow-card">
              <h2 className="text-sm font-bold uppercase tracking-wider text-accent mb-6 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Key Specifications</span>
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                <div className="p-4 rounded-xl bg-surface-muted border border-[#E2E8E5]">
                  <Bed className="w-6 h-6 text-accent mx-auto mb-2" />
                  <span className="text-lg font-bold text-primary block">
                    {property.beds > 0 ? property.beds : "Custom"}
                  </span>
                  <span className="text-xs text-brand-text-muted">Bedrooms</span>
                </div>

                <div className="p-4 rounded-xl bg-surface-muted border border-[#E2E8E5]">
                  <Bath className="w-6 h-6 text-accent mx-auto mb-2" />
                  <span className="text-lg font-bold text-primary block">
                    {property.baths > 0 ? property.baths : "Custom"}
                  </span>
                  <span className="text-xs text-brand-text-muted">Bathrooms</span>
                </div>

                <div className="p-4 rounded-xl bg-surface-muted border border-[#E2E8E5]">
                  <Maximize2 className="w-6 h-6 text-accent mx-auto mb-2" />
                  <span className="text-lg font-bold text-primary block">
                    {formatArea(property.areaSqft)}
                  </span>
                  <span className="text-xs text-brand-text-muted">Living Area</span>
                </div>

                <div className="p-4 rounded-xl bg-surface-muted border border-[#E2E8E5]">
                  <Home className="w-6 h-6 text-accent mx-auto mb-2" />
                  <span className="text-lg font-bold text-primary block">
                    {property.category}
                  </span>
                  <span className="text-xs text-brand-text-muted">Property Type</span>
                </div>
              </div>
            </div>

            {/* Apartment walkthrough: building approach and residence interior */}
            {property.category === "APARTMENT" && (
              <PropertyVideoTour
                propertyTitle={property.title}
                propertyCategory={property.category}
                images={property.images}
              />
            )}

            {/* Architectural Overview */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E2E8E5] shadow-card">
              <h2 className="text-lg font-bold text-primary tracking-tight mb-4">
                Architectural Overview
              </h2>
              <p className="text-sm sm:text-base text-brand-text-muted leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
              <p className="mt-4 text-sm text-brand-text-muted leading-relaxed">
                Expertly engineered to maximize natural illumination, panoramic sightlines, and effortless entertaining flow. Constructed with highest-specification finishes including imported natural stone, European white oak, and custom architectural glazing.
              </p>
            </div>

            {/* Features & Amenities */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E2E8E5] shadow-card">
              <h2 className="text-lg font-bold text-primary tracking-tight mb-6">
                Curated Amenities &amp; Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {amenities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-brand-text">
                    <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Map Preview */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E2E8E5] shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-primary tracking-tight">
                  Location &amp; Surroundings
                </h2>
                <div className="flex items-center gap-1.5 text-xs text-brand-text-muted">
                  <Compass className="w-4 h-4 text-accent" />
                  <span>{property.city}, {property.country}</span>
                </div>
              </div>

              {/* Styled Interactive Map Container */}
              <div className="relative aspect-[16/8] rounded-xl overflow-hidden border border-[#E2E8E5] bg-primary flex items-center justify-center text-center p-6 text-white shadow-inner">
                <div className="absolute inset-0 bg-[radial-gradient(#082B21_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />
                <div className="relative z-10 max-w-sm">
                  <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center mx-auto mb-3 border border-accent/40 shadow-card">
                    <MapPin className="w-6 h-6 animate-bounce" />
                  </div>
                  <h3 className="text-base font-bold text-white">{property.address}</h3>
                  <p className="mt-1 text-xs text-white/70">
                    Confidential address verified. Exact coordinates and private transit access maps provided upon signed registration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Assigned Agent Card & Inquiry Form */}
          <div className="lg:col-span-4 space-y-8 sticky top-24">
            {/* Assigned Agent Box */}
            <div className="bg-white rounded-2xl border border-[#E2E8E5] p-6 shadow-card">
              <span className="text-[10px] font-bold text-accent uppercase tracking-wider block mb-4">
                Listing Advisor
              </span>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-accent/30 flex-shrink-0">
                  <Image
                    src={agent.photoUrl}
                    alt={agent.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-primary">
                    <Link href={`/agents/${agent.slug}`} className="hover:text-accent transition">
                      {agent.name}
                    </Link>
                  </h3>
                  <p className="text-xs text-brand-text-muted">{agent.role}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E8E5] space-y-2 text-xs">
                <a
                  href={`tel:${agent.phone}`}
                  className="flex items-center gap-2.5 p-2 rounded-lg text-brand-text hover:bg-surface-muted transition font-medium"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  <span>{agent.phone}</span>
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="flex items-center gap-2.5 p-2 rounded-lg text-brand-text hover:bg-surface-muted transition font-medium truncate"
                >
                  <Mail className="w-4 h-4 text-accent" />
                  <span className="truncate">{agent.email}</span>
                </a>
              </div>
            </div>

            {/* Inquiry Form */}
            <PropertyInquiryForm
              propertyId={property.id}
              propertyTitle={property.title}
            />
          </div>
        </div>

        {/* Similar Properties Section */}
        {similarProperties.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#E2E8E5]">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-1">
                  Recommendations
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Similar Luxury Residences
                </h2>
              </div>
              <Link
                href="/properties"
                className="text-xs font-bold text-primary hover:text-accent transition flex items-center gap-1"
              >
                <span>Browse All</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {similarProperties.map((simProp) => (
                <PropertyCard key={simProp.id} property={simProp} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
