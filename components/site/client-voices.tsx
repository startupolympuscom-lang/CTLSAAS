"use client"

import { useState } from "react"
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

type Quote = (typeof partnerVoices)[number]
type Voice = { ref: { id: string; client: string; logo?: string; url?: string }; quote: Quote }
type Language = keyof typeof copy

function VoiceCard({ group, language, withPartners }: { group: Voice[]; language: Language; withPartners: boolean }) {
  const [active, setActive] = useState(0)
  const { ref } = group[active]
  const localized = (q: Quote) => {
    const text = (language === "en" && q.quoteEn) || (language === "ar" && q.quoteAr) || q.quote
    const role = (language === "en" && q.roleEn) || (language === "ar" && q.roleAr) || q.role
    const textLang = text === q.quoteEn ? "en" : text === q.quoteAr ? "ar" : "fr"
    return { text, role, textLang }
  }
  const tile = "flex h-14 w-28 flex-shrink-0 items-center justify-center rounded-xl bg-white px-3"
  const img = ref.logo && <img src={tileLogos[ref.id] ?? ref.logo} alt={ref.client} className="max-h-11 w-auto max-w-full object-contain" />
  const logo =
    ref.logo &&
    (ref.url ? (
      <a href={ref.url} target="_blank" rel="noopener noreferrer" aria-label={ref.client} className={`${tile} transition-opacity hover:opacity-80`}>
        {img}
      </a>
    ) : (
      <span className={tile}>{img}</span>
    ))

  return (
    <figure className="group relative flex h-full flex-col rounded-[2rem] border border-white/10 bg-ctl-charcoal p-8 transition-colors duration-300 hover:border-ctl-yellow/50 lg:p-10">
      {withPartners ? (
        <div className="flex items-start justify-between gap-6">
          <QuoteMark className="h-9 w-12 text-ctl-yellow" />
          {logo}
        </div>
      ) : (
        <QuoteMark className="h-9 w-12 text-ctl-yellow" />
      )}
      {/* All quotes of the card share one grid cell, so the card keeps the height of the longest one. */}
      <div className="mt-6 grid flex-1">
        {group.map(({ quote }, j) => {
          const { text, textLang } = localized(quote)
          return (
            <blockquote
              key={quote.author}
              lang={textLang}
              dir={textLang === "ar" ? "rtl" : "ltr"}
              aria-hidden={j !== active}
              className={`[grid-area:1/1] text-start text-lg leading-relaxed text-white/90 transition-opacity duration-300 md:text-xl ${j === active ? "opacity-100" : "invisible opacity-0"}`}
            >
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
          )
        })}
      </div>
      {group.length > 1 && (
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label={ref.client}>
          {group.map(({ quote }, j) => (
            <button
              key={quote.author}
              type="button"
              role="tab"
              aria-selected={j === active}
              onClick={() => setActive(j)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                j === active ? "bg-ctl-yellow text-ctl-black" : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
              }`}
            >
              {quote.author}
            </button>
          ))}
        </div>
      )}
      <figcaption className={`${group.length > 1 ? "mt-6" : "mt-10"} flex items-center justify-between gap-6 border-t border-white/10 pt-6`}>
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-ctl-yellow font-display text-sm font-bold text-ctl-black">
            {group[active].quote.author
              .replace(/[[\]]/g, "")
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")}
          </span>
          <div>
            <p className="font-semibold text-white">{group[active].quote.author}</p>
            <p className="text-sm text-white/50">
              {localized(group[active].quote).role}, {ref.client}
            </p>
          </div>
        </div>
        {!withPartners && logo}
      </figcaption>
    </figure>
  )
}

/** Client websites, opened when the logo of a testimonial is clicked. */
const clientSites: Record<string, string> = {
  electroplanet: "https://www.electroplanet.ma/",
  salidor: "https://salidor.com/",
}

/** Client testimonials, on their own dark band. Only quotes that have been sent and approved are shown.
 *  With `withPartners` (the /references page), partner quotes are added and the cards go 3 per row. */
export function ClientVoices({ showLink = false, withPartners = false }: { showLink?: boolean; withPartners?: boolean }) {
  const { c, language } = useSiteContent()
  const t = copy[language]
  const clientVoices: Voice[] = c.references.items
    .map((ref) => ({ ref: { ...ref, url: clientSites[ref.id] }, quote: testimonials[ref.id as keyof typeof testimonials] as Quote }))
    .filter((v) => v.quote?.quote)
  const voices: Voice[] = withPartners
    ? [...clientVoices, ...partnerVoices.map((p) => ({ ref: { id: p.id, client: p.name, logo: p.logo, url: p.url }, quote: p }))]
    : clientVoices

  if (voices.length === 0) return null

  // Quotes that share a `group` (e.g. two people from the same organisation) go in one card, with a switch.
  const cards: Voice[][] = []
  for (const v of voices) {
    const key = v.quote.group
    const existing = key ? cards.find((g) => g[0].quote.group === key) : undefined
    if (existing) existing.push(v)
    else cards.push([v])
  }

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
          {cards.map((group, i) => (
            <Reveal key={group[0].ref.id} delay={i * 120} className="h-full">
              <VoiceCard group={group} language={language} withPartners={withPartners} />
            </Reveal>
          ))}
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
