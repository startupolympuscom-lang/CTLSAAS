"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AlertTriangle, Check, CheckCircle2, FileText, Mail, RotateCcw, X } from "lucide-react"
import { journalEntry, runChecks, sampleDocs, vatRates, type SampleDoc } from "@/lib/demo/neo-docs"
import { playgroundCopy } from "@/lib/demo/playground-copy"
import { useSiteContent } from "@/lib/use-site-content"

const erps = ["SAP Business One", "Sage", "Odoo"]

const money = (n: number) =>
  `${n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, " ")} MAD`

const round = (n: number) => Math.round(n * 100) / 100

function AmountInput({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  const [draft, setDraft] = useState(String(value))
  const [focused, setFocused] = useState(false)
  useEffect(() => {
    if (!focused) setDraft(String(value))
  }, [value, focused])
  return (
    <input
      inputMode="decimal"
      aria-label={label}
      value={focused ? draft : money(value)}
      onFocus={() => {
        setDraft(String(value))
        setFocused(true)
      }}
      onBlur={() => setFocused(false)}
      onChange={(e) => {
        setDraft(e.target.value)
        const n = Number(e.target.value.replace(/\s/g, "").replace(",", "."))
        if (!Number.isNaN(n)) onChange(n)
      }}
      className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 text-end font-semibold hover:border-black/10 focus:border-ctl-yellow focus:bg-white focus:outline-none"
    />
  )
}

export function DocsPlayground() {
  const { language } = useSiteContent()
  const p = playgroundCopy(language).docs

  const [docId, setDocId] = useState(sampleDocs[0].id)
  const [doc, setDoc] = useState<SampleDoc>(sampleDocs[0])
  const [erp, setErp] = useState(erps[0])
  const [step, setStep] = useState(0)
  const timers = useRef<number[]>([])

  const play = () => {
    timers.current.forEach(window.clearTimeout)
    setStep(0)
    ;[1, 2, 3, 4].forEach((s, i) => timers.current.push(window.setTimeout(() => setStep(s), 450 + i * 550)))
  }

  useEffect(() => {
    setDoc(sampleDocs.find((d) => d.id === docId) ?? sampleDocs[0])
    play()
    return () => timers.current.forEach(window.clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docId])

  const checks = useMemo(() => runChecks(doc, money), [doc])
  const entry = useMemo(() => journalEntry(doc), [doc])
  const allOk = checks.every((c) => c.ok)
  const totalDebit = entry.reduce((s, l) => s + l.debit, 0)
  const totalCredit = entry.reduce((s, l) => s + l.credit, 0)

  const update = (patch: Partial<SampleDoc>) => setDoc((d) => ({ ...d, ...patch }))
  const setHt = (ht: number) => update({ ht, tva: round((ht * doc.rate) / 100), ttc: round(ht + (ht * doc.rate) / 100) })
  const setRate = (rate: number) => update({ rate, tva: round((doc.ht * rate) / 100), ttc: round(doc.ht + (doc.ht * rate) / 100) })

  const extracted = (i: number) => (step >= 2 ? "bg-ctl-yellow/25" : step === 1 && i % 2 === 0 ? "bg-ctl-yellow/10" : "")

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">{p.pickLabel}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {sampleDocs.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => (d.id === docId ? play() : setDocId(d.id))}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  docId === d.id ? "bg-ctl-yellow text-ctl-black" : "border border-white/15 text-white/80 hover:border-ctl-yellow"
                }`}
              >
                <FileText className="h-4 w-4" />
                {p.docNames[d.id]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">{p.erpLabel}</p>
          <div className="mt-2 inline-flex rounded-full border border-white/15 p-1">
            {erps.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setErp(e)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${erp === e ? "bg-white text-ctl-black" : "text-white/70 hover:text-white"}`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pipeline */}
      <ol className="mt-8 grid grid-cols-4 gap-2" aria-label="pipeline">
        {p.steps.map((label, i) => {
          const reached = step > i
          return (
            <li key={label} className="relative">
              <div className={`h-1.5 rounded-full transition-colors duration-500 ${reached ? "bg-ctl-yellow" : "bg-white/10"}`} />
              <p className={`mt-2 flex items-center gap-1.5 text-xs font-semibold sm:text-sm ${reached ? "text-white" : "text-white/40"}`}>
                {reached && <Check className="h-3.5 w-3.5 text-ctl-yellow" />}
                {label}
              </p>
            </li>
          )
        })}
      </ol>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr]">
        {/* Document with editable extracted fields */}
        <div>
          <div className="flex items-center gap-2 text-sm text-white/60">
            <Mail className="h-4 w-4 text-ctl-yellow" />
            factures@votre-entreprise.ma
          </div>
          <div className="relative mt-3 overflow-hidden rounded-3xl bg-white p-6 text-ctl-black shadow-2xl sm:p-7" dir="ltr">
            {step === 1 && (
              <div className="animate-ctl-scan pointer-events-none absolute inset-x-0 h-16 -translate-y-1/2 bg-gradient-to-b from-transparent via-ctl-yellow/50 to-transparent" />
            )}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-2xl font-bold">{doc.kind === "credit" ? p.credit : p.invoice}</p>
                <p className="text-sm font-semibold">{doc.supplier}</p>
              </div>
              <span className="rounded-full bg-black/5 px-3 py-1 text-[11px] font-semibold text-black/50">{p.editHint}</span>
            </div>

            <table className="mt-5 w-full text-xs text-black/60">
              <tbody>
                {doc.lines.map((l) => (
                  <tr key={l.label} className="border-b border-black/5">
                    <td className="py-1.5 pe-2">{l.label}</td>
                    <td className="py-1.5 text-end">{l.qty} ×</td>
                    <td className="py-1.5 text-end">{money(l.unit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <dl className="mt-4 space-y-1 text-sm">
              {[
                { k: p.fields.ice, v: doc.ice },
                { k: p.fields.number, v: doc.number },
                { k: p.fields.date, v: doc.date },
                doc.kind === "credit" ? { k: p.fields.ref, v: doc.ref ?? "" } : { k: p.fields.po, v: doc.po },
              ].map((f, i) => (
                <div key={f.k} className={`flex justify-between gap-4 rounded-lg px-2 py-1 transition-colors duration-300 ${extracted(i)}`}>
                  <dt className="text-black/55">{f.k}</dt>
                  <dd className="font-semibold">{f.v}</dd>
                </div>
              ))}
              <div className={`flex items-center justify-between gap-4 rounded-lg px-2 py-0.5 transition-colors duration-300 ${extracted(4)}`}>
                <dt className="flex-shrink-0 text-black/55">{p.fields.ht}</dt>
                <dd className="w-40">
                  <AmountInput value={doc.ht} onChange={setHt} label={p.fields.ht} />
                </dd>
              </div>
              <div className={`flex items-center justify-between gap-4 rounded-lg px-2 py-1 transition-colors duration-300 ${extracted(5)}`}>
                <dt className="text-black/55">{p.fields.rate}</dt>
                <dd className="flex gap-1">
                  {vatRates.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRate(r)}
                      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${doc.rate === r ? "bg-ctl-black text-white" : "bg-black/5 text-black/60 hover:bg-black/10"}`}
                    >
                      {r} %
                    </button>
                  ))}
                </dd>
              </div>
              <div className={`flex items-center justify-between gap-4 rounded-lg px-2 py-0.5 transition-colors duration-300 ${extracted(6)}`}>
                <dt className="flex-shrink-0 text-black/55">{p.fields.tva}</dt>
                <dd className="w-40">
                  <AmountInput value={doc.tva} onChange={(tva) => update({ tva })} label={p.fields.tva} />
                </dd>
              </div>
              <div className={`flex items-center justify-between gap-4 rounded-lg px-2 py-0.5 transition-colors duration-300 ${extracted(7)}`}>
                <dt className="flex-shrink-0 font-semibold">{p.fields.ttc}</dt>
                <dd className="w-40">
                  <AmountInput value={doc.ttc} onChange={(ttc) => update({ ttc })} label={p.fields.ttc} />
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => setDoc(sampleDocs.find((d) => d.id === docId) ?? sampleDocs[0])}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-black/50 hover:text-black"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {p.run}
            </button>
          </div>
        </div>

        {/* Checks + journal entry */}
        <div className="flex flex-col gap-5">
          <div className="rounded-3xl border border-white/10 bg-ctl-charcoal p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">{p.checksTitle}</p>
            <ul className="mt-4 space-y-2">
              {checks.map((c, i) => {
                const visible = step >= 3 || (step === 2 && i < 3)
                return (
                  <li
                    key={c.id}
                    className={`flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-500 ${
                      visible ? (c.ok ? "bg-emerald-400/10" : "bg-ctl-coral/15") : "bg-white/[0.03] opacity-40"
                    }`}
                  >
                    <span className={`flex items-center gap-2 font-semibold ${visible ? (c.ok ? "text-emerald-300" : "text-ctl-coral") : "text-white/50"}`}>
                      {visible ? c.ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" /> : <span className="h-4 w-4" />}
                      {c.ok ? p.checks[c.id].ok : p.checks[c.id].ko}
                    </span>
                    <span className="text-end font-mono text-xs text-white/50" dir="ltr">
                      {visible ? c.detail : "…"}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className={`rounded-3xl border border-white/10 bg-ctl-charcoal p-6 transition-opacity duration-500 ${step >= 4 ? "opacity-100" : "opacity-30"}`}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">{p.entryTitle}</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm" dir="ltr">
                <thead>
                  <tr className="text-start text-xs text-white/40">
                    <th className="pb-2 text-start font-semibold">{p.account}</th>
                    <th className="pb-2 text-start font-semibold">{p.label}</th>
                    <th className="pb-2 text-end font-semibold">{p.debit}</th>
                    <th className="pb-2 text-end font-semibold">{p.credit_}</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-[13px] text-white">
                  {entry.map((l) => (
                    <tr key={l.account} className="border-t border-white/5">
                      <td className="py-2 pe-3 text-ctl-yellow">{l.account}</td>
                      <td className="py-2 pe-3 font-sans text-white/75">{l.label}</td>
                      <td className="whitespace-nowrap py-2 text-end">{l.debit ? money(l.debit) : ""}</td>
                      <td className="whitespace-nowrap py-2 ps-3 text-end">{l.credit ? money(l.credit) : ""}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-white/20 text-white/60">
                    <td colSpan={2} />
                    <td className="whitespace-nowrap py-2 text-end">{money(totalDebit)}</td>
                    <td className="whitespace-nowrap py-2 ps-3 text-end">{money(totalCredit)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {step >= 4 && (
              <p
                className={`animate-ctl-pop mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                  allOk ? "bg-emerald-400/15 text-emerald-300" : "bg-ctl-coral/15 text-ctl-coral"
                }`}
              >
                {allOk ? <CheckCircle2 className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                {allOk ? `${p.sentTo} ${erp}` : `${p.reviewTo} ${erp}`}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
