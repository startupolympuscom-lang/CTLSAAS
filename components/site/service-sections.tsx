"use client"

import Image from "next/image"
import { WorkflowBackdrop } from "@/components/site/workflow-backdrop"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { ServiceIcon } from "@/components/site/service-icon"
import { ToolLogo } from "@/components/site/tool-logo"
import type { ServiceSlug } from "@/lib/site-content"

export function Dots({ className, light = false }: { className: string; light?: boolean }) {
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

/** Brand colours of the tools, used for their logo tiles. */
const toolColors: Record<string, string> = {
  n8n: "#EA4B71",
  "Power Automate": "#0066FF",
  "SAP Joule": "#0070F2",
}

interface ServiceHeroProps {
  slug: ServiceSlug
  back?: { href: string; label: string }
  tag?: string
  title: string
  lead: string
  text: string
  facts?: string[]
  /** Tools shown as brand tiles under the text (workshops). */
  tools?: { label: string; items: string[] }
  cta: { href: string; label: string }
  secondary: { href: string; label: string }
  problemLabel: string
  problem: string
  /** Pull the hero under the fixed navigation (pages without top padding). */
  underNav?: boolean
}

/** Dark header with the CTL yellow slab, the problem card and Neo. */
export function ServiceHero(props: ServiceHeroProps) {
  return (
    <section
      className={`relative overflow-hidden bg-ctl-black pb-20 text-white ${
        props.underNav ? "-mt-24 pt-40 md:-mt-28 md:pt-44" : "pt-32 lg:pt-36"
      }`}
    >
      {props.slug === "ateliers" && <WorkflowBackdrop className="hidden opacity-80 lg:block rtl:-scale-x-100" />}
      <div
        className="pointer-events-none absolute inset-y-0 end-0 hidden w-[34%] bg-ctl-yellow lg:block rtl:-scale-x-100"
        style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)" }}
        aria-hidden="true"
      />
      <Dots light className="start-4 top-40 hidden h-40 w-12 lg:block" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-8">
        <div>
          {props.back && (
            <Link
              href={props.back.href}
              className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              {props.back.label}
            </Link>
          )}

          {props.tag && (
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-ctl-yellow">
              <span className="h-2 w-2 rounded-full bg-ctl-yellow" aria-hidden="true" />
              {props.tag}
            </p>
          )}
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-balance md:text-5xl lg:text-6xl">
            {props.title}
          </h1>
          <p className="mt-6 max-w-2xl border-s-4 border-ctl-yellow ps-5 text-xl font-semibold leading-snug md:text-2xl">
            {props.lead}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">{props.text}</p>

          {props.tools && (
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">{props.tools.label}</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {props.tools.items.map((tool) => (
                  <li
                    key={tool}
                    className="flex items-center gap-3 rounded-2xl bg-white py-2.5 ps-2.5 pe-5 text-ctl-black shadow-[0_10px_30px_-12px_rgba(244,210,31,0.6)] transition-transform hover:-translate-y-0.5"
                  >
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${toolColors[tool] ?? "#1A1A1A"}14`, color: toolColors[tool] ?? "#1A1A1A" }}
                    >
                      <ToolLogo name={tool} className="h-6 w-6" />
                    </span>
                    <span className="font-bold">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {props.facts && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {props.facts.map((fact) => (
                <li key={fact} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold">
                  {fact}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href={props.cta.href}
              className="group inline-flex items-center gap-3 rounded-full bg-ctl-yellow px-7 py-4 font-bold text-ctl-black transition-transform hover:-translate-y-0.5"
            >
              {props.cta.label}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
            </Link>
            <Link
              href={props.secondary.href}
              className="font-semibold text-white underline decoration-ctl-yellow decoration-2 underline-offset-8 hover:text-ctl-yellow"
            >
              {props.secondary.label}
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-[2rem] bg-white p-8 text-ctl-black shadow-2xl">
            <div className="absolute -top-6 end-8 flex h-14 w-14 items-center justify-center rounded-full bg-ctl-black ring-4 ring-ctl-yellow">
              <ServiceIcon slug={props.slug} className="h-6 w-6 text-ctl-yellow" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ctl-coral">{props.problemLabel}</p>
            <p className="mt-3 text-lg font-medium leading-relaxed">{props.problem}</p>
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
  )
}

/** Yellow "what changes day to day" section. */
export function TeamsSection({
  eyebrow,
  title,
  intro,
  benefits,
}: {
  eyebrow: string
  title: string
  intro: string
  benefits: string[]
}) {
  return (
    <section className="relative overflow-hidden bg-ctl-yellow py-24 text-ctl-black">
      <Dots className="bottom-10 start-4 hidden h-24 w-24 lg:block" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <div>
          <p className="text-xs font-bold tracking-[0.25em]">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">{title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ctl-black/75">{intro}</p>
        </div>
        <ul className="divide-y divide-ctl-black/15 border-y border-ctl-black/15">
          {benefits.map((benefit) => (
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
  )
}
