"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { contactCopy } from "@/lib/contact-copy"
import { Dots } from "@/components/site/service-sections"

const WHATSAPP_NUMBER = "212654187484"
const whatsappLink = (text?: string) => `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`

const inputClass =
  "w-full rounded-xl border-2 border-black/10 bg-white px-4 py-3 text-ctl-black placeholder:text-black/35 transition-colors focus:border-ctl-black focus:outline-none"

export default function ContactPageClient() {
  const { language } = useSiteContent()
  const t = contactCopy(language)
  const [topic, setTopic] = useState<string | null>(null)
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" })
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<"success" | "error" | null>(null)
  const [sentText, setSentText] = useState("")

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setStatus(null)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, message: topic ? `[${topic}]\n\n${form.message}` : form.message }),
      })
      const result = await res.json()
      if (!result.success) throw new Error(result.message)
      setSentText(
        [topic && `[${topic}]`, `${form.name}${form.company ? ` (${form.company})` : ""}`, form.message].filter(Boolean).join("\n\n"),
      )
      setStatus("success")
      setForm({ name: "", email: "", company: "", message: "" })
      setTopic(null)
    } catch {
      setStatus("error")
    } finally {
      setSending(false)
    }
  }

  const label = (text: string, required = false) => (
    <span className="mb-2 block text-sm font-semibold text-ctl-black">
      {text} {required && <span className="text-ctl-coral">{t.required}</span>}
    </span>
  )

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ctl-black pb-28 pt-32 text-white lg:pt-36">
        <div
          className="pointer-events-none absolute inset-y-0 end-0 hidden w-[28%] bg-ctl-yellow lg:block"
          style={{ clipPath: "polygon(40% 0, 100% 0, 100% 100%, 0 100%)" }}
          aria-hidden="true"
        />
        <Dots light className="start-4 top-40 hidden h-40 w-12 lg:block" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-ctl-yellow">
            <span className="h-2 w-2 rounded-full bg-ctl-yellow" aria-hidden="true" />
            {t.tag}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] md:text-5xl lg:text-6xl">{t.title}</h1>
          <p className="mt-6 max-w-2xl border-s-4 border-ctl-yellow ps-5 text-xl font-semibold leading-snug md:text-2xl">{t.lead}</p>
        </div>
      </section>

      {/* Form + info */}
      <section className="relative bg-[#F4F4F4] pb-24">
        <div className="relative mx-auto -mt-14 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <form onSubmit={onSubmit} className="rounded-[2rem] bg-white p-6 shadow-2xl sm:p-10">
            <h2 className="font-display text-2xl font-semibold text-ctl-black md:text-3xl">{t.formTitle}</h2>

            <fieldset className="mt-8">
              <legend className="mb-3 text-sm font-semibold text-ctl-black">{t.topicLabel}</legend>
              <div className="flex flex-wrap gap-2">
                {t.topics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(topic === item ? null : item)}
                    aria-pressed={topic === item}
                    className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors ${
                      topic === item
                        ? "border-ctl-black bg-ctl-yellow text-ctl-black"
                        : "border-black/10 text-black/70 hover:border-ctl-black"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block">
                {label(t.name, true)}
                <input name="name" required value={form.name} onChange={onChange} placeholder={t.namePh} className={inputClass} />
              </label>
              <label className="block">
                {label(t.email, true)}
                <input name="email" type="email" required value={form.email} onChange={onChange} placeholder={t.emailPh} className={inputClass} />
              </label>
              <label className="block sm:col-span-2">
                {label(t.company)}
                <input name="company" value={form.company} onChange={onChange} placeholder={t.companyPh} className={inputClass} />
              </label>
              <label className="block sm:col-span-2">
                {label(t.message, true)}
                <textarea
                  name="message"
                  required
                  value={form.message}
                  onChange={onChange}
                  placeholder={t.messagePh}
                  className={`${inputClass} min-h-[140px] resize-y`}
                />
              </label>
            </div>

            {status && (
              <p
                role="status"
                className={`mt-6 rounded-xl p-4 text-sm font-medium ${
                  status === "success" ? "bg-ctl-yellow/20 text-ctl-black" : "bg-ctl-coral/10 text-ctl-coral"
                }`}
              >
                {status === "success" ? t.success : t.error}
              </p>
            )}

            {status === "success" && (
              <div className="mt-4 flex flex-col gap-3 rounded-xl border-2 border-[#25D366]/30 bg-[#25D366]/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-ctl-black/75">{t.whatsappHint}</p>
                <a
                  href={whatsappLink(sentText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.whatsappCta}
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-ctl-yellow px-7 py-4 font-bold text-ctl-black transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
            >
              {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5 rtl:-scale-x-100" />}
              {sending ? t.sending : t.send}
            </button>
          </form>

          <div className="space-y-8">
            <div className="relative rounded-[2rem] bg-ctl-black p-8 text-white shadow-2xl">
              <p className="text-xs font-bold tracking-[0.25em] text-ctl-yellow">{t.infoLabel}</p>
              <ul className="mt-6 space-y-5">
                {[
                  { icon: Mail, label: t.emailLabel, value: "contact@ctlsolution.org", href: "mailto:contact@ctlsolution.org" },
                  { icon: Phone, label: t.phoneLabel, value: "+212 654 187 484", href: "tel:+212654187484" },
                  { icon: MessageCircle, label: t.whatsappLabel, value: "+212 654 187 484", href: whatsappLink() },
                  { icon: MapPin, label: t.addressLabel, value: t.address },
                ].map(({ icon: Icon, label: l, value, href }) => (
                  <li key={l} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-ctl-yellow">
                      <Icon className="h-5 w-5 text-ctl-black" />
                    </span>
                    <span>
                      <span className="block text-sm text-white/50">{l}</span>
                      {href ? (
                        <a
                          href={href}
                          dir="ltr"
                          className="font-semibold hover:text-ctl-yellow"
                          {...(href.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="font-semibold">{value}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="flex items-center gap-2 text-sm text-white/50">
                  <Clock className="h-4 w-4 text-ctl-yellow" />
                  {t.hoursLabel}
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  {t.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4">
                      <dt className="text-white/80">{h.day}</dt>
                      <dd className="font-semibold">{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-xs text-white/40">{t.hoursNote}</p>
              </div>
              <Image
                src="/images/neo-mascot.png"
                alt=""
                width={120}
                height={120}
                className="pointer-events-none absolute -end-4 -top-12 hidden w-24 lg:block"
              />
            </div>

            <div className="rounded-[2rem] bg-ctl-yellow p-8 text-ctl-black">
              <p className="font-display text-xl font-semibold">{t.workshopTitle}</p>
              <p className="mt-2 text-ctl-black/75">{t.workshopText}</p>
              <Link
                href="/ateliers"
                className="group mt-5 inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-8"
              >
                {t.workshopCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
