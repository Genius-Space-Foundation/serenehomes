import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustRowSection } from "@/components/sections/TrustRowSection";
import { FeaturedPropertiesSection } from "@/components/sections/FeaturedPropertiesSection";
import { WhyTrustUsSection } from "@/components/sections/WhyTrustUsSection";
import { OurServicesSection } from "@/components/sections/OurServicesSection";
import { PremiumCollectionsSection } from "@/components/sections/PremiumCollectionsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AgentsSection } from "@/components/sections/AgentsSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { Reveal } from "@/components/motion/Reveal";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Trust Row */}
      <Reveal><TrustRowSection /></Reveal>

      {/* 3. Featured Properties */}
      <Reveal><FeaturedPropertiesSection /></Reveal>

      {/* 4. Why Trust Us */}
      <Reveal><WhyTrustUsSection /></Reveal>

      {/* 5. Our Services */}
      <Reveal><OurServicesSection /></Reveal>

      {/* 6. Premium Collections */}
      <Reveal><PremiumCollectionsSection /></Reveal>

      {/* 7. Testimonials */}
      <Reveal><TestimonialsSection /></Reveal>

      {/* 8. Agents */}
      <Reveal><AgentsSection /></Reveal>

      {/* 9. Insights */}
      <Reveal><InsightsSection /></Reveal>

      {/* 10. CTA Banner */}
      <Reveal><CtaBannerSection /></Reveal>
    </>
  );
}
