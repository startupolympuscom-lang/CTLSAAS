"use client"

import { HeroSection } from "@/components/hero-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ServicesGrid } from "@/components/site/services-grid"
import { ReferencesSection } from "@/components/site/references-section"
import { ProcessSection } from "@/components/site/process-section"
import { FounderSection } from "@/components/founder-section"
import { ContactSection } from "@/components/contact-section"

export default function HomePageClient() {
  return (
    <div id="top" className="min-h-screen">
      <HeroSection />
      <TestimonialsSection />
      <ServicesGrid />
      <ReferencesSection />
      <ProcessSection />
      <FounderSection />
      <ContactSection />
    </div>
  )
}
