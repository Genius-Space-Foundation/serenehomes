"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles, CheckCircle2 } from "lucide-react";
import { mockTestimonials } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? mockTestimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === mockTestimonials.length - 1 ? 0 : prev + 1
    );
  };

  const current = mockTestimonials[currentIndex];

  return (
    <section className="py-20 lg:py-28 bg-surface-muted overflow-hidden relative border-b border-[#E2E8E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Testimonials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
            Real Stories. Real Satisfaction.
          </h2>
          <p className="mt-2 text-sm text-brand-text-muted">
            Hear from our esteemed private clients, family offices, and homeowners worldwide.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Interactive Quote Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2E8E5] shadow-card relative flex flex-col justify-between min-h-[380px]">
              {/* Quote icon background */}
              <Quote className="w-16 h-16 text-primary/5 absolute top-6 right-6 pointer-events-none" />

              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1.5 mb-6">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-accent text-accent"
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-base sm:text-lg text-primary font-medium italic leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </p>
              </div>

              {/* Author Info & Nav Controls */}
              <div className="mt-8 pt-6 border-t border-[#E2E8E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-accent/40 flex-shrink-0">
                    <Image
                      src={current.avatarUrl}
                      alt={current.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-primary">
                      {current.name}
                    </h4>
                    <p className="text-xs text-brand-text-muted">
                      {current.role} &middot; {current.country}
                    </p>
                  </div>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous testimonial"
                    className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:bg-primary hover:text-white hover:border-primary text-primary transition-all flex items-center justify-center shadow-sm active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next testimonial"
                    className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:bg-primary hover:text-white hover:border-primary text-primary transition-all flex items-center justify-center shadow-sm active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Dot Indicators */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {mockTestimonials.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      currentIndex === idx
                        ? "w-8 bg-accent"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Photo with "Trusted by 10,000+ Happy Clients" */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] rounded-[32px_140px_32px_32px] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Happy clients estate backdrop"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />

              {/* Floating "Trusted by 10,000+ Happy Clients" Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-elevated border border-white">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-primary block">
                      Trusted by 10,000+ Happy Clients
                    </span>
                    <p className="text-[11px] text-brand-text-muted">
                      Rated 4.9/5 across global luxury transactions
                    </p>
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

