"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { ServiceIcon } from "./service-icon"
import { SectionHeading } from "./section-heading"

export function ServicesGrid({ showHeading = true }: { showHeading?: boolean }) {
  const { c } = useSiteContent()

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && <SectionHeading eyebrow={c.common.eyebrowServices} title={c.services.title} />}

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${showHeading ? "mt-16" : ""}`}>
          {c.services.items.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col rounded-2xl bg-white p-8 lg:p-10 shadow-medium hover:shadow-strong border border-gray-100 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-moroccan-yellow/15">
                <ServiceIcon slug={service.slug} className="h-7 w-7 text-moroccan-charcoal" />
              </div>
              <h3 className="mt-6 text-2xl font-display font-bold text-moroccan-charcoal leading-snug">{service.title}</h3>
              <p className="mt-3 text-gray-600 leading-relaxed flex-grow">{service.short}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-moroccan-charcoal">
                {c.common.learnMore}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300 rtl:rotate-180" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
