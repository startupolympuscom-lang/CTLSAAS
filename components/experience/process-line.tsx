"use client"

import { useEffect, useRef, useState } from "react"
import { useSiteContent } from "@/lib/use-site-content"
import { Reveal } from "./reveal"

/** The 3 steps; a golden line fills as the visitor scrolls through the section. */
export function ProcessLine() {
  const { c } = useSiteContent()
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (vh * 0.8 - rect.top) / (rect.height + vh * 0.3)
      setProgress(Math.max(0, Math.min(1, p)))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const steps = c.process.steps

  return (
    <section id="methode" className="relative overflow-hidden bg-ctl-charcoal py-24 lg:py-32 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.25em] text-ctl-yellow">{c.process.eyebrow}</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-[1.05]">{c.process.title}</h2>
        </Reveal>

        <div ref={ref} className="relative mt-16">
          {/* track */}
          <div className="absolute left-6 top-6 bottom-6 w-px bg-white/10 md:left-0 md:right-0 md:top-6 md:bottom-auto md:h-px md:w-auto" aria-hidden="true" />
          <div
            className="absolute left-6 top-6 w-px bg-ctl-yellow shadow-[0_0_16px_rgba(244,210,31,0.9)] md:hidden"
            style={{ height: `calc(${progress} * (100% - 3rem))` }}
            aria-hidden="true"
          />
          <div
            className="absolute top-6 hidden h-px bg-ctl-yellow shadow-[0_0_16px_rgba(244,210,31,0.9)] md:block ltr:left-0 rtl:right-0"
            style={{ width: `${progress * 100}%` }}
            aria-hidden="true"
          />

          <ol className="relative grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {steps.map((step, i) => {
              const active = progress >= (i + 0.2) / steps.length
              return (
                <li key={step.title} className="flex gap-6 md:block">
                  <span
                    className={`relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold transition-all duration-500 ${
                      active ? "bg-ctl-yellow text-ctl-black scale-110 shadow-[0_0_30px_rgba(244,210,31,0.6)]" : "bg-ctl-black text-white/50 ring-1 ring-white/15"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="md:mt-8">
                    <h3 className={`font-display text-2xl font-semibold transition-colors duration-500 ${active ? "text-white" : "text-white/50"}`}>
                      {step.title}
                    </h3>
                    <p className="mt-2 text-white/60 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
