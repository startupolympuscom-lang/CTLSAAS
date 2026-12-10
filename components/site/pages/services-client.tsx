"use client"

import { useSiteContent } from "@/lib/use-site-content"
import { SectionHeading } from "@/components/site/section-heading"
import { ServicesGrid } from "@/components/site/services-grid"
import { ProcessSection } from "@/components/site/process-section"
import { ContactSection } from "@/components/contact-section"

export default function ServicesClient() {
  const { c } = useSiteContent()

  return (
    <>
      <section className="pt-20 pb-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading as="h1" eyebrow={c.common.eyebrowServices} title={c.services.pageTitle} intro={c.services.pageIntro} />
        </div>
      </section>
      <ServicesGrid showHeading={false} />
      <ProcessSection />
      <ContactSection />
    </>
  )
}
