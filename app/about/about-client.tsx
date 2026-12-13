"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { aboutCopy } from "@/lib/about-copy"
import { publishedArticles } from "@/lib/site-content"
import { Dots } from "@/components/site/service-sections"
import { FounderSection } from "@/components/founder-section"
import { ContactSection } from "@/components/contact-section"

export default function AboutPageClient() {
  const { language } = useSiteContent()
  const a = aboutCopy(language)
  const isPublished = (href?: string) => !!href && publishedArticles.some((p) => href.endsWith(`/${p.slug}`))

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ctl-black pb-20 pt-32 text-white lg:pt-36">
        <div
          className="pointer-events-none absolute inset-y-0 end-0 hidden w-[34%] bg-ctl-yellow lg:block rtl:-scale-x-100"
          style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)" }}
          aria-hidden="true"
        />
        <Dots light className="start-4 top-40 hidden h-40 w-12 lg:block" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-8">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-ctl-yellow">
              <span className="h-2 w-2 rounded-full bg-ctl-yellow" aria-hidden="true" />
              {a.tag}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-balance md:text-5xl lg:text-6xl">{a.title}</h1>
            <p className="mt-6 max-w-2xl border-s-4 border-ctl-yellow ps-5 text-xl font-semibold leading-snug md:text-2xl">{a.lead}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">{a.text}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/ateliers"
                className="group inline-flex items-center gap-3 rounded-full bg-ctl-yellow px-7 py-4 font-bold text-ctl-black transition-transform hover:-translate-y-0.5"
              >
                {a.cta}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
              <Link
                href="/references"
                className="font-semibold text-white underline decoration-ctl-yellow decoration-2 underline-offset-8 hover:text-ctl-yellow"
              >
                {a.secondary}
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-[2rem] bg-white p-8 text-ctl-black shadow-2xl">
              <div className="absolute -top-5 end-8 flex h-10 w-16 items-center justify-center rounded-full bg-ctl-yellow ring-4 ring-ctl-black">
                <Image src="/images/ctl-wordmark-black.png" alt="" width={40} height={22} className="h-auto w-9" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/50">{a.cardLabel}</p>
              <dl className="mt-4 divide-y divide-black/10">
                {a.facts.map((fact) => (
                  <div key={fact.label} className="py-3">
                    <dt className="text-sm text-black/50">{fact.label}</dt>
                    <dd className="mt-0.5 font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Image
              src="/images/neo-mascot.png"
              alt=""
              width={140}
              height={140}
              className="pointer-events-none absolute -bottom-20 -end-6 hidden w-28 lg:block"
            />
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-black/60">
            <span className="h-2 w-2 rounded-full bg-ctl-yellow" aria-hidden="true" />
            {a.stepsEyebrow}
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-ctl-black md:text-5xl">{a.stepsTitle}</h2>

          <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {a.steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ctl-black pt-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-4xl font-bold text-ctl-yellow [-webkit-text-stroke:1px_#1A1A1A]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-ctl-yellow/20 px-3 py-1 text-xs font-bold text-ctl-black">{step.tag}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-ctl-black">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-600">{step.text}</p>
                {isPublished(step.href) && (
                  <Link
                    href={step.href!}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ctl-black underline decoration-ctl-yellow decoration-2 underline-offset-4"
                  >
                    {a.readMore}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className="relative overflow-hidden bg-ctl-yellow py-24 text-ctl-black">
        <Dots className="bottom-10 start-4 hidden h-24 w-24 lg:block" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.25em]">{a.principlesEyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">{a.principlesTitle}</h2>
          </div>
          <ul className="divide-y divide-ctl-black/15 border-y border-ctl-black/15">
            {a.principles.map((p) => (
              <li key={p.title} className="flex gap-4 py-5">
                <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-ctl-black">
                  <ArrowRight className="h-4 w-4 text-ctl-yellow rtl:rotate-180" />
                </span>
                <div>
                  <p className="text-lg font-bold">{p.title}</p>
                  <p className="mt-1 text-ctl-black/75">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FounderSection />
      <ContactSection />
    </>
  )
}
