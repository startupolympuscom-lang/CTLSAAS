"use client"

import Link from "next/link"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSiteContent } from "@/lib/use-site-content"
import { ServiceIcon } from "@/components/site/service-icon"
import { ContactSection } from "@/components/contact-section"
import { AgentPlayground } from "@/components/demos/agent-playground"
import { ReviewsPlayground } from "@/components/demos/reviews-playground"
import { DocsPlayground } from "@/components/demos/docs-playground"
import { playgroundCopy } from "@/lib/demo/playground-copy"

const demos: Record<string, () => React.ReactNode> = {
  "agent-service-client": () => <AgentPlayground compact />,
  "avis-google": () => <ReviewsPlayground />,
  "indexation-documents": () => <DocsPlayground />,
}

export default function ServiceDetailClient({ slug }: { slug: string }) {
  const { c, language } = useSiteContent()
  const service = c.services.items.find((s) => s.slug === slug)
  if (!service) return null

  const others = c.services.items.filter((s) => s.slug !== slug)

  return (
    <>
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-moroccan-charcoal/70 hover:text-moroccan-charcoal"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            {c.common.backToServices}
          </Link>

          <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-moroccan-yellow">
            <ServiceIcon slug={service.slug} className="h-8 w-8 text-moroccan-charcoal" />
          </div>
          <h1 className="mt-6 text-4xl md:text-5xl font-display font-bold text-moroccan-charcoal leading-tight text-balance">
            {service.title}
          </h1>
          <p className="mt-5 text-xl text-gray-600 leading-relaxed">{service.short}</p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-moroccan-sand/15 p-8">
              <h2 className="text-xs font-bold tracking-widest uppercase text-moroccan-charcoal/60">{c.common.problem}</h2>
              <p className="mt-4 text-lg text-moroccan-charcoal leading-relaxed">{service.problem}</p>
            </div>
            <div className="rounded-2xl bg-moroccan-charcoal p-8 text-white">
              <h2 className="text-xs font-bold tracking-widest uppercase text-moroccan-yellow">{c.common.solution}</h2>
              <p className="mt-4 text-lg leading-relaxed">{service.solution}</p>
            </div>
          </div>

          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-gray-700">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-moroccan-yellow" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl border border-gray-100 p-6 shadow-subtle">
            <p className="text-sm font-bold text-moroccan-charcoal">{service.audienceLabel}</p>
            <p className="mt-1 text-gray-600">{service.audience}</p>
          </div>

          <Button
            asChild
            size="xl"
            className="group mt-10 bg-moroccan-yellow text-moroccan-charcoal hover:bg-moroccan-yellow/90 px-8 py-6 rounded-full shadow-lg font-bold"
          >
            <Link href={service.ctaHref} className="flex items-center gap-3">
              {service.cta}
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
            </Link>
          </Button>

        </div>

        {demos[slug] && (
          <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.5rem] bg-ctl-black p-5 text-white sm:p-8 lg:p-12">
              <span className="text-xs font-bold tracking-[0.25em] text-ctl-yellow">{language === "en" ? "TRY IT" : "ESSAYEZ"}</span>
              <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
                {slug === "agent-service-client"
                  ? playgroundCopy(language).agent.title
                  : slug === "avis-google"
                    ? playgroundCopy(language).reviews.title
                    : playgroundCopy(language).docs.title}
              </h2>
              <p className="mt-2 text-sm text-white/45">{playgroundCopy(language).badge}</p>
              <div className="mt-8">{demos[slug]()}</div>
            </div>
          </div>
        )}

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mt-20 border-t border-gray-100 pt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group rounded-2xl border border-gray-100 p-6 hover:shadow-medium transition-shadow"
              >
                <ServiceIcon slug={other.slug} className="h-6 w-6 text-moroccan-yellow" />
                <p className="mt-3 font-semibold text-moroccan-charcoal leading-snug">{other.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
    </>
  )
}
