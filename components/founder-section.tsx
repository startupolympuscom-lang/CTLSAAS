"use client"

import Image from "next/image"
import Link from "next/link"
import { Quote, User } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

function Dots({ className }: { className: string }) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      style={{ backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.18) 1.5px, transparent 1.5px)", backgroundSize: "16px 16px" }}
      aria-hidden="true"
    />
  )
}

/** Big curly quote mark, drawn in the brand yellow. */
function QuoteMark({ className, flip = false }: { className: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 64 48" className={`${className} ${flip ? "rotate-180" : ""}`} aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 48V28C0 12 8 3 24 0l3 7c-8 3-12 8-12 15h12v26H0Zm37 0V28c0-16 8-25 24-28l3 7c-8 3-12 8-12 15h12v26H37Z"
      />
    </svg>
  )
}

export function FounderSection() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-[#f6f5f2] pt-20 lg:pt-24" aria-labelledby="founder-title">
      <h2 id="founder-title" className="sr-only">
        {t.home.founderWordTitle}
      </h2>
      <Dots className="left-4 top-1/3 hidden h-40 w-12 lg:block" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-end gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-0 lg:px-8">
        {/* Quote */}
        <div className="relative pb-4 lg:pb-20" dir="auto">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-black/50">{t.home.founderWordTitle}</p>

          <div className="relative mt-10 rounded-[2rem] border-2 border-ctl-yellow/70 px-6 pb-10 pt-14 sm:px-10 [border-bottom-color:transparent] [border-right-color:transparent] rtl:[border-left-color:transparent] rtl:[border-right-color:rgb(244_210_31/0.7)]">
            <QuoteMark className="absolute -top-7 start-6 h-12 w-16 bg-[#f6f5f2] px-1 text-ctl-yellow sm:h-14 sm:w-20" />
            <blockquote className="font-display text-3xl font-semibold leading-[1.2] text-ctl-black text-balance sm:text-4xl sm:leading-[1.2] lg:text-[3.1rem] lg:leading-[1.15]">
              {t.home.founderQuote} <span className="text-ctl-yellow">{t.home.founderQuoteHighlight}</span>
            </blockquote>
            <QuoteMark flip className="absolute -bottom-6 end-4 h-10 w-14 text-ctl-yellow sm:h-12 sm:w-16" />
          </div>

          <div className="mt-6 h-px w-2/3 bg-gradient-to-r from-ctl-yellow to-transparent rtl:bg-gradient-to-l" />

          <div className="mt-8 flex items-center gap-5">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-ctl-black">
              <User className="h-6 w-6 text-ctl-yellow" aria-hidden="true" />
            </div>
            <div className="border-s-2 border-ctl-yellow ps-5">
              <p className="font-display text-xl font-bold text-ctl-black">{t.home.founderName}</p>
              <p className="font-semibold text-[#d9a400]">{t.home.founderTitle}</p>
              <Link
                href="/actualites/ccis-rabat-sale-kenitra"
                className="mt-1 block text-sm text-black/60 underline decoration-ctl-yellow decoration-2 underline-offset-4 hover:text-ctl-black"
              >
                {t.home.founderContext}
              </Link>
            </div>
          </div>
        </div>

        {/* Photo on a slanted yellow panel */}
        <div className="relative h-[26.25rem] sm:h-[32.5rem] lg:h-[37.5rem]">
          <div
            className="absolute inset-y-0 -end-[30vw] start-[2%] bg-ctl-yellow"
            style={{ clipPath: "polygon(24% 0, 100% 0, 100% 100%, 0 100%)" }}
            aria-hidden="true"
          />
          <div className="absolute bottom-0 top-[9%] -end-4 start-[20%] overflow-hidden rounded-tr-[2.5rem] sm:-end-6 lg:-end-8" style={{ clipPath: "polygon(14% 0, 100% 0, 100% 100%, 0 100%)" }}>
            <Image
              src="/images/hamza-benthami-hd.jpg"
              alt="Mohamed Hamza Benthami, fondateur de CTL, à la CCIS Rabat-Salé-Kénitra"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-top"
            />
          </div>
          <Dots className="end-2 top-24 h-24 w-28 opacity-70" />
          {/* Speech bubble */}
          <div className="absolute end-6 top-10 flex h-16 w-16 items-center justify-center rounded-full rounded-bl-md bg-ctl-black shadow-xl sm:h-20 sm:w-20" aria-hidden="true">
            <Quote className="h-7 w-7 fill-ctl-yellow text-ctl-yellow sm:h-8 sm:w-8" />
          </div>
        </div>
      </div>

      {/* Bottom brand bar */}
      <div className="relative flex h-3" aria-hidden="true">
        <div className="flex-1 bg-ctl-yellow" />
        <div className="w-1/4 bg-ctl-black" />
      </div>
    </section>
  )
}
