"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { experienceContent } from "@/lib/experience-content"
import { useSiteContent } from "@/lib/use-site-content"
import { Reveal } from "./reveal"

/** The discovery-workshop offer as a tilting yellow ticket with a tear-off stub. */
export function WorkshopTicket() {
  const { language } = useSiteContent()
  const t = experienceContent[language].ticket
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const rect = e.currentTarget.getBoundingClientRect()
    setTilt({ x: (e.clientX - rect.left) / rect.width - 0.5, y: (e.clientY - rect.top) / rect.height - 0.5 })
  }

  return (
    <section className="relative overflow-hidden bg-ctl-black py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ctl-yellow/15 blur-[120px]" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" style={{ perspective: "1400px" }}>
        <Reveal>
          <div
            onPointerMove={onMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
            className="relative flex flex-col md:flex-row overflow-hidden rounded-[2rem] bg-ctl-yellow text-ctl-black shadow-[0_40px_80px_-20px_rgba(244,210,31,0.35)] transition-transform duration-200 ease-out"
            style={{ transform: `rotateY(${tilt.x * 8}deg) rotateX(${tilt.y * -8}deg)` }}
          >
            <div className="relative flex-1 p-8 sm:p-12">
              <span className="text-xs font-bold tracking-[0.25em]">{t.eyebrow}</span>
              <h2 className="mt-4 max-w-xl font-display text-4xl md:text-5xl font-semibold leading-[1.05]">{t.title}</h2>
              <ul className="mt-8 flex flex-wrap gap-2 lg:max-w-[calc(100%-12rem)] xl:max-w-[calc(100%-15rem)]">
                {t.details.map((d) => (
                  <li key={d} className="rounded-full bg-ctl-black px-4 py-2 text-sm font-semibold text-white">
                    {d}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="group mt-10 inline-flex items-center gap-3 rounded-full bg-ctl-black px-7 py-4 font-bold text-ctl-yellow transition-transform hover:-translate-y-0.5"
              >
                {t.cta}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
              <Image
                src="/images/neo-mascot.png"
                alt=""
                width={260}
                height={260}
                className="pointer-events-none absolute -bottom-6 end-4 hidden w-44 lg:block xl:w-56"
              />
            </div>

            {/* Perforation + stub */}
            <div className="relative flex items-center justify-center border-t-2 border-dashed border-ctl-black/30 md:border-t-0 md:border-s-2 px-10 py-10 md:w-64">
              <span className="absolute -top-5 -start-5 hidden h-10 w-10 rounded-full bg-ctl-black md:block" aria-hidden="true" />
              <span className="absolute -bottom-5 -start-5 hidden h-10 w-10 rounded-full bg-ctl-black md:block" aria-hidden="true" />
              <div className="text-center md:-rotate-90 md:whitespace-nowrap">
                <p className="font-display text-6xl font-bold leading-none">{t.price}</p>
                <p className="mt-2 text-sm font-bold uppercase tracking-[0.2em]">{t.stub}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
