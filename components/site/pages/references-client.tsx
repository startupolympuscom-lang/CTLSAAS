"use client"

import { useSiteContent } from "@/lib/use-site-content"
import { SectionHeading } from "@/components/site/section-heading"
import { ReferencesSection } from "@/components/site/references-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ClientVoices } from "@/components/site/client-voices"
import { ContactSection } from "@/components/contact-section"

export default function ReferencesClient() {
  const { c } = useSiteContent()

  return (
    <>
      <section className="pt-20 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading as="h1" eyebrow={c.references.eyebrow} title={c.references.title} intro={c.references.pageIntro} />
        </div>
      </section>
      <TestimonialsSection />
      <ReferencesSection showHeading={false} />
      <ClientVoices />
      <ReferencesSection showHeading={false} supportOnly />
      <ContactSection />
    </>
  )
}
