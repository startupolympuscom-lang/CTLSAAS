"use client"

import Link from "next/link"
import { ArrowRight, Check, Play } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { ServiceIcon } from "@/components/site/service-icon"
import { Dots } from "@/components/site/service-sections"
import { ServicesOrbit } from "@/components/site/services-orbit"
import { ContactSection } from "@/components/contact-section"

export default function ServicesClient() {
  const { c, language } = useSiteContent()
  const tryLabel = language === "en" ? "Try the prototype" : language === "ar" ? "جرّب النموذج" : "Tester le prototype"
  const labLabel = language === "en" ? "Discover CTL Lab" : language === "ar" ? "اكتشف CTL Lab" : "Découvrir CTL Lab"
  const items = c.services.items

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ctl-black pb-20 pt-32 text-white lg:pt-36">
        <div
          className="pointer-events-none absolute inset-y-0 end-0 hidden w-[28%] bg-ctl-yellow lg:block rtl:-scale-x-100"
          style={{ clipPath: "polygon(40% 0, 100% 0, 100% 100%, 0 100%)" }}
          aria-hidden="true"
        />
        <Dots light className="start-4 top-40 hidden h-40 w-12 lg:block" />
        <ServicesOrbit
          slugs={items.map((s) => s.slug)}
          className="absolute end-[5%] top-1/2 hidden w-[21rem] -translate-y-[42%] lg:block xl:end-[7%] xl:w-[25rem]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-ctl-yellow">
            <span className="h-2 w-2 rounded-full bg-ctl-yellow" aria-hidden="true" />
            {c.common.eyebrowServices}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] md:text-5xl lg:text-6xl">{c.services.pageTitle}</h1>
          <p className="mt-6 max-w-2xl border-s-4 border-ctl-yellow ps-5 text-xl font-semibold leading-snug md:text-2xl">{c.services.title}</p>

          <nav className="mt-12 grid max-w-4xl gap-3 sm:grid-cols-2 lg:max-w-[60%]">
            {items.map((s, i) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-ctl-yellow"
              >
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-ctl-yellow">
                  <ServiceIcon slug={s.slug} className="h-5 w-5 text-ctl-black" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-white/40">{String(i + 1).padStart(2, "0")}</span>
                  <span className="block font-semibold leading-snug">{s.title}</span>
                </span>
                <ArrowRight className="ms-auto h-4 w-4 flex-shrink-0 rotate-90 text-white/40 transition-colors group-hover:text-ctl-yellow" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* One block per service */}
      {items.map((s, i) => {
        const flip = i % 2 === 1
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={`relative scroll-mt-24 overflow-hidden py-24 ${flip ? "bg-ctl-gray/60" : "bg-white"}`}
          >
            <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
              <div className={flip ? "lg:order-2" : ""}>
                <span className="font-display text-6xl font-bold text-ctl-yellow [-webkit-text-stroke:1.5px_#1A1A1A]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-ctl-black md:text-4xl">{s.title}</h2>
                <p className="mt-4 text-lg font-semibold text-ctl-black">{s.short}</p>

                <div className="mt-8 space-y-6">
                  <div className="border-s-4 border-ctl-coral ps-5">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-ctl-coral">{c.common.problem}</p>
                    <p className="mt-2 leading-relaxed text-gray-700">{s.problem}</p>
                  </div>
                  <div className="border-s-4 border-ctl-yellow ps-5">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-ctl-black/60">{c.common.solution}</p>
                    <p className="mt-2 leading-relaxed text-gray-700">{s.solution}</p>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                  {s.slug === "ateliers" ? (
                    <Link
                      href={`/services/${s.slug}`}
                      className="group inline-flex items-center gap-3 rounded-full bg-ctl-black px-7 py-4 font-bold text-white transition-transform hover:-translate-y-0.5"
                    >
                      {labLabel}
                      <ArrowRight className="h-5 w-5 text-ctl-yellow transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                    </Link>
                  ) : (
                    <Link
                      href={`/services/${s.slug}#demo`}
                      className="group inline-flex items-center gap-3 rounded-full bg-ctl-black py-2.5 pe-7 ps-2.5 font-bold text-white transition-transform hover:-translate-y-0.5"
                    >
                      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ctl-yellow">
                        <span className="absolute inset-0 animate-ping rounded-full bg-ctl-yellow/60 [animation-duration:2s]" aria-hidden="true" />
                        <Play className="relative h-4 w-4 fill-ctl-black text-ctl-black" />
                      </span>
                      {tryLabel}
                    </Link>
                  )}
                  <Link
                    href={s.ctaHref}
                    className="font-semibold text-ctl-black underline decoration-ctl-yellow decoration-2 underline-offset-8"
                  >
                    {s.cta}
                  </Link>
                </div>
              </div>

              <div className={`relative ${flip ? "lg:order-1" : ""}`}>
                <div
                  className={`pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-ctl-yellow ${flip ? "-rotate-2" : "rotate-2"}`}
                  aria-hidden="true"
                />
                <div className="relative rounded-[2rem] bg-ctl-black p-8 text-white shadow-2xl lg:p-10">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ctl-yellow">
                      <ServiceIcon slug={s.slug} className="h-8 w-8 text-ctl-black" />
                    </span>
                    <Dots light className="relative end-0 top-0 h-12 w-24" />
                  </div>
                  <ul className="mt-8 space-y-4">
                    {s.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-ctl-yellow/15">
                          <Check className="h-3.5 w-3.5 text-ctl-yellow" />
                        </span>
                        <span className="text-white/90">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <ContactSection />
    </>
  )
}
