"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { ServiceIcon } from "@/components/site/service-icon"
import { ContactSection } from "@/components/contact-section"
import { AgentPlayground } from "@/components/demos/agent-playground"
import { ReviewsPlayground } from "@/components/demos/reviews-playground"
import { InvoiceDemo } from "@/components/demos/invoice-demo"
import { playgroundCopy } from "@/lib/demo/playground-copy"
import { servicePageCopy } from "@/lib/service-page-copy"
import { Dots, ServiceHero, TeamsSection } from "@/components/site/service-sections"
import { AgentCompare, BuildMethod } from "@/components/site/pages/workshops-client"
import { workshopContent } from "@/lib/workshop-content"

const demos: Record<string, () => React.ReactNode> = {
  "agent-service-client": () => <AgentPlayground compact />,
  "avis-google": () => <ReviewsPlayground />,
  "indexation-documents": () => <InvoiceDemo />,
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
      <ServiceHero
        slug={service.slug}
        back={{ href: "/services", label: c.common.backToServices }}
        tag={page?.tag}
        title={service.title}
        lead={service.short}
        text={slug === "ateliers" ? service.solution.replace(/\s*\([^)]*\)(?=\.?$)/, "") : service.solution}
        tools={
          slug === "ateliers"
            ? { label: language === "en" ? "On the tool of your choice" : "Sur l'outil de votre choix", items: c.workshops.tools }
            : undefined
        }
        cta={{ href: service.ctaHref, label: service.cta }}
        secondary={{ href: "/contact", label: labels.write }}
        problemLabel={labels.problemLabel}
        problem={service.problem}
      />

      {/* Live demo */}
      {demo && (
        <section id="demo" className="scroll-mt-24 bg-white pt-20">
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

      {/* Workshops: chatbot vs workflow vs agent vs assistant */}
      {slug === "ateliers" && <AgentCompare w={workshopContent[language]} eyebrow={language === "en" ? "THE RIGHT WORDS" : "LE BON VOCABULAIRE"} />}
      {slug === "ateliers" && <BuildMethod w={workshopContent[language]} />}

      {page && (
        <TeamsSection eyebrow={labels.teamsEyebrow} title={labels.teamsTitle} intro={page.impactIntro} benefits={page.benefits} />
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
