"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { RotateCcw, Send } from "lucide-react"
import { chatScripts, type ChatLang } from "@/lib/experience-content"
import { useTypewriter } from "./hooks"

interface Message {
  from: "user" | "neo"
  text: string
}

function NeoMessage({ text, animate }: { text: string; animate: boolean }) {
  const { output } = useTypewriter(text, true, animate ? 16 : 0)
  return <>{animate ? output : text}</>
}

export function ChatDemo({
  labels,
}: {
  labels: { pickLanguage: string; pickQuestion: string; online: string; restart: string; typing: string }
}) {
  const [lang, setLang] = useState<ChatLang>("darija")
  const script = chatScripts[lang]
  const [messages, setMessages] = useState<Message[]>([{ from: "neo", text: script.greeting }])
  const [asked, setAsked] = useState<number[]>([])
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number>()

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, typing])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const reset = (next: ChatLang = lang) => {
    window.clearTimeout(timer.current)
    setLang(next)
    setMessages([{ from: "neo", text: chatScripts[next].greeting }])
    setAsked([])
    setTyping(false)
  }

  const ask = (index: number) => {
    if (typing) return
    const turn = script.turns[index]
    setAsked((a) => [...a, index])
    setMessages((m) => [...m, { from: "user", text: turn.q }])
    setTyping(true)
    timer.current = window.setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { from: "neo", text: turn.a }])
    }, 1100)
  }

  const remaining = script.turns.map((t, i) => ({ ...t, i })).filter((t) => !asked.includes(t.i))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 items-stretch">
      {/* Controls */}
      <div className="flex flex-col gap-8">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-white/50">{labels.pickLanguage}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(Object.keys(chatScripts) as ChatLang[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => reset(key)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  lang === key ? "bg-ctl-yellow text-ctl-black" : "border border-white/15 text-white/80 hover:border-ctl-yellow"
                }`}
              >
                {chatScripts[key].label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-white/50">{labels.pickQuestion}</p>
          <div className="mt-3 flex flex-col gap-2" dir={script.dir}>
            {remaining.map((turn) => (
              <button
                key={`${lang}-${turn.i}`}
                type="button"
                disabled={typing}
                onClick={() => ask(turn.i)}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-start text-white transition-all hover:border-ctl-yellow hover:bg-ctl-yellow/10 disabled:opacity-50"
              >
                <span>{turn.q}</span>
                <Send className="h-4 w-4 flex-shrink-0 text-ctl-yellow transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </button>
            ))}
            {remaining.length === 0 && (
              <button
                type="button"
                onClick={() => reset()}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-ctl-yellow"
              >
                <RotateCcw className="h-4 w-4" />
                {labels.restart}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Phone-style chat window */}
      <div className="mx-auto flex h-[460px] w-full max-w-md flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-ctl-charcoal shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 bg-ctl-black px-5 py-4">
          <div className="relative h-10 w-10 overflow-hidden rounded-full bg-ctl-yellow">
            <Image src="/images/neo-mascot.png" alt="" width={40} height={40} className="h-full w-full object-cover object-top scale-150 translate-y-1" />
          </div>
          <div>
            <p className="font-semibold text-white">Neo</p>
            <p className="flex items-center gap-1.5 text-xs text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {labels.online}
            </p>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5" dir={script.dir} aria-live="polite">
          {messages.map((m, i) => (
            <div key={`${lang}-${i}`} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"} animate-ctl-pop`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                  m.from === "user"
                    ? "bg-ctl-yellow text-ctl-black rounded-ee-sm"
                    : "bg-white/10 text-white rounded-es-sm"
                }`}
              >
                {m.from === "neo" ? <NeoMessage text={m.text} animate={i === messages.length - 1 && i > 0} /> : m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="ctl-typing flex gap-1 rounded-2xl bg-white/10 px-4 py-4" aria-label={labels.typing}>
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="h-2 w-2 rounded-full bg-white" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
