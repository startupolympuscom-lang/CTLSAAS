"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Check, FileStack, Mail, Play, RotateCcw, X } from "lucide-react"
import type { InvoiceField } from "@/lib/experience-content"

type Phase = "idle" | "scanning" | "reading" | "review" | "approved" | "rejected"

/** Paper texture for the scanned page (fine grain). */
const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"

/** A value printed on the paper; outlined and numbered once Neo has found it. */
function F({
  i,
  children,
  found,
  hovered,
  onHover,
}: {
  i: number
  children: ReactNode
  found: number
  hovered: number | null
  onHover: (i: number | null) => void
}) {
  const on = i < found
  return (
    <span
      onMouseEnter={() => on && onHover(i)}
      onMouseLeave={() => onHover(null)}
      className={`relative inline-block rounded-[3px] px-0.5 transition-all duration-300 ${
        on ? `outline outline-2 outline-ctl-yellow ${hovered === i ? "bg-ctl-yellow/60" : "bg-ctl-yellow/30"}` : ""
      }`}
    >
      {children}
      {on && (
        <span className="animate-ctl-pop absolute -left-2.5 -top-2.5 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-ctl-black font-sans text-[0.5625rem] font-bold not-italic text-ctl-yellow">
          {i + 1}
        </span>
      )}
    </span>
  )
}

export function AutoIndexDemo({
  fields,
  labels,
}: {
  fields: InvoiceField[]
  labels: {
    document: string
    run: string
    running: string
    done: string
    reset: string
    erpTitle: string
    inbox: string
    steps: string[]
    note: string
    verifyTitle: string
    verifyIntro: string
    approve: string
    reject: string
    rejected: string
    edited: string
  }
}) {
  const [phase, setPhase] = useState<Phase>("idle")
  const [found, setFound] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const [values, setValues] = useState<string[]>(() => fields.map((f) => f.value))
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  const run = () => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
    setFound(0)
    setValues(fields.map((f) => f.value))
    setPhase("scanning")
    timers.current.push(window.setTimeout(() => setPhase("reading"), 1600))
    fields.forEach((_, i) => timers.current.push(window.setTimeout(() => setFound(i + 1), 1900 + i * 420)))
    timers.current.push(window.setTimeout(() => setPhase("review"), 2100 + fields.length * 420))
  }

  const reset = () => {
    timers.current.forEach(window.clearTimeout)
    setPhase("idle")
    setFound(0)
  }

  const finished = phase === "approved" || phase === "rejected"
  const stepReached = [phase !== "idle", phase !== "idle" && phase !== "scanning", phase === "review" || finished, phase === "approved"]

  const fp = { found, hovered, onHover: setHovered }

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_1fr]">
      {/* Scanned paper invoice */}
      <div>
        <div className="flex items-center gap-2 text-sm text-white/60">
          <Mail className="h-4 w-4 text-ctl-yellow" />
          {labels.inbox}
          <span className="ms-auto rounded-md border border-white/15 px-2 py-0.5 font-mono text-[0.6875rem] text-white/50">scan_0418.pdf</span>
        </div>

        {/* Scanner bed: dark edges like a real scan */}
        <div className="relative mt-3 overflow-hidden rounded-xl bg-[#1d1d1d] p-3 sm:p-4" dir="ltr">
          <div
            className="relative origin-center -rotate-[1.2deg] bg-[#f7f5ef] px-5 py-6 text-[#1f1f1f] shadow-[0_0_0_1px_rgba(0,0,0,0.25),6px_8px_0_-2px_rgba(0,0,0,0.35)] sm:px-8 sm:py-8"
            style={{ backgroundImage: grain, fontFamily: "Arial, Helvetica, sans-serif", textShadow: "0 0 0.6px rgba(0,0,0,0.55)" }}
            aria-label={labels.document}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 text-[0.65625rem] leading-snug sm:text-[0.75rem]">
              <div>
                <p className="text-[0.8125rem] font-bold sm:text-[0.9375rem]">
                  <F i={0} {...fp}>ATLAS DISTRIBUTION SARL</F>
                </p>
                <p>Fournitures de bureau et consommables</p>
                <p>Zone industrielle, lot 47 – Meknès</p>
                <p className="mt-1 text-[0.59375rem] text-[#444] sm:text-[0.65625rem]">ICE 001526789000045 · RC 41235 · IF 50123456</p>
              </div>
              <div className="text-end">
                <p className="text-[1.375rem] font-black tracking-tight sm:text-[1.75rem]">FACTURE</p>
                <p className="font-bold">
                  N° <F i={1} {...fp}>FA-2026-0418</F>
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-start justify-between gap-4 text-[0.65625rem] leading-snug sm:text-[0.75rem]">
              <div>
                <p className="text-[#555]">Facturé à :</p>
                <p className="font-bold">MAISON ATLAS SARL</p>
                <p>Avenue des FAR – Meknès</p>
              </div>
              <table className="text-[0.65625rem] sm:text-[0.75rem]">
                <tbody>
                  <tr>
                    <td className="pe-3 text-end text-[#555]">Date :</td>
                    <td className="font-bold">
                      <F i={2} {...fp}>12/11/2026</F>
                    </td>
                  </tr>
                  <tr>
                    <td className="pe-3 pt-1 text-end text-[#555]">Votre BC :</td>
                    <td className="pt-1 font-bold">
                      <F i={3} {...fp}>BC-7731</F>
                    </td>
                  </tr>
                  <tr>
                    <td className="pe-3 pt-1 text-end text-[#555]">Échéance :</td>
                    <td className="pt-1">30 jours</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Lines */}
            <table className="mt-5 w-full text-[0.625rem] sm:text-[0.71875rem]">
              <thead>
                <tr className="border-b-2 border-[#1f1f1f] text-start italic">
                  <th className="pb-1 text-start font-bold">Désignation</th>
                  <th className="pb-1 text-end font-bold">Qté</th>
                  <th className="pb-1 text-end font-bold">P.U. HT</th>
                  <th className="pb-1 text-end font-bold">Montant HT</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="pt-2">Ramettes papier A4 80 g (carton de 5)</td>
                  <td className="pt-2 text-end">40</td>
                  <td className="pt-2 text-end">265,00</td>
                  <td className="pt-2 text-end">10 600,00</td>
                </tr>
                <tr>
                  <td className="pt-1">Cartouches toner noir</td>
                  <td className="pt-1 text-end">12</td>
                  <td className="pt-1 text-end">650,00</td>
                  <td className="pt-1 text-end">7 800,00</td>
                </tr>
              </tbody>
            </table>

            {/* Totals */}
            <div className="mt-5 flex justify-end">
              <table className="text-[0.65625rem] sm:text-[0.75rem]">
                <tbody>
                  <tr>
                    <td className="pe-4 text-end">Total HT :</td>
                    <td className="text-end font-bold">
                      <F i={4} {...fp}>18 400,00</F>
                    </td>
                  </tr>
                  <tr>
                    <td className="pe-4 pt-1.5 text-end">TVA 20 % :</td>
                    <td className="pt-1.5 text-end font-bold">
                      <F i={5} {...fp}>3 680,00</F>
                    </td>
                  </tr>
                  <tr className="text-[0.75rem] sm:text-[0.875rem]">
                    <td className="pe-4 pt-1.5 text-end font-bold">Total TTC (MAD) :</td>
                    <td className="pt-1.5 text-end font-black">
                      <F i={6} {...fp}>22 080,00</F>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-[0.59375rem] leading-snug sm:text-[0.6875rem]">
              Arrêtée la présente facture à la somme de :{" "}
              <span className="font-bold">vingt-deux mille quatre-vingts dirhams TTC.</span>
            </p>

            {/* Stamp + signature */}
            <div className="relative mt-3 h-16 sm:h-20">
              <svg viewBox="0 0 120 120" className="absolute bottom-0 end-24 h-16 w-16 rotate-[14deg] opacity-75 sm:h-20 sm:w-20" aria-hidden="true">
                <defs>
                  <path id="stamp-arc" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <circle cx="60" cy="60" r="56" fill="none" stroke="#2b4aa8" strokeWidth="3" />
                <circle cx="60" cy="60" r="34" fill="none" stroke="#2b4aa8" strokeWidth="1.5" />
                <text fill="#2b4aa8" fontSize="11.5" fontWeight="700" fontFamily="Arial" letterSpacing="1.5">
                  <textPath href="#stamp-arc">ATLAS DISTRIBUTION · MEKNÈS ·</textPath>
                </text>
                <text x="60" y="64" textAnchor="middle" fill="#2b4aa8" fontSize="12" fontWeight="700" fontFamily="Arial">
                  SARL
                </text>
              </svg>
              <svg viewBox="0 0 140 50" className="absolute bottom-1 end-2 h-10 w-28 sm:h-12 sm:w-32" aria-hidden="true">
                <path
                  d="M4 34 C 18 6, 26 44, 36 26 S 52 10, 58 30 C 62 42, 70 16, 82 22 S 98 40, 108 18 C 112 10, 120 30, 136 20"
                  fill="none"
                  stroke="#1c2a63"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Scan light */}
            {phase === "scanning" && (
              <div className="animate-ctl-scan pointer-events-none absolute inset-x-0 h-20 -translate-y-1/2 bg-gradient-to-b from-transparent via-ctl-yellow/45 to-transparent" />
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          {phase === "idle" && (
            <button
              type="button"
              onClick={run}
              className="inline-flex items-center gap-2 rounded-full bg-ctl-yellow px-6 py-3 font-bold text-ctl-black transition-transform hover:-translate-y-0.5"
            >
              <Play className="h-4 w-4" />
              {labels.run}
            </button>
          )}
          {(phase === "scanning" || phase === "reading") && <p className="py-3 font-semibold text-ctl-yellow">{labels.running}</p>}
          {(phase === "review" || finished) && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white hover:border-ctl-yellow"
            >
              <RotateCcw className="h-4 w-4" />
              {labels.reset}
            </button>
          )}
          <span className="min-w-[14rem] flex-1 text-sm leading-relaxed text-white/50">{labels.document}</span>
        </div>
      </div>

      {/* Pipeline + ERP screen */}
      <div>
        <ol className="grid grid-cols-4 gap-2">
          {labels.steps.map((step, i) => (
            <li key={step}>
              <div className={`h-1.5 rounded-full transition-colors duration-500 ${stepReached[i] ? "bg-ctl-yellow" : "bg-white/10"}`} />
              <p className={`mt-2 flex items-start gap-1 text-[0.6875rem] font-semibold leading-tight sm:text-xs ${stepReached[i] ? "text-white" : "text-white/40"}`}>
                {stepReached[i] && <Check className="h-3.5 w-3.5 flex-shrink-0 text-ctl-yellow" />}
                {step}
              </p>
            </li>
          ))}
        </ol>

        {/* Review screen: the manager checks, corrects, then approves or rejects */}
        <div className="mt-6 rounded-3xl border border-white/10 bg-ctl-charcoal p-6 shadow-2xl">
          <div className="border-b border-white/10 pb-4">
            <p className="font-display text-xl font-semibold text-white">{labels.verifyTitle}</p>
            <p className="mt-1 text-sm text-white/55">{labels.verifyIntro}</p>
          </div>
          <ul className="mt-4 space-y-2">
            {fields.map((f, i) => {
              const on = i < found
              const edited = on && values[i] !== f.value
              return (
                <li
                  key={f.label}
                  onMouseEnter={() => on && setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition-all duration-500 ${
                    on ? (hovered === i ? "bg-ctl-yellow/20 ring-1 ring-ctl-yellow" : "bg-white/10") : "bg-white/[0.03] opacity-40"
                  }`}
                >
                  <label htmlFor={`neo-docs-${i}`} className="flex flex-shrink-0 items-center gap-2.5 text-white/60">
                    <span
                      className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[0.625rem] font-bold ${
                        on ? "bg-ctl-yellow text-ctl-black" : "bg-white/10 text-white/40"
                      }`}
                    >
                      {i + 1}
                    </span>
                    {f.label}
                  </label>
                  <span className="flex min-w-0 flex-1 items-center justify-end gap-2" dir="ltr">
                    {edited && <span className="rounded-full bg-ctl-yellow/20 px-2 py-0.5 text-[0.625rem] font-bold text-ctl-yellow">{labels.edited}</span>}
                    <input
                      id={`neo-docs-${i}`}
                      value={on ? values[i] : "—"}
                      disabled={phase !== "review"}
                      onChange={(e) => setValues((v) => v.map((x, j) => (j === i ? e.target.value : x)))}
                      className="w-full min-w-0 max-w-[15rem] rounded-lg border border-transparent bg-transparent px-2 py-1.5 text-end font-mono text-white focus:border-ctl-yellow focus:bg-black/30 focus:outline-none enabled:hover:border-white/15"
                    />
                  </span>
                </li>
              )
            })}
          </ul>

          {phase === "review" && (
            <div className="animate-ctl-pop mt-5 grid grid-cols-[1fr_auto] gap-3">
              <button
                type="button"
                onClick={() => setPhase("approved")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-ctl-yellow px-5 py-3 font-bold text-ctl-black transition-transform hover:-translate-y-0.5"
              >
                <Check className="h-4 w-4" />
                {labels.approve}
              </button>
              <button
                type="button"
                onClick={() => setPhase("rejected")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 font-semibold text-white hover:border-ctl-coral hover:text-ctl-coral"
              >
                <X className="h-4 w-4" />
                {labels.reject}
              </button>
            </div>
          )}
          {phase === "approved" && (
            <p className="animate-ctl-pop mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-4 py-2 text-sm font-semibold text-emerald-300">
              <Check className="h-4 w-4" />
              {labels.done}
            </p>
          )}
          {phase === "rejected" && (
            <p className="animate-ctl-pop mt-5 inline-flex items-center gap-2 rounded-full bg-ctl-coral/15 px-4 py-2 text-sm font-semibold text-ctl-coral">
              <X className="h-4 w-4" />
              {labels.rejected}
            </p>
          )}
        </div>

        <p className="mt-5 flex items-start gap-3 rounded-2xl border border-ctl-yellow/30 bg-ctl-yellow/[0.07] px-5 py-4 text-sm leading-relaxed text-white/80">
          <FileStack className="mt-0.5 h-5 w-5 flex-shrink-0 text-ctl-yellow" />
          {labels.note}
        </p>
      </div>
    </div>
  )
}
