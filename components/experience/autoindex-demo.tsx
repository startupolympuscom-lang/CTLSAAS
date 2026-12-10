"use client"

import { useEffect, useRef, useState } from "react"
import { Check, FileText, Mail, Play, RotateCcw } from "lucide-react"
import type { InvoiceField } from "@/lib/experience-content"

export function AutoIndexDemo({
  fields,
  labels,
}: {
  fields: InvoiceField[]
  labels: { document: string; run: string; running: string; done: string; reset: string; erpTitle: string; inbox: string }
}) {
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle")
  const [extracted, setExtracted] = useState(0)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  const run = () => {
    timers.current.forEach(window.clearTimeout)
    setPhase("running")
    setExtracted(0)
    fields.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setExtracted(i + 1), 500 + i * 320))
    })
    timers.current.push(window.setTimeout(() => setPhase("done"), 600 + fields.length * 320))
  }

  const reset = () => {
    timers.current.forEach(window.clearTimeout)
    setPhase("idle")
    setExtracted(0)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Incoming document */}
      <div>
        <div className="flex items-center gap-2 text-sm text-white/60">
          <Mail className="h-4 w-4 text-ctl-yellow" />
          {labels.inbox}
        </div>
        <div className="relative mt-3 overflow-hidden rounded-3xl bg-white p-7 text-ctl-black shadow-2xl" dir="ltr">
          {phase === "running" && (
            <div className="animate-ctl-scan pointer-events-none absolute inset-x-0 h-16 -translate-y-1/2 bg-gradient-to-b from-transparent via-ctl-yellow/50 to-transparent" />
          )}
          <div className="flex items-start justify-between">
            <div>
              <p className="font-display text-2xl font-bold">FACTURE</p>
              <p className="text-sm text-black/50">{labels.document}</p>
            </div>
            <FileText className="h-8 w-8 text-black/20" />
          </div>
          <dl className="mt-6 space-y-2.5 text-sm">
            {fields.map((f, i) => (
              <div
                key={f.label}
                className={`flex justify-between gap-4 rounded-lg px-2 py-1 transition-colors duration-300 ${
                  i < extracted ? "bg-ctl-yellow/30" : ""
                }`}
              >
                <dt className="text-black/55">{f.label}</dt>
                <dd className="font-semibold text-end">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-5">
          {phase === "idle" && (
            <button
              type="button"
              onClick={run}
              className="inline-flex items-center gap-2 rounded-full bg-ctl-yellow px-6 py-3 font-bold text-ctl-black hover:-translate-y-0.5 transition-transform"
            >
              <Play className="h-4 w-4" />
              {labels.run}
            </button>
          )}
          {phase === "running" && <p className="py-3 font-semibold text-ctl-yellow">{labels.running}</p>}
          {phase === "done" && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white hover:border-ctl-yellow"
            >
              <RotateCcw className="h-4 w-4" />
              {labels.reset}
            </button>
          )}
        </div>
      </div>

      {/* ERP screen */}
      <div className="rounded-3xl border border-white/10 bg-ctl-charcoal p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <p className="font-semibold text-white">{labels.erpTitle}</p>
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-ctl-yellow" />
          </span>
        </div>
        <ul className="mt-4 space-y-2" dir="ltr">
          {fields.map((f, i) => (
            <li
              key={f.label}
              className={`flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-sm transition-all duration-500 ${
                i < extracted ? "bg-white/10 opacity-100 translate-x-0" : "bg-white/[0.03] opacity-40"
              }`}
            >
              <span className="text-white/60">{f.label}</span>
              <span className="flex items-center gap-2 font-mono text-white">
                {i < extracted ? f.value : "—"}
                {i < extracted && <Check className="h-4 w-4 text-emerald-400" />}
              </span>
            </li>
          ))}
        </ul>
        {phase === "done" && (
          <p className="animate-ctl-pop mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-4 py-2 text-sm font-semibold text-emerald-300">
            <Check className="h-4 w-4" />
            {labels.done}
          </p>
        )}
      </div>
    </div>
  )
}
