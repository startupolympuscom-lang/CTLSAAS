"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { BedDouble, Cog, ExternalLink, Headset, Refrigerator, RotateCcw, Send, Sparkles, WashingMachine } from "lucide-react"
import { agentGreeting, initialAgentState, respond, type AgentState, type AgentTurn, type ProductCard } from "@/lib/demo/neo-agent"
import { playgroundCopy } from "@/lib/demo/playground-copy"
import { useSiteContent } from "@/lib/use-site-content"
import { useTypewriter } from "@/components/experience/hooks"

interface Message {
  from: "user" | "neo"
  text: string
  rtl?: boolean
  products?: ProductCard[]
}

const productIcons = { mattress: BedDouble, fridge: Refrigerator, washer: WashingMachine }

function ProductCarousel({ products, recommendedLabel }: { products: ProductCard[]; recommendedLabel: string }) {
  return (
    <div className="mt-2 flex max-w-full snap-x gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
      {products.map((product) => {
        const Icon = productIcons[product.category]
        return (
          <a
            key={product.name}
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`w-52 flex-shrink-0 snap-start overflow-hidden rounded-2xl border bg-white text-ctl-black ${
              product.recommended ? "border-ctl-yellow ring-2 ring-ctl-yellow/60" : "border-white/10"
            }`}
          >
            <div className="relative flex h-16 items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
              <Icon className="h-8 w-8 text-gray-500" strokeWidth={1.5} />
              {product.recommended && (
                <span className="absolute start-2 top-2 rounded-full bg-ctl-yellow px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wide">
                  {recommendedLabel}
                </span>
              )}
            </div>
            <div className="p-3">
              <p className="line-clamp-2 text-sm font-semibold leading-snug">{product.name}</p>
              <p className="mt-1 text-sm font-bold">{product.price}</p>
              <p className="mt-2 flex items-center gap-1 truncate text-[0.6875rem] text-blue-600">
                <ExternalLink className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">{product.url}</span>
              </p>
            </div>
          </a>
        )
      })}
    </div>
  )
}

function Typed({ text }: { text: string }) {
  const { output } = useTypewriter(text, true, 12)
  return <>{output}</>
}

export function AgentPlayground({ compact = false }: { compact?: boolean }) {
  const { language } = useSiteContent()
  const p = playgroundCopy(language).agent
  const greeting = language === "en" ? agentGreeting.en : agentGreeting.fr

  const [messages, setMessages] = useState<Message[]>([{ from: "neo", text: greeting }])
  const [turns, setTurns] = useState<(AgentTurn & { message: string })[]>([])
  const [asked, setAsked] = useState<string[]>([])
  const [typing, setTyping] = useState(false)
  const state = useRef<AgentState>(initialAgentState)
  const scrollRef = useRef<HTMLDivElement>(null)
  const traceRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  const contentRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const box = scrollRef.current
    const content = contentRef.current
    if (!box || !content) return
    // Follow the reply while it types and when product cards appear
    const follow = () => box.scrollTo({ top: box.scrollHeight })
    const observer = new ResizeObserver(follow)
    observer.observe(content)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    traceRef.current?.scrollTo({ top: traceRef.current.scrollHeight, behavior: "smooth" })
  }, [turns])
  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    setMessages((m) => (m.length === 1 ? [{ from: "neo", text: greeting }] : m))
  }, [greeting])

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text || typing) return
    const isRtl = /[؀-ۿ]/.test(text)
    setMessages((m) => [...m, { from: "user", text, rtl: isRtl }])
    setAsked((a) => [...a, text])
    setTyping(true)
    const { turn, state: next } = respond(text, state.current)
    state.current = next
    timer.current = window.setTimeout(() => {
      setTyping(false)
      setTurns((t) => [...t, { ...turn, message: text }])
      setMessages((m) => [...m, { from: "neo", text: turn.reply, rtl: turn.lang === "ar", products: turn.products }])
    }, 700 + Math.min(text.length * 15, 900))
  }

  const reset = () => {
    window.clearTimeout(timer.current)
    state.current = initialAgentState
    setMessages([{ from: "neo", text: greeting }])
    setTurns([])
    setAsked([])
    setTyping(false)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_1fr]">
      {/* Chat */}
      <div className={`flex ${compact ? "lg:h-[43.75rem]" : "lg:h-[48.75rem]"} flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-ctl-charcoal shadow-2xl`}>
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-ctl-black px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full bg-ctl-yellow">
              <Image src="/images/neo-mascot.png" alt="" width={40} height={40} className="h-full w-full translate-y-1 scale-150 object-cover object-top" />
            </div>
            <div>
              <p className="font-semibold text-white">{p.store}</p>
              <p className="flex items-center gap-1.5 text-xs text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {p.online}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/70 hover:border-ctl-yellow hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {p.restart}
          </button>
        </div>

        <div ref={scrollRef} className="h-[27.5rem] overflow-y-auto px-4 py-5 lg:h-auto lg:flex-1" aria-live="polite">
          <div ref={contentRef} className="space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex flex-col ${m.from === "user" ? "items-end" : "items-start"} animate-ctl-pop`}>
              <div
                dir={m.rtl ? "rtl" : "ltr"}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-[0.9375rem] leading-relaxed ${
                  m.from === "user" ? "rounded-ee-sm bg-ctl-yellow text-ctl-black" : "rounded-es-sm bg-white/10 text-white"
                }`}
              >
                {m.from === "neo" && i === messages.length - 1 && i > 0 ? <Typed text={m.text} /> : m.text}
              </div>
              {m.products && <ProductCarousel products={m.products} recommendedLabel={language === "en" ? "Recommended" : "Conseillé"} />}
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="ctl-typing flex gap-1 rounded-2xl bg-white/10 px-4 py-4" aria-label={p.typing}>
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="h-2 w-2 rounded-full bg-white" />
              </div>
            </div>
          )}
          </div>
        </div>

        <div className="border-t border-white/10 bg-ctl-black/60 px-4 pb-4 pt-3">
          <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-white/50">
            <Send className="h-3.5 w-3.5 text-ctl-yellow" />
            {p.suggestionsLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {p.suggestions.map((s) => {
              const used = asked.includes(s)
              return (
                <button
                  key={s}
                  type="button"
                  disabled={typing || used}
                  onClick={() => send(s)}
                  dir={/[\u0600-\u06FF]/.test(s) ? "rtl" : "ltr"}
                  className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors disabled:cursor-default ${
                    used
                      ? "border-white/5 text-white/30 line-through decoration-white/20"
                      : "border-white/15 text-white/85 hover:border-ctl-yellow hover:bg-ctl-yellow/10 hover:text-white disabled:opacity-40"
                  }`}
                >
                  {s}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Behind the scenes */}
      <div className={`flex h-[22.5rem] ${compact ? "lg:h-[43.75rem]" : "lg:h-[48.75rem]"} flex-col rounded-[2rem] border border-white/10 bg-white/[0.03] p-5`}>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ctl-yellow">
          <Cog className="h-4 w-4" />
          {p.behindTitle}
        </p>
        <div ref={traceRef} className="mt-4 flex-1 space-y-3 overflow-y-auto pe-1">
          {turns.length === 0 && <p className="text-sm text-white/45">{p.behindEmpty}</p>}
          {turns.map((t, i) => (
            <div key={i} className="animate-ctl-pop rounded-2xl border border-white/10 bg-ctl-black/60 p-4 text-sm">
              <p className="truncate text-white/50" dir="auto">
                « {t.message} »
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/80">
                  {p.language} : <strong className="text-white">{p.langNames[t.lang]}</strong>
                </span>
                <span className="rounded-full bg-ctl-yellow/15 px-2.5 py-1 text-xs text-ctl-yellow">
                  {p.intent} : <strong>{p.intents[t.intent]}</strong>
                </span>
              </div>
              <p className="mt-3 text-[0.6875rem] font-bold uppercase tracking-wider text-white/40">{p.actions}</p>
              {t.tools.length === 0 ? (
                <p className="mt-1 text-white/50">{p.noAction}</p>
              ) : (
                <ul className="mt-1.5 space-y-1 font-mono text-[0.78125rem]" dir="ltr">
                  {t.tools.map((tool, j) => (
                    <li key={j} className="flex flex-wrap items-center gap-x-2 text-white/80">
                      <Sparkles className="h-3 w-3 text-ctl-yellow" />
                      <span className="text-ctl-yellow">{tool.name}</span>
                      <span className="text-white/50">({tool.args})</span>
                      <span className="text-emerald-300">→ {tool.result}</span>
                    </li>
                  ))}
                </ul>
              )}
              {t.handoff && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-ctl-coral/15 px-3 py-1 text-xs font-semibold text-ctl-coral">
                  <Headset className="h-3.5 w-3.5" />
                  {p.handoff}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
