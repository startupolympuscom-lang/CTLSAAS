"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { ServiceIcon } from "@/components/site/service-icon"
import { ContactSection } from "@/components/contact-section"
import { AgentPlayground } from "@/components/demos/agent-playground"
import { ReviewsPlayground } from "@/components/demos/reviews-playground"
import { InvoiceDemo } from "@/components/demos/invoice-demo"
import { playgroundCopy } from "@/lib/demo/playground-copy"
import { servicePageCopy } from "@/lib/service-page-copy"

const demos: Record<string, () => React.ReactNode> = {
  "agent-service-client": () => <AgentPlayground compact />,
  "avis-google": () => <ReviewsPlayground />,
  "indexation-documents": () => <InvoiceDemo />,
}

function Dots({ className, light = false }: { className: string; light?: boolean }) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle, ${light ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.18)"} 1.5px, transparent 1.5px)`,
        backgroundSize: "16px 16px",
      }}
      aria-hidden="true"
    />
  )
}

export default function ServiceDetailClient({ slug }: { slug: string }) {
  const { c, language } = useSiteContent()
  const service = c.services.items.find((s) => s.slug === slug)
  if (!service) return null

  const { pages, labels } = servicePageCopy(language)
  const page = pages[slug]
  const others = c.services.items.filter((s) => s.slug !== slug)
  const demo = demos[slug]
  const playground = playgroundCopy(language)
  const demoTitle =
    slug === "agent-service-client"
      ? playground.agent.title
      : slug === "avis-google"
        ? playground.reviews.title
        : playground.docs.title
  const details = page?.capabilities ?? service.points.map((p) => ({ title: p, text: "" }))

  return (
    <>
      {/* Hero: dark, with the CTL yellow slab on the side */}
      <section className="relative overflow-hidden bg-ctl-black pb-20 pt-32 text-white lg:pt-36">
        <div
          className="pointer-events-none absolute inset-y-0 end-0 hidden w-[34%] bg-ctl-yellow lg:block"
          style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)" }}
          aria-hidden="true"
        />
        <Dots light className="start-4 top-40 hidden h-40 w-12 lg:block" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-8">
          <div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              {c.common.backToServices}
            </Link>

            {page && (
              <p className="mt-10 flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-ctl-yellow">
                <span className="h-2 w-2 rounded-full bg-ctl-yellow" aria-hidden="true" />
                {page.tag}
              </p>
            )}
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-balance md:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            <p className="mt-6 max-w-2xl border-s-4 border-ctl-yellow ps-5 text-xl font-semibold leading-snug md:text-2xl">
              {service.short}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">{service.solution}</p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href={service.ctaHref}
                className="group inline-flex items-center gap-3 rounded-full bg-ctl-yellow px-7 py-4 font-bold text-ctl-black transition-transform hover:-translate-y-0.5"
              >
                {service.cta}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
              <Link href="/contact" className="font-semibold text-white underline decoration-ctl-yellow decoration-2 underline-offset-8 hover:text-ctl-yellow">
                {labels.write}
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-[2rem] bg-white p-8 text-ctl-black shadow-2xl">
              <div className="absolute -top-6 end-8 flex h-14 w-14 items-center justify-center rounded-full bg-ctl-black ring-4 ring-ctl-yellow">
                <ServiceIcon slug={service.slug} className="h-6 w-6 text-ctl-yellow" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ctl-coral">{labels.problemLabel}</p>
              <p className="mt-3 text-lg font-medium leading-relaxed">{service.problem}</p>
              <div className="mt-6 border-t border-gray-100 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ctl-black/50">{service.audienceLabel}</p>
                <p className="mt-2 leading-relaxed text-gray-600">{service.audience}</p>
              </div>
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

      {/* Live demo */}
      {demo && (
        <section className="bg-white pt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.5rem] bg-ctl-black p-5 text-white sm:p-8 lg:p-12">
              <span className="text-xs font-bold tracking-[0.25em] text-ctl-yellow">{labels.tryEyebrow}</span>
              <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">{demoTitle}</h2>
              <p className="mt-2 text-sm text-white/45">{playground.badge}</p>
              <div className="mt-8">{demo()}</div>
            </div>
          </div>
        </section>
      )}

      {/* In practice: numbered points */}
      <section className="relative overflow-hidden bg-white py-24">
        <Dots className="end-6 top-16 hidden h-24 w-28 lg:block" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-ctl-black/60">
            <span className="h-2 w-2 rounded-full bg-ctl-yellow" aria-hidden="true" />
            {labels.practiceEyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-ctl-black md:text-5xl">
            {labels.practiceTitle}
          </h2>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {details.map((detail, i) => (
              <li key={detail.title} className="border-t-2 border-ctl-black pt-6">
                <span className="font-display text-5xl font-semibold leading-none text-ctl-yellow [-webkit-text-stroke:1px_#1A1A1A]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold text-ctl-black">{detail.title}</h3>
                {detail.text && <p className="mt-2 leading-relaxed text-gray-600">{detail.text}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What changes for the teams */}
      {page && (
        <section className="relative overflow-hidden bg-ctl-yellow py-24 text-ctl-black">
          <Dots className="start-4 bottom-10 hidden h-24 w-24 lg:block" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
            <div>
              <p className="text-xs font-bold tracking-[0.25em]">{labels.teamsEyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">{labels.teamsTitle}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ctl-black/75">{page.impactIntro}</p>
            </div>
            <ul className="divide-y divide-ctl-black/15 border-y border-ctl-black/15">
              {page.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-4 py-5 text-lg font-semibold">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-ctl-black">
                    <ArrowRight className="h-4 w-4 text-ctl-yellow rtl:rotate-180" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="bg-[#f6f5f2] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-ctl-black md:text-3xl">{labels.moreTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group flex flex-col rounded-3xl bg-white p-7 shadow-subtle transition-transform hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ctl-yellow">
                  <ServiceIcon slug={other.slug} className="h-6 w-6 text-ctl-black" />
                </div>
                <p className="mt-5 font-bold leading-snug text-ctl-black">{other.title}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{other.short}</p>
                <ArrowRight className="mt-5 h-5 w-5 text-ctl-black transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
