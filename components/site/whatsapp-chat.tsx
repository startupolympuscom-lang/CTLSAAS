"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Send, X } from "lucide-react"
import { useSiteContent } from "@/lib/use-site-content"
import { whatsappLink } from "@/lib/contact-copy"

const copy = {
  fr: {
    open: "Discuter sur WhatsApp",
    tease: "Curieux de ce qu'un agent IA ferait chez vous\u00a0?",
    teaseSub: "Écrivez-nous sur WhatsApp",
    close: "Fermer",
    name: "CTL",
    status: "Répond sur WhatsApp",
    greeting: "Salam ! On est toujours dans le coin pour un petit échange. Écrivez-nous, on continue sur WhatsApp.",
    quick: ["Je veux réserver un atelier CTL Lab", "Je veux voir une démo de vos agents", "J'ai une autre question"],
    placeholder: "Votre message…",
    send: "Envoyer sur WhatsApp",
  },
  en: {
    open: "Chat on WhatsApp",
    tease: "Curious what an AI agent could do for you?",
    teaseSub: "Write to us on WhatsApp",
    close: "Close",
    name: "CTL",
    status: "Replies on WhatsApp",
    greeting: "Hi there! We're always nearby for a quick chat. Write to us, we'll pick it up on WhatsApp.",
    quick: ["I'd like to book a CTL Lab workshop", "I'd like a demo of your agents", "I have another question"],
    placeholder: "Your message…",
    send: "Send on WhatsApp",
  },
  ar: {
    open: "تحدث معنا على واتساب",
    tease: "هل تتساءل عما يمكن أن يفعله وكيل ذكاء اصطناعي لديكم؟",
    teaseSub: "راسلنا على واتساب",
    close: "إغلاق",
    name: "CTL",
    status: "يرد على واتساب",
    greeting: "السلام! نحن دائما قريبون لدردشة سريعة. اكتب لنا، ونكمل على واتساب.",
    quick: ["أريد حجز ورشة CTL Lab", "أريد عرضا لوكلائكم", "لدي سؤال آخر"],
    placeholder: "رسالتك…",
    send: "إرسال على واتساب",
  },
}

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.02C2.64 6.87 6.86 2.65 12.06 2.65c2.52 0 4.88.98 6.66 2.76a9.35 9.35 0 0 1 2.75 6.66c0 5.2-4.22 9.42-9.42 9.42m8.02-17.44A11.26 11.26 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.94 1.51 5.66L.62 23.25l5.65-1.48a11.3 11.3 0 0 0 5.78 1.48c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.31-8.01" />
    </svg>
  )
}

/** Floating chat bubble: the visitor writes a first message, which opens WhatsApp with it pre-filled. */
export function WhatsAppChat() {
  const { language } = useSiteContent()
  const t = copy[language] ?? copy.fr
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [tease, setTease] = useState(false)

  // A short teaser appears once per visit, a few seconds in, to invite the first message
  useEffect(() => {
    if (sessionStorage.getItem("ctl-wa-tease")) return
    const id = window.setTimeout(() => setTease(true), 6000)
    return () => window.clearTimeout(id)
  }, [])
  const hideTease = () => {
    setTease(false)
    sessionStorage.setItem("ctl-wa-tease", "1")
  }
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    // No autofocus on phones: it would pop the keyboard over the quick replies
    if (open && window.innerWidth >= 768) inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const toggle = () => {
    hideTease()
    setOpen((o) => !o)
  }

  const go = (message: string) => {
    if (!message.trim()) return
    window.open(whatsappLink(message.trim()), "_blank", "noopener,noreferrer")
    setText("")
    setOpen(false)
  }

  return (
    <div className="fixed bottom-5 end-5 z-50 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <div
          role="dialog"
          aria-label={t.open}
          className="w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-[1.75rem] bg-white shadow-2xl ring-1 ring-black/10 animate-ctl-pop"
        >
          <div className="flex items-center gap-3 bg-ctl-black px-5 py-4 text-white">
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-ctl-yellow">
              <Image src="/images/neo-face.png" alt="" width={40} height={40} className="h-full w-full scale-[1.15] object-contain" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display font-semibold">{t.name}</p>
              <p className="flex items-center gap-1.5 text-xs text-white/60">
                <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                {t.status}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 bg-[#F4F4F4] px-4 py-5">
            <p className="max-w-[90%] rounded-2xl rounded-ss-sm bg-white px-4 py-3 text-sm leading-relaxed text-ctl-black shadow-subtle">
              {t.greeting}
            </p>
            <div className="flex flex-col items-end gap-2">
              {t.quick.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => go(q)}
                  className="rounded-full border border-ctl-black/15 bg-white px-4 py-2 text-start text-sm font-medium text-ctl-black transition-colors hover:border-ctl-black hover:bg-ctl-yellow"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              go(text)
            }}
            className="flex items-end gap-2 border-t border-black/10 p-3"
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  go(text)
                }
              }}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              className="max-h-28 min-h-[2.75rem] flex-1 resize-none rounded-2xl border border-black/10 px-4 py-2.5 text-sm text-ctl-black focus:border-ctl-black focus:outline-none"
            />
            <button
              type="submit"
              disabled={!text.trim()}
              aria-label={t.send}
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-opacity disabled:opacity-40"
            >
              <Send className="h-4 w-4 rtl:-scale-x-100" />
            </button>
          </form>
        </div>
      )}

      {tease && !open && (
        <div className="relative flex max-w-[17rem] items-start gap-3 rounded-2xl rounded-ee-sm bg-white p-4 pe-9 shadow-2xl ring-1 ring-black/10 animate-ctl-pop">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-ctl-yellow">
            <Image src="/images/neo-face.png" alt="" width={36} height={36} className="h-full w-full scale-[1.15] object-contain" />
          </span>
          <button type="button" onClick={toggle} className="text-start">
            <span className="block text-sm font-semibold leading-snug text-ctl-black">{t.tease}</span>
            <span className="mt-1 block whitespace-nowrap text-xs font-semibold text-[#128C7E]">{t.teaseSub} <span className="inline-block rtl:rotate-180">→</span></span>
          </button>
          <button
            type="button"
            onClick={hideTease}
            aria-label={t.close}
            className="absolute end-2 top-2 flex h-6 w-6 items-center justify-center rounded-full text-black/40 hover:bg-black/5 hover:text-black"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? t.close : t.open}
        className="relative isolate flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-strong ring-4 ring-white transition-transform hover:-translate-y-0.5"
      >
        {!open && (
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50 [animation-duration:2.5s] motion-reduce:hidden" aria-hidden="true" />
        )}
        {open ? <X className="h-6 w-6" /> : <WhatsAppGlyph className="h-7 w-7" />}
      </button>
    </div>
  )
}
