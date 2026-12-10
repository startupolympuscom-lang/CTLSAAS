"use client"

import { useEffect, useState } from "react"
import { BellRing, CheckCircle2, Star } from "lucide-react"
import type { ReviewSample } from "@/lib/experience-content"
import { useTypewriter } from "./hooks"

function Stars({ count }: { count: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${count}/5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < count ? "fill-ctl-yellow text-ctl-yellow" : "text-white/20"}`} />
      ))}
    </span>
  )
}

export function ReviewsDemo({
  samples,
  labels,
}: {
  samples: ReviewSample[]
  labels: { store: string; pick: string; replyBy: string; generating: string; posted: string }
}) {
  const [selected, setSelected] = useState(1)
  const [phase, setPhase] = useState<"thinking" | "writing">("thinking")
  const review = samples[selected]
  const { output, done } = useTypewriter(review.reply, phase === "writing", 14)

  useEffect(() => {
    setPhase("thinking")
    const id = window.setTimeout(() => setPhase("writing"), 900)
    return () => window.clearTimeout(id)
  }, [selected])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8">
      <div>
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-white/50">{labels.pick}</p>
        <div className="mt-3 flex flex-col gap-3">
          {samples.map((s, i) => (
            <button
              key={s.author}
              type="button"
              onClick={() => setSelected(i)}
              className={`rounded-2xl border px-5 py-4 text-start transition-all ${
                selected === i
                  ? "border-ctl-yellow bg-ctl-yellow/10"
                  : "border-white/10 bg-white/5 hover:border-white/30"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-white">{s.author}</span>
                <Stars count={s.stars} />
              </div>
              <p className="mt-2 text-sm text-white/70">{s.text}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Google Maps-style card */}
      <div className="rounded-[2rem] bg-white p-6 sm:p-8 text-ctl-black shadow-2xl">
        <div className="flex items-center gap-3 border-b border-black/10 pb-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ctl-black font-display text-lg font-bold text-ctl-yellow">G</span>
          <p className="font-semibold">{labels.store}</p>
        </div>

        <div key={selected} className="animate-ctl-pop pt-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ctl-gray font-semibold">
              {review.author.charAt(0)}
            </span>
            <div>
              <p className="text-sm font-semibold">{review.author}</p>
              <span className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-3.5 w-3.5 ${i < review.stars ? "fill-ctl-yellow text-ctl-yellow" : "text-black/15"}`} />
                ))}
              </span>
            </div>
          </div>
          <p className="mt-3 text-[15px] text-black/80">{review.text}</p>

          <div className="mt-5 rounded-2xl bg-ctl-gray/70 p-4 ms-6">
            <p className="text-xs font-bold uppercase tracking-wider text-black/50">{labels.replyBy}</p>
            <p className="mt-2 min-h-[4.5rem] text-[15px] leading-relaxed">
              {phase === "thinking" ? <span className="text-black/50">{labels.generating}</span> : output}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 min-h-[2.25rem]">
            {done && phase === "writing" && (
              <span className="animate-ctl-pop inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                {labels.posted}
              </span>
            )}
            {done && phase === "writing" && review.alert && (
              <span className="animate-ctl-pop inline-flex items-center gap-2 rounded-full bg-ctl-coral/15 px-3 py-1.5 text-sm font-semibold text-ctl-coral">
                <BellRing className="h-4 w-4" />
                {review.alert}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
