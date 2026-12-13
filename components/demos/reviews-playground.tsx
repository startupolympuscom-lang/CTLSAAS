"use client"

import { useEffect, useMemo, useState, type FormEvent } from "react"
import { BellRing, Check, CheckCircle2, Clock, Send, Star } from "lucide-react"
import { analyzeReview, type ReviewAnalysis, type Tone } from "@/lib/demo/review-engine"
import { playgroundCopy } from "@/lib/demo/playground-copy"
import { useSiteContent } from "@/lib/use-site-content"
import { useTypewriter } from "@/components/experience/hooks"

interface PostedReview {
  id: number
  name: string
  stars: number
  text: string
  reply: string
  status: "posted" | "draft" | "writing"
  analysis?: ReviewAnalysis
}

function StarRow({ count, size = "h-4 w-4", dim = "text-black/15" }: { count: number; size?: string; dim?: string }) {
  return (
    <span className="flex gap-0.5" aria-label={`${count}/5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${size} ${i < count ? "fill-ctl-yellow text-ctl-yellow" : dim}`} />
      ))}
    </span>
  )
}

function WritingReply({ text, onDone }: { text: string; onDone: () => void }) {
  const { output, done } = useTypewriter(text, true, 12)
  useEffect(() => {
    if (done) onDone()
  }, [done, onDone])
  return <>{output}</>
}

let nextId = 100

export function ReviewsPlayground() {
  const { language } = useSiteContent()
  const p = playgroundCopy(language).reviews

  const [name, setName] = useState("")
  const [stars, setStars] = useState(2)
  const [hover, setHover] = useState(0)
  const [text, setText] = useState("")
  const [tone, setTone] = useState<Tone>("warm")
  const [thinking, setThinking] = useState(false)
  const [reviews, setReviews] = useState<PostedReview[]>(() =>
    p.seed.map((s, i) => ({ id: i, ...s, status: "posted" as const })),
  )

  useEffect(() => {
    setReviews((list) => (list.length === p.seed.length ? p.seed.map((s, i) => ({ id: i, ...s, status: "posted" as const })) : list))
  }, [p.seed])

  const average = useMemo(() => reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length, [reviews])
  const answered = reviews.filter((r) => r.status === "posted").length

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    if (!text.trim() || thinking) return
    const analysis = analyzeReview({ stars, text, name, tone })
    const id = nextId++
    const review: PostedReview = {
      id,
      name: name.trim() || (language === "en" ? "Guest" : "Client"),
      stars,
      text: text.trim(),
      reply: analysis.reply,
      status: "writing",
      analysis,
    }
    setThinking(true)
    setReviews((list) => [review, ...list])
    window.setTimeout(() => setThinking(false), 800)
    setText("")
    setName("")
  }

  const finishWriting = (id: number) =>
    setReviews((list) =>
      list.map((r) => (r.id === id && r.status === "writing" ? { ...r, status: r.analysis?.needsApproval ? "draft" : "posted" } : r)),
    )

  const approve = (id: number) => setReviews((list) => list.map((r) => (r.id === id ? { ...r, status: "posted" } : r)))

  const applyExample = (ex: { name: string; stars: number; text: string }) => {
    setName(ex.name)
    setStars(ex.stars)
    setText(ex.text)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
      {/* Write a review */}
      <form onSubmit={submit} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ctl-yellow">{p.writeTitle}</p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto]">
          <label className="block">
            <span className="text-sm text-white/60">{p.nameLabel}</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={p.namePlaceholder}
              maxLength={30}
              dir="auto"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/30 focus:border-ctl-yellow focus:outline-none"
            />
          </label>
          <div>
            <span className="text-sm text-white/60">{p.starsLabel}</span>
            <div className="mt-1.5 flex gap-1 py-1.5" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`${n}/5`}
                  aria-pressed={stars === n}
                  onMouseEnter={() => setHover(n)}
                  onClick={() => setStars(n)}
                  className="transition-transform hover:scale-110"
                >
                  <Star className={`h-7 w-7 ${n <= (hover || stars) ? "fill-ctl-yellow text-ctl-yellow" : "text-white/25"}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <label className="mt-4 block">
          <span className="text-sm text-white/60">{p.textLabel}</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={p.textPlaceholder}
            rows={3}
            maxLength={400}
            dir="auto"
            className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:border-ctl-yellow focus:outline-none"
          />
        </label>

        <p className="mt-4 text-sm text-white/60">{p.examplesLabel}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {p.examples.map((ex) => (
            <button
              key={ex.name}
              type="button"
              onClick={() => applyExample(ex)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80 hover:border-ctl-yellow hover:text-white"
            >
              {ex.name}
              <span className="text-ctl-yellow">{ex.stars}★</span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-white/60">{p.toneLabel}</p>
            <div className="mt-1.5 inline-flex rounded-full border border-white/15 p-1">
              {(["warm", "formal"] as Tone[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold ${tone === t ? "bg-ctl-yellow text-ctl-black" : "text-white/70"}`}
                >
                  {p.tones[t]}
                </button>
              ))}
            </div>
          </div>
          <button
            type="submit"
            disabled={!text.trim() || thinking}
            className="inline-flex items-center gap-2 rounded-full bg-ctl-yellow px-6 py-3 font-bold text-ctl-black transition-transform hover:-translate-y-0.5 disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
            {p.submit}
          </button>
        </div>
      </form>

      {/* Google-style listing */}
      <div className="flex h-[40rem] flex-col overflow-hidden rounded-[2rem] bg-white text-ctl-black shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ctl-black font-display text-lg font-bold text-ctl-yellow">G</span>
            <div>
              <p className="font-semibold">{p.store}</p>
              <div className="flex items-center gap-2 text-sm text-black/60">
                <span className="font-bold text-ctl-black">{average.toFixed(1).replace(".", language === "en" ? "." : ",")}</span>
                <StarRow count={Math.round(average)} size="h-3.5 w-3.5" />
                <span>
                  {reviews.length} {p.stats.reviews}
                </span>
              </div>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {answered}/{reviews.length} {p.stats.answered}
          </span>
        </div>

        <ul className="flex-1 divide-y divide-black/5 overflow-y-auto px-6">
          {reviews.map((r) => (
            <li key={r.id} className="animate-ctl-pop py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ctl-gray font-semibold">{r.name.charAt(0)}</span>
                <div>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <StarRow count={r.stars} size="h-3.5 w-3.5" />
                </div>
              </div>
              <p className="mt-2 text-[0.9375rem] text-black/80" dir="auto">
                {r.text}
              </p>

              {r.analysis && (
                <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
                  <span className="rounded-full bg-black/5 px-2.5 py-1 text-black/60">
                    {p.detected} : {playgroundCopy(language).agent.langNames[r.analysis.lang]}
                  </span>
                  {r.analysis.mentions.length === 0 && (
                    <span className="rounded-full bg-black/5 px-2.5 py-1 font-semibold text-black/60">{p.noTopic}</span>
                  )}
                  {r.analysis.mentions.map((m) => (
                    <span
                      key={m.topic}
                      className={`rounded-full px-2.5 py-1 font-semibold ${m.positive ? "bg-emerald-100 text-emerald-800" : "bg-ctl-coral/15 text-ctl-coral"}`}
                    >
                      {m.positive ? "+" : "−"} {p.topics[m.topic]}
                    </span>
                  ))}
                </div>
              )}

              <div className={`mt-3 ms-6 rounded-2xl p-4 ${r.status === "draft" ? "border border-dashed border-ctl-coral/50 bg-ctl-coral/5" : "bg-ctl-gray/70"}`}>
                <p className="text-xs font-bold uppercase tracking-wider text-black/50">{p.replyBy}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed" dir={r.analysis?.lang === "ar" ? "rtl" : "auto"}>
                  {r.status === "writing" ? (
                    thinking && r.id === reviews[0]?.id ? (
                      <span className="text-black/50">{p.generating}</span>
                    ) : (
                      <WritingReply text={r.reply} onDone={() => finishWriting(r.id)} />
                    )
                  ) : (
                    r.reply
                  )}
                </p>
              </div>

              {r.status !== "writing" && r.analysis && (
                <div className="mt-3 ms-6 flex flex-wrap items-center gap-2">
                  {r.status === "posted" ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {p.posted}
                    </span>
                  ) : (
                    <>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1 text-xs font-semibold text-black/70">
                        <Clock className="h-3.5 w-3.5" />
                        {p.draft}
                      </span>
                      <button
                        type="button"
                        onClick={() => approve(r.id)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ctl-black px-3 py-1 text-xs font-semibold text-white hover:bg-black/80"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {p.approve}
                      </button>
                    </>
                  )}
                  {r.analysis.needsApproval && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ctl-coral/15 px-3 py-1 text-xs font-semibold text-ctl-coral">
                      <BellRing className="h-3.5 w-3.5" />
                      {p.alert}
                    </span>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
