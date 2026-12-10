"use client"

import Link from "next/link"
import { ArrowRight, FileText, MessagesSquare, Star } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { playgroundCopy } from "@/lib/demo/playground-copy"
import { AgentPlayground } from "@/components/demos/agent-playground"
import { ReviewsPlayground } from "@/components/demos/reviews-playground"
import { DocsPlayground } from "@/components/demos/docs-playground"
import { DotField } from "@/components/experience/dot-field"
import { GlowCurve } from "@/components/experience/glow-curve"

export default function PlaygroundClient() {
  const { language } = useSiteContent()
  const p = playgroundCopy(language)
  const en = language === "en"

  const sections = [
    { id: "agent", icon: MessagesSquare, service: "/services/agent-service-client", title: p.agent.title, intro: p.agent.intro, demo: <AgentPlayground /> },
    { id: "avis", icon: Star, service: "/services/avis-google", title: p.reviews.title, intro: p.reviews.intro, demo: <ReviewsPlayground /> },
    { id: "factures", icon: FileText, service: "/services/indexation-documents", title: p.docs.title, intro: p.docs.intro, demo: <DocsPlayground /> },
  ]

  return (
    <div className="bg-ctl-black text-white">
      {/* Hero */}
      <section className="relative -mt-24 overflow-hidden pb-16 pt-36 md:-mt-28 md:pt-44">
        <DotField />
        <GlowCurve className="inset-x-0 bottom-0 h-[70%] w-full opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-[0.25em] text-ctl-yellow">{en ? "TRY IT" : "ESSAYEZ"}</span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.03] text-balance md:text-6xl">
            {en ? "Our agents, in your hands." : "Nos agents, entre vos mains."}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70 md:text-xl">
            {en
              ? "Three services you can test right now, as a customer or as a manager. Type what you like: nothing is sent anywhere."
              : "Trois services à tester maintenant, côté client ou côté gérant. Écrivez ce que vous voulez : rien n'est envoyé nulle part."}
          </p>
          <nav className="mt-10 flex flex-wrap gap-3" aria-label={en ? "Demos" : "Démos"}>
            {sections.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-2 pe-5 ps-2 font-semibold transition-colors hover:border-ctl-yellow"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ctl-yellow text-ctl-black">
                  <s.icon className="h-4 w-4" />
                </span>
                <span className="text-white/50">0{i + 1}</span>
                {s.title}
              </a>
            ))}
          </nav>
          <p className="mt-6 text-xs text-white/40">{p.badge}</p>
        </div>
      </section>

      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-white/10 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-3xl">
                <span className="font-display text-5xl font-semibold text-ctl-yellow">0{i + 1}</span>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-balance md:text-5xl">{s.title}</h2>
                <p className="mt-4 text-lg text-white/65">{s.intro}</p>
              </div>
              <Link href={s.service} className="group inline-flex items-center gap-2 text-sm font-semibold text-ctl-yellow hover:underline">
                {en ? "About this service" : "En savoir plus sur ce service"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
              </Link>
            </div>
            <div className="mt-10">{s.demo}</div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-white/10 py-24">
        <GlowCurve className="inset-0 h-full w-full opacity-50" />
        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-4xl font-semibold leading-tight text-balance md:text-5xl">{p.cta.title}</h2>
          <p className="mt-5 text-lg text-white/65">{p.cta.text}</p>
          <Link
            href="/ateliers"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-ctl-yellow px-8 py-4 font-bold text-ctl-black shadow-[0_0_40px_-8px_rgba(244,210,31,0.7)] transition-transform hover:-translate-y-0.5"
          >
            {p.cta.button}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  )
}
