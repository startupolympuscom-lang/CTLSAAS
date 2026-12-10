"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { experienceContent } from "@/lib/experience-content"
import { useSiteContent } from "@/lib/use-site-content"
import { GlowCurve } from "./glow-curve"
import { Reveal } from "./reveal"

export function FinalCta() {
  const { c, language } = useSiteContent()
  const f = experienceContent[language].final

  return (
    <section className="relative overflow-hidden bg-ctl-black py-28 text-white">
      <GlowCurve className="inset-0 h-full w-full opacity-60" />
      <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] text-balance">
          {f.title} <span className="text-ctl-yellow">{f.highlight}</span>
        </h2>
        <Link
          href="/ateliers"
          className="group mt-12 inline-flex items-center gap-3 rounded-full bg-ctl-yellow px-9 py-5 text-lg font-bold text-ctl-black shadow-[0_0_50px_-8px_rgba(244,210,31,0.8)] transition-all hover:-translate-y-0.5"
        >
          {c.finalCta.button}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
        </Link>
        <p className="mt-10 text-white/60">{c.finalCta.contactLine}</p>
      </Reveal>
    </section>
  )
}
