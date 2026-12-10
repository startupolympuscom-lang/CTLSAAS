"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, Check, ChevronDown, RotateCcw, User } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { workshopContent } from "@/lib/workshop-content"
import { DotField } from "@/components/experience/dot-field"
import { GlowCurve } from "@/components/experience/glow-curve"
import { Reveal } from "@/components/experience/reveal"
import { ToolLogo } from "@/components/site/tool-logo"

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <span className={`text-xs font-bold tracking-[0.25em] ${dark ? "text-ctl-yellow" : "text-ctl-black/60"}`}>{children}</span>
}

function Title({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <h2 className={`mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.05] text-balance ${dark ? "text-white" : "text-ctl-black"}`}>
      {children}
    </h2>
  )
}

/* ------------------------------ Agenda ------------------------------ */
function Agenda({ w }: { w: (typeof workshopContent)["fr"] }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="programme" className="scroll-mt-28 bg-white py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Eyebrow>{w.agenda.eyebrow}</Eyebrow>
          <Title>{w.agenda.title}</Title>
        </Reveal>
        <ol className="mt-12 space-y-3">
          {w.agenda.steps.map((step, i) => {
            const isOpen = open === i
            return (
              <li key={step.title}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={`w-full rounded-3xl border text-start transition-all ${
                    isOpen ? "border-ctl-black bg-ctl-black text-white" : "border-black/10 bg-white hover:border-black/30"
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-6 px-5 sm:px-7 py-5">
                    <span
                      className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold ${
                        isOpen ? "bg-ctl-yellow text-ctl-black" : "bg-ctl-gray text-ctl-black"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <p className={`text-sm font-mono ${isOpen ? "text-ctl-yellow" : "text-black/50"}`} dir="ltr">
                        {step.time}
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-semibold">{step.title}</p>
                    </div>
                    <ChevronDown className={`h-5 w-5 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </div>
                  {isOpen && (
                    <div className="animate-ctl-pop grid gap-4 px-5 sm:px-7 pb-6 sm:ps-[5.5rem] md:grid-cols-[1.4fr_1fr]">
                      <p className="text-white/75 leading-relaxed">{step.text}</p>
                      <div className="rounded-2xl bg-ctl-yellow px-5 py-4 text-ctl-black">
                        <p className="text-xs font-bold uppercase tracking-wider opacity-70">{w.agenda.outputLabel}</p>
                        <p className="mt-1 font-semibold">{step.output}</p>
                      </div>
                    </div>
                  )}
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* -------------------------- What is an agent -------------------------- */
function AgentCompare({ w }: { w: (typeof workshopContent)["fr"] }) {
  const [col, setCol] = useState(3)
  const a = w.agent
  return (
    <section className="bg-ctl-black py-24 lg:py-32 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Eyebrow dark>{a.eyebrow}</Eyebrow>
          <Title dark>{a.title}</Title>
          <p className="mt-5 text-lg text-white/65">{a.intro}</p>
        </Reveal>

        <div className="mt-12 flex flex-wrap gap-2" role="tablist">
          {a.columns.map((c, i) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={col === i}
              onClick={() => setCol(i)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                col === i ? "bg-ctl-yellow text-ctl-black" : "border border-white/15 text-white/75 hover:border-ctl-yellow"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div key={col} className="animate-ctl-pop mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {a.rows.map((row) => (
            <div
              key={row.label}
              className={`rounded-3xl p-6 ${col === 3 ? "bg-ctl-yellow text-ctl-black" : "border border-white/10 bg-white/5"}`}
            >
              <p className={`text-xs font-bold uppercase tracking-wider ${col === 3 ? "text-ctl-black/60" : "text-white/50"}`}>{row.label}</p>
              <p className="mt-3 font-display text-xl font-semibold leading-snug">{row.values[col]}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 border-s-4 border-ctl-yellow ps-5 font-display text-2xl font-semibold">{a.keyMessage}</p>
      </div>
    </section>
  )
}

/* --------------------------- Ideation cards --------------------------- */
function IdeationCards({ w }: { w: (typeof workshopContent)["fr"] }) {
  const [flipped, setFlipped] = useState<number[]>([])
  const toggle = (i: number) => setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]))
  const i10n = w.ideation
  return (
    <section className="bg-ctl-gray/60 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Eyebrow>{i10n.eyebrow}</Eyebrow>
          <Title>{i10n.title}</Title>
          <p className="mt-5 text-lg text-black/60">{i10n.intro}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {i10n.cards.map((card, i) => {
            const isFlipped = flipped.includes(i)
            return (
              <Reveal key={card.theme} delay={i * 90}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={isFlipped}
                  className="group relative block h-[22rem] w-full text-start [perspective:1200px]"
                >
                  <div
                    className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
                    style={{ transform: isFlipped ? "rotateY(180deg)" : "none" }}
                  >
                    {/* front */}
                    <div className="absolute inset-0 flex flex-col rounded-[1.75rem] bg-ctl-black p-7 text-white shadow-strong [backface-visibility:hidden]">
                      <span className="flex items-center justify-between">
                        <span className="rounded-full bg-ctl-yellow px-3 py-1 text-xs font-bold text-ctl-black">{card.theme}</span>
                        <span className="font-display text-3xl font-semibold text-white/15">0{i + 1}</span>
                      </span>
                      <p className="mt-8 flex-1 font-display text-xl font-semibold leading-snug">{card.question}</p>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-ctl-yellow">
                        {i10n.flip}
                        <RotateCcw className="h-4 w-4 transition-transform group-hover:-rotate-90" />
                      </span>
                    </div>
                    {/* back */}
                    <div className="absolute inset-0 flex flex-col rounded-[1.75rem] bg-ctl-yellow p-7 text-ctl-black shadow-strong [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <span className="text-xs font-bold uppercase tracking-wider opacity-60">{card.theme}</span>
                      <p className="mt-4 font-display text-xl font-semibold leading-snug">{card.scenarioTitle}</p>
                      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-black/75">{card.scenario}</p>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold">
                        {i10n.back}
                        <RotateCcw className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* --------------------------- Autonomy levels --------------------------- */
function Autonomy({ w }: { w: (typeof workshopContent)["fr"] }) {
  const [level, setLevel] = useState(1)
  const a = w.autonomy
  const current = a.levels[level]
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <Title>{a.title}</Title>
          <p className="mt-5 text-lg text-black/60">{a.intro}</p>
        </Reveal>

        {/* 3-position switch */}
        <div className="mt-12 grid grid-cols-3 gap-1 rounded-full bg-ctl-gray p-1.5" role="radiogroup">
          {a.levels.map((l, i) => (
            <button
              key={l.level}
              type="button"
              role="radio"
              aria-checked={level === i}
              onClick={() => setLevel(i)}
              className={`rounded-full py-3 text-sm sm:text-base font-bold transition-all ${
                level === i ? "bg-ctl-black text-ctl-yellow shadow-lg" : "text-black/60 hover:text-black"
              }`}
            >
              {l.level}
            </button>
          ))}
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ctl-gray">
          <div className="h-full rounded-full bg-ctl-yellow transition-all duration-500" style={{ width: `${((level + 1) / 3) * 100}%` }} />
        </div>

        <div key={level} className="animate-ctl-pop mt-10 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6">
          <div className="rounded-[2rem] bg-ctl-black p-8 lg:p-10 text-white">
            <h3 className="font-display text-3xl font-semibold leading-tight">{current.title}</h3>
            <p className="mt-4 text-lg text-white/70 leading-relaxed">{current.analogy}</p>
            <p className="mt-8 rounded-2xl border border-ctl-yellow/40 bg-ctl-yellow/10 p-5 font-semibold text-ctl-yellow">{current.question}</p>
          </div>
          <div className="rounded-[2rem] border border-black/10 p-8 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-wider text-black/50">{a.examplesLabel}</p>
            <ul className="mt-5 space-y-4">
              {current.examples.map((ex) => (
                <li key={ex} className="flex items-start gap-3 text-lg text-ctl-black">
                  <Check className="mt-1 h-5 w-5 flex-shrink-0 text-ctl-yellow" />
                  {ex}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* --------------------------- Scoring grid --------------------------- */
function Scoring({ w }: { w: (typeof workshopContent)["fr"] }) {
  const s = w.scoring
  const [scores, setScores] = useState([4, 4, 4, 5])
  const potential = (scores[0] + scores[1] + scores[2]) / 3
  const value = scores[3]
  const verdict =
    potential < 2.5 ? s.verdicts.rules : value <= 2 ? s.verdicts.later : potential >= 3.5 && value >= 4 ? s.verdicts.priority : s.verdicts.assist
  const tone = verdict === s.verdicts.priority ? "bg-ctl-yellow text-ctl-black" : "bg-white/10 text-white"

  return (
    <section className="relative overflow-hidden bg-ctl-black py-24 lg:py-32 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Eyebrow dark>{s.eyebrow}</Eyebrow>
          <Title dark>{s.title}</Title>
          <p className="mt-5 text-lg text-white/65">{s.intro}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <p className="text-sm text-white/50">
              {s.scenarioLabel} : <span className="font-semibold text-white">{s.scenarioExample}</span>
            </p>
            <div className="mt-6 space-y-7">
              {s.criteria.map((c, i) => (
                <div key={c.label}>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor={`crit-${i}`} className="font-semibold">
                      {c.label}
                    </label>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ctl-yellow font-display font-bold text-ctl-black">
                      {scores[i]}
                    </span>
                  </div>
                  <input
                    id={`crit-${i}`}
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={scores[i]}
                    onChange={(e) => setScores((prev) => prev.map((v, j) => (j === i ? Number(e.target.value) : v)))}
                    className="mt-3 w-full accent-[#F4D21F]"
                  />
                  <div className="mt-1 flex justify-between text-xs text-white/45">
                    <span>{c.low}</span>
                    <span>{c.high}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { label: s.potentialLabel, v: potential },
              { label: s.valueLabel, v: value },
            ].map((m) => (
              <div key={m.label} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
                <div className="flex items-baseline justify-between">
                  <p className="font-semibold text-white/70">{m.label}</p>
                  <p className="font-display text-4xl font-semibold text-ctl-yellow" dir="ltr">
                    {m.v.toFixed(1).replace(".0", "")}
                    <span className="text-lg text-white/40">/5</span>
                  </p>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-ctl-yellow shadow-[0_0_14px_rgba(244,210,31,0.8)] transition-all duration-500"
                    style={{ width: `${(m.v / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            <div key={verdict} className={`animate-ctl-pop flex-1 rounded-[2rem] p-6 sm:p-8 ${tone}`} aria-live="polite">
              <p className="font-display text-2xl font-semibold leading-snug">{verdict}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------- Canvas ----------------------------- */
function Canvas({ w }: { w: (typeof workshopContent)["fr"] }) {
  const c = w.canvas
  return (
    <section className="bg-ctl-gray/60 py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title>{c.title}</Title>
          <p className="mt-5 text-lg text-black/60">{c.intro}</p>
        </Reveal>

        <div className="mt-12 overflow-hidden rounded-[2rem] bg-white shadow-strong">
          <div className="grid grid-cols-[auto_1fr] md:grid-cols-[10rem_repeat(4,1fr)]">
            {[
              { label: c.asIs, items: c.example.asIs, dark: false },
              { label: c.toBe, items: c.example.toBe, dark: true },
            ].map((row) => (
              <div key={row.label} className="contents">
                <div
                  className={`flex items-center px-5 py-6 font-display text-lg font-semibold ${
                    row.dark ? "bg-ctl-black text-ctl-yellow" : "bg-ctl-gray text-ctl-black"
                  }`}
                >
                  {row.label}
                </div>
                <ol className="grid grid-cols-1 md:col-span-4 md:grid-cols-4">
                  {row.items.map((item, i) => (
                    <Reveal key={item} delay={i * 120} as="li">
                      <div
                        className={`flex h-full gap-3 border-b border-s border-black/5 px-5 py-6 text-[15px] leading-snug ${
                          row.dark ? "bg-ctl-yellow/15 text-ctl-black font-semibold" : "text-black/70"
                        }`}
                      >
                        <span className="font-mono text-xs text-black/40">{i + 1}</span>
                        {item}
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t border-black/5 px-5 py-5">
            <span className="text-sm font-semibold text-black/50">{c.roles} :</span>
            {c.example.roles.map((r) => (
              <span key={r} className="inline-flex items-center gap-2 rounded-full bg-ctl-black px-4 py-2 text-sm font-semibold text-white">
                <User className="h-4 w-4 text-ctl-yellow" />
                {r}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Page ------------------------------ */
export default function WorkshopsClient() {
  const { language } = useSiteContent()
  const w = workshopContent[language]

  return (
    <>
      {/* Hero */}
      <section className="relative -mt-24 md:-mt-28 overflow-hidden bg-ctl-black pt-36 md:pt-44 pb-20 lg:pb-28 text-white">
        <DotField />
        <GlowCurve className="inset-x-0 bottom-0 h-[60%] w-full opacity-70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
          <div>
            <Eyebrow dark>{w.hero.eyebrow}</Eyebrow>
            <h1 className="mt-6 font-display text-4xl md:text-6xl font-semibold leading-[1.03] text-balance">{w.hero.title}</h1>
            <p className="mt-6 text-lg md:text-xl text-white/70 leading-relaxed">{w.hero.intro}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {w.hero.facts.map((fact) => (
                <li key={fact} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold">
                  {fact}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-ctl-yellow px-8 py-4 font-bold text-ctl-black shadow-[0_0_40px_-8px_rgba(244,210,31,0.7)] transition-transform hover:-translate-y-0.5"
              >
                {w.hero.cta}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
              <a
                href="#programme"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold hover:border-ctl-yellow hover:text-ctl-yellow"
              >
                {w.hero.programme}
                <ChevronDown className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-[10%] rounded-full bg-ctl-yellow" />
            <Image
              src="/images/neo-mascot.png"
              alt="Neo, la mascotte de CTL"
              width={460}
              height={460}
              priority
              className="animate-hero-float relative mx-auto w-[78%] pt-[6%] h-auto drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </section>

      <Agenda w={w} />
      <AgentCompare w={w} />
      <IdeationCards w={w} />
      <Autonomy w={w} />
      <Scoring w={w} />
      <Canvas w={w} />

      {/* Deliverables */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Eyebrow>{w.deliverables.eyebrow}</Eyebrow>
            <Title>{w.deliverables.title}</Title>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {w.deliverables.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <div className="h-full rounded-[1.75rem] border border-black/10 p-7 transition-colors hover:border-ctl-black">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ctl-yellow">
                    <Check className="h-5 w-5 text-ctl-black" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-ctl-black">{item.title}</h3>
                  <p className="mt-2 text-black/60 leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 rounded-[2rem] bg-ctl-yellow p-8 lg:p-12">
            <h3 className="font-display text-3xl font-semibold text-ctl-black">{w.after.title}</h3>
            <p className="mt-3 max-w-3xl text-lg text-black/75">{w.after.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {w.after.tools.map((tool) => (
                <li key={tool} className="inline-flex items-center gap-2.5 rounded-full bg-ctl-black py-2 ps-3 pe-5 text-sm font-bold text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ctl-yellow text-ctl-black">
                    <ToolLogo name={tool} className="h-5 w-5" />
                  </span>
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-ctl-black py-24 text-white">
        <GlowCurve className="inset-0 h-full w-full opacity-50" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight text-balance">{w.cta.title}</h2>
          <Link
            href="/contact"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-ctl-yellow px-9 py-5 text-lg font-bold text-ctl-black shadow-[0_0_50px_-8px_rgba(244,210,31,0.8)]"
          >
            {w.cta.button}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          </Link>
          <p className="mt-12 text-xs text-white/40">{w.credit}</p>
        </div>
      </section>
    </>
  )
}
