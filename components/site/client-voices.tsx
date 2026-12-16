"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { partnerVoices, testimonials } from "@/lib/site-content"
import { useSiteContent } from "@/lib/use-site-content"
import { Reveal } from "@/components/experience/reveal"

const copy = {
  fr: { eyebrow: "ILS EN PARLENT", title: "Ce que nos clients disent de CTL", referencesTitle: "Ce qu'ils disent de CTL", link: "Voir nos références" },
  en: { eyebrow: "IN THEIR WORDS", title: "What our clients say about CTL", referencesTitle: "What they say about CTL", link: "See our references" },
  ar: { eyebrow: "بكلماتهم", title: "ما يقوله عملاؤنا عن CTL", referencesTitle: "ما يقولونه عن CTL", link: "اطلع على مراجعنا" },
}

/** Logos that read better on the small white tile than the default ones. */
const tileLogos: Record<string, string> = { electroplanet: "/images/logos/electroplanet-red.png" }

function QuoteMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 48V28C0 12 8 3 24 0l3 7c-8 3-12 8-12 15h12v26H0Zm37 0V28c0-16 8-25 24-28l3 7c-8 3-12 8-12 15h12v26H37Z"
      />
    </svg>
  )
}

/** Client testimonials, on their own dark band. Only quotes that have been sent and approved are shown.
 *  With `withPartners` (the /references page), partner quotes are added and the cards go 3 per row. */
export function ClientVoices({ showLink = false, withPartners = false }: { showLink?: boolean; withPartners?: boolean }) {
  const { c, language } = useSiteContent()
  const t = copy[language]
  const clientVoices = c.references.items
    .map((ref) => ({ ref, quote: testimonials[ref.id as keyof typeof testimonials] as (typeof partnerVoices)[number] }))
    .filter((v) => v.quote?.quote)
  const voices = withPartners
    ? [...clientVoices, ...partnerVoices.map((p) => ({ ref: { id: p.id, client: p.name, logo: p.logo }, quote: p }))]
    : clientVoices

  if (voices.length === 0) return null

  return (
    <section className="relative overflow-hidden bg-ctl-black py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ backgroundImage: "radial-gradient(circle, rgba(244,210,31,0.18) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.25em] text-ctl-yellow">{t.eyebrow}</span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] text-white md:text-5xl">{withPartners ? t.referencesTitle : t.title}</h2>
        </Reveal>

        <div className={`mt-14 grid grid-cols-1 gap-6 ${withPartners ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {voices.map(({ ref, quote }, i) => {
            const role = (language === "en" && quote.roleEn) || (language === "ar" && quote.roleAr) || quote.role
            const text = (language === "en" && quote.quoteEn) || (language === "ar" && quote.quoteAr) || quote.quote
            const textLang = text === quote.quoteEn ? "en" : text === quote.quoteAr ? "ar" : "fr"
            return (
              <Reveal key={ref.id} delay={i * 120} className="h-full">
                <figure className="group relative flex h-full flex-col rounded-[2rem] border border-white/10 bg-ctl-charcoal p-8 transition-colors duration-300 hover:border-ctl-yellow/50 lg:p-10">
                  {withPartners ? (
                    <div className="flex items-start justify-between gap-6">
                      <QuoteMark className="h-9 w-12 text-ctl-yellow" />
                      {ref.logo && (
                        <span className="flex h-14 w-28 flex-shrink-0 items-center justify-center rounded-xl bg-white px-3">
                          <img src={tileLogos[ref.id] ?? ref.logo} alt={ref.client} className="max-h-11 w-auto max-w-full object-contain" />
                        </span>
                      )}
                    </div>
                  ) : (
                    <QuoteMark className="h-9 w-12 text-ctl-yellow" />
                  )}
                  <blockquote lang={textLang} dir={textLang === "ar" ? "rtl" : "ltr"} className="mt-6 flex-1 text-start text-lg leading-relaxed text-white/90 md:text-xl">
                    {quote.link && text.includes(quote.link.text) ? (
                      <>
                        {text.split(quote.link.text)[0]}
                        <Link href={quote.link.href} className="whitespace-nowrap font-semibold text-ctl-yellow underline underline-offset-4 transition-colors hover:text-white">
                          {quote.link.text}
                        </Link>
                        {text.split(quote.link.text).slice(1).join(quote.link.text)}
                      </>
                    ) : (
                      text
                    )}
                  </blockquote>
                  <figcaption className="mt-10 flex items-center justify-between gap-6 border-t border-white/10 pt-6">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-ctl-yellow font-display text-sm font-bold text-ctl-black">
                        {quote.author
                          .replace(/[[\]]/g, "")
                          .split(" ")
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-white">{quote.author}</p>
                        <p className="text-sm text-white/50">
                          {role}, {ref.client}
                        </p>
                      </div>
                    </div>
                    {ref.logo && !withPartners && (
                      <span className="flex h-14 w-28 flex-shrink-0 items-center justify-center rounded-xl bg-white px-3">
                        <img src={tileLogos[ref.id] ?? ref.logo} alt={ref.client} className="max-h-11 w-auto max-w-full object-contain" />
                      </span>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>

        {showLink && (
          <Link
            href="/references"
            className="mt-10 inline-flex items-center gap-2 font-semibold text-ctl-yellow transition-colors hover:text-white"
          >
            {t.link}
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  )
}
