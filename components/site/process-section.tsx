"use client"

import { useSiteContent } from "@/lib/use-site-content"
import { SectionHeading } from "./section-heading"

export function ProcessSection() {
  const { c } = useSiteContent()

  return (
    <section id="methode" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={c.process.eyebrow} title={c.process.title} />

        <ol className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {c.process.steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border border-gray-100 bg-white p-8 shadow-subtle">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-moroccan-yellow font-display text-xl font-bold text-moroccan-charcoal">
                {index + 1}
              </span>
              <h3 className="mt-6 text-xl font-display font-bold text-moroccan-charcoal">{step.title}</h3>
              <p className="mt-2 text-gray-600 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
