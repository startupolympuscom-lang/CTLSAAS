"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSiteContent } from "@/lib/use-site-content"

export default function WorkshopsClient() {
  const { c } = useSiteContent()
  const w = c.workshops

  return (
    <>
      <section className="relative overflow-hidden bg-moroccan-charcoal py-20 lg:py-28 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-white/70">
              <span className="h-2 w-2 rounded-full bg-moroccan-yellow" aria-hidden="true" />
              {w.eyebrow}
            </span>
            <h1 className="mt-6 text-4xl md:text-6xl font-display font-bold leading-tight text-balance">{w.title}</h1>
            <p className="mt-6 text-lg md:text-xl text-white/80 leading-relaxed">{w.intro}</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {w.facts.map((fact) => (
                <li key={fact} className="rounded-full bg-moroccan-yellow px-4 py-2 text-sm font-bold text-moroccan-charcoal">
                  {fact}
                </li>
              ))}
            </ul>
            <Button
              asChild
              size="xl"
              className="group mt-10 bg-white text-moroccan-charcoal hover:bg-white/90 px-8 py-6 rounded-full shadow-lg font-bold"
            >
              <Link href="/contact" className="flex items-center gap-3">
                {w.cta}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
              </Link>
            </Button>
          </div>
          <div className="flex justify-center">
            <Image
              src="/images/neo-mascot.png"
              alt="NEO, la mascotte de CTL"
              width={420}
              height={420}
              className="w-56 sm:w-72 lg:w-96 h-auto drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-moroccan-charcoal text-center">{w.stepsTitle}</h2>
          <ol className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {w.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-gray-100 p-8 shadow-subtle">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-moroccan-yellow font-display text-xl font-bold text-moroccan-charcoal">
                  {index + 1}
                </span>
                <h3 className="mt-6 text-xl font-display font-bold text-moroccan-charcoal">{step.title}</h3>
                <p className="mt-2 text-gray-600 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 rounded-3xl bg-moroccan-yellow p-10 lg:p-14">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-moroccan-charcoal">{w.afterTitle}</h2>
            <p className="mt-4 max-w-3xl text-lg text-moroccan-charcoal/80 leading-relaxed">{w.afterText}</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {w.tools.map((tool) => (
                <li key={tool} className="rounded-full bg-moroccan-charcoal px-5 py-2 text-sm font-bold text-white">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
