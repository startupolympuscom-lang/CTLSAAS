"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { ServiceIcon } from "@/components/site/service-icon"
import { Reveal } from "./reveal"

/** The 4 services; a yellow light follows the pointer across each card. */
export function ServicesSpotlight() {
  const { c } = useSiteContent()

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`)
  }

  return (
    <section id="services" className="bg-ctl-gray/60 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.25em] text-ctl-black/60">{c.common.eyebrowServices}</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-[1.05] text-ctl-black text-balance">
            {c.services.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
          {c.services.items.map((service, i) => (
            <Reveal key={service.slug} delay={i * 90}>
              <Link
                href={`/services/${service.slug}`}
                onPointerMove={onMove}
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-ctl-black p-8 lg:p-10 text-white transition-transform duration-300 hover:-translate-y-1"
              >
                <span
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(244,210,31,0.22), transparent 60%)",
                  }}
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ctl-yellow text-ctl-black transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <ServiceIcon slug={service.slug} className="h-6 w-6" />
                  </span>
                  <span className="font-display text-5xl font-semibold text-white/10">0{i + 1}</span>
                </div>
                <h3 className="relative mt-10 font-display text-2xl lg:text-3xl font-semibold leading-tight">{service.title}</h3>
                <p className="relative mt-3 text-white/65 leading-relaxed flex-grow">{service.short}</p>
                <span className="relative mt-8 inline-flex items-center gap-2 font-semibold text-ctl-yellow">
                  {c.common.learnMore}
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 rtl:-scale-x-100" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
