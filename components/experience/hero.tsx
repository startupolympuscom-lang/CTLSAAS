"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { experienceContent } from "@/lib/experience-content"
import { ServiceIcon } from "@/components/site/service-icon"
import { DotField } from "./dot-field"
import { GlowCurve } from "./glow-curve"
import { usePrefersReducedMotion } from "./hooks"

const liveLogs = {
  fr: [
    { agent: "agent_avis", action: "réponse publiée", detail: "1,2 s" },
    { agent: "agent_client", action: "commande suivie", detail: "darija" },
    { agent: "neo_docs", action: "facture → ERP", detail: "via API" },
    { agent: "agent_sav", action: "ticket créé", detail: "TCK-1042" },
  ],
  en: [
    { agent: "review_agent", action: "reply posted", detail: "1.2 s" },
    { agent: "service_agent", action: "order tracked", detail: "darija" },
    { agent: "neo_docs", action: "invoice → ERP", detail: "via API" },
    { agent: "support_agent", action: "ticket created", detail: "TCK-1042" },
  ],
}

function LiveLog({ language, reduced }: { language: string; reduced: boolean }) {
  const logs = language === "en" ? liveLogs.en : liveLogs.fr
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % logs.length), 2600)
    return () => window.clearInterval(id)
  }, [reduced, logs.length])
  const log = logs[index]
  return (
    <div
      dir="ltr"
      className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs text-white/70 backdrop-blur"
      aria-hidden="true"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <span className="text-white/40">live</span>
      <span key={index} className="animate-ctl-pop whitespace-nowrap">
        <span className="text-ctl-yellow">{log.agent}</span>
        <span className="text-white/40"> › </span>
        {log.action}
        <span className="text-emerald-400"> · {log.detail}</span>
      </span>
    </div>
  )
}

const chipPositions = [
  "top-[20%] -left-6",
  "top-[14%] -right-4",
  "bottom-[22%] left-0",
  "bottom-[6%] right-[4%]",
]

export function ExperienceHero() {
  const { c, language } = useSiteContent()
  const x = experienceContent[language]
  const reduced = usePrefersReducedMotion()

  const stageRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [greeting, setGreeting] = useState(0)
  const [hop, setHop] = useState(0)

  // Neo cycles through his greetings in four languages.
  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setGreeting((g) => (g + 1) % x.neoGreetings.length), 2800)
    return () => window.clearInterval(id)
  }, [reduced, x.neoGreetings.length])

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse") return
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: Math.max(-0.5, Math.min(0.5, px)), y: Math.max(-0.5, Math.min(0.5, py)) })
  }

  const onNeoClick = () => {
    setHop((h) => h + 1)
    setGreeting((g) => (g + 1) % x.neoGreetings.length)
  }

  const greetingText = x.neoGreetings[greeting]
  const greetingRtl = /[؀-ۿ]/.test(greetingText)

  return (
    <section
      id="hero"
      onPointerMove={onPointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative -mt-24 md:-mt-28 overflow-hidden bg-ctl-black pt-36 md:pt-44 pb-20 lg:pb-28 text-white"
    >
      <DotField />
      <GlowCurve className="inset-x-0 bottom-0 h-[70%] w-full opacity-80" />
      <div className="pointer-events-none absolute -right-40 top-10 h-[40rem] w-[40rem] rounded-full bg-ctl-yellow/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center gap-12 lg:gap-6">
          <div className="text-center lg:text-start">
            <LiveLog language={language} reduced={reduced} />

            <h1 className="mt-8 font-display text-[2.6rem] leading-[1.02] sm:text-6xl xl:text-[4.25rem] font-semibold tracking-tight text-balance">
              {c.hero.titlePrefix} <span className="text-ctl-yellow">{c.hero.titleHighlight}</span>
            </h1>
            <p className="mt-7 text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mx-auto lg:mx-0 text-pretty">
              {c.hero.description}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <Link
                href="/ateliers"
                className="group inline-flex items-center gap-3 rounded-full bg-ctl-yellow px-8 py-4 font-bold text-ctl-black shadow-[0_0_40px_-8px_rgba(244,210,31,0.7)] transition-all hover:shadow-[0_0_60px_-6px_rgba(244,210,31,0.9)] hover:-translate-y-0.5"
              >
                {c.hero.primaryCta}
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ctl-black text-ctl-yellow transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </Link>
              <a
                href="#demo"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition-colors hover:border-ctl-yellow hover:text-ctl-yellow"
              >
                {experienceContent[language].demo.eyebrow}
                <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Neo stage */}
          <div ref={stageRef} className="relative mx-auto aspect-square w-full max-w-[560px]" style={{ perspective: "1200px" }}>
            <div className="absolute inset-[12%] rounded-full bg-ctl-yellow" aria-hidden="true" />
            <div className="absolute inset-[6%] rounded-full border border-ctl-yellow/30" aria-hidden="true" />
            <div className="absolute inset-0 rounded-full border border-dashed border-white/10 animate-[spin_60s_linear_infinite] motion-reduce:animate-none" aria-hidden="true" />

            {/* Speech bubble */}
            <div
              className="absolute left-1/2 top-[2%] z-20 -translate-x-1/2 transition-transform duration-300"
              style={{ transform: `translate(calc(-50% + ${tilt.x * -18}px), ${tilt.y * -12}px)` }}
            >
              <div
                key={greeting}
                dir={greetingRtl ? "rtl" : "ltr"}
                className="animate-ctl-pop whitespace-nowrap rounded-2xl rounded-bl-sm bg-white px-5 py-3 font-display text-lg font-semibold text-ctl-black shadow-2xl"
                aria-live="polite"
              >
                {greetingText}
              </div>
            </div>

            <button
              type="button"
              onClick={onNeoClick}
              aria-label={x.neoClickHint}
              className="absolute inset-0 z-10 flex items-center justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-ctl-yellow/60 rounded-full"
            >
              <div
                className="transition-transform duration-200 ease-out will-change-transform"
                style={{ transform: `rotateY(${tilt.x * 22}deg) rotateX(${tilt.y * -16}deg) translate3d(${tilt.x * 16}px, ${tilt.y * 10}px, 0)` }}
              >
                <div key={hop} className={hop ? "animate-ctl-hop" : "animate-hero-float"}>
                  <Image
                    src="/images/neo-mascot.png"
                    alt="Neo, la mascotte IA de CTL"
                    width={520}
                    height={520}
                    priority
                    className="w-[68%] mx-auto h-auto drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)] select-none"
                    draggable={false}
                  />
                </div>
              </div>
            </button>

            <span className="absolute bottom-[1%] left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/70 backdrop-blur">
              {x.neoClickHint}
            </span>

            {/* The 4 services as floating glass chips (desktop) */}
            {c.services.items.map((service, i) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`hidden lg:flex absolute z-20 max-w-[13rem] items-center gap-3 rounded-2xl border border-white/15 bg-ctl-black/60 px-4 py-3 text-sm font-semibold leading-snug text-white backdrop-blur-md transition-colors hover:border-ctl-yellow hover:text-ctl-yellow ${chipPositions[i]}`}
                style={{ transform: `translate3d(${tilt.x * (i % 2 ? -26 : 26)}px, ${tilt.y * (i < 2 ? -20 : 20)}px, 0)` }}
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-ctl-yellow text-ctl-black">
                  <ServiceIcon slug={service.slug} className="h-4 w-4" />
                </span>
                {service.title.replace(/ \(Neo Docs\)/, "")}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
