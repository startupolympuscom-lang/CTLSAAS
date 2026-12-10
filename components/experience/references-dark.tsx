"use client"

import { Quote } from "lucide-react"
import { testimonials } from "@/lib/site-content"
import { useSiteContent } from "@/lib/use-site-content"
import { Reveal } from "./reveal"

export function ReferencesDark() {
  const { c } = useSiteContent()

  return (
    <section id="references" className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.25em] text-ctl-black/60">{c.references.eyebrow}</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-[1.05] text-ctl-black">{c.references.title}</h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {c.references.items.map((ref, i) => {
            const testimonial = testimonials[ref.id as keyof typeof testimonials]
            const showFigures = ref.figuresApproved && ref.figures.length > 0
            return (
              <Reveal key={ref.id} delay={i * 120}>
                <article className="group relative h-full overflow-hidden rounded-[2rem] border border-black/10 bg-white p-8 lg:p-10 transition-shadow hover:shadow-strong">
                  <span className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-ctl-yellow/0 transition-colors duration-500 group-hover:bg-ctl-yellow/25" aria-hidden="true" />
                  <div className="relative flex items-center justify-between gap-6">
                    <div>
                      <h3 className="font-display text-3xl font-semibold text-ctl-black">{ref.client}</h3>
                      <p className="mt-1 text-sm text-black/50">{ref.sector}</p>
                    </div>
                    {ref.logo && <img src={ref.logo} alt="" className="h-14 w-auto max-w-[8rem] flex-shrink-0 object-contain" />}
                  </div>
                  <span className="relative mt-6 inline-flex rounded-full bg-ctl-black px-3 py-1 text-xs font-bold text-ctl-yellow">
                    {ref.service}
                  </span>
                  <p className="relative mt-4 text-black/70 leading-relaxed">{ref.description}</p>

                  {showFigures && (
                    <ul className="relative mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {ref.figures.map((figure) => (
                        <li key={figure} className="rounded-xl bg-ctl-yellow px-4 py-3 text-sm font-semibold text-ctl-black leading-snug">
                          {figure}
                        </li>
                      ))}
                    </ul>
                  )}

                  {testimonial?.quote && (
                    <figure className="relative mt-8 border-t border-black/10 pt-6">
                      <Quote className="h-6 w-6 text-ctl-yellow" aria-hidden="true" />
                      <blockquote className="mt-3 text-lg font-medium text-ctl-black">« {testimonial.quote} »</blockquote>
                      <figcaption className="mt-2 text-sm text-black/50">
                        {testimonial.author}
                        {testimonial.role && `, ${testimonial.role}`}
                      </figcaption>
                    </figure>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
