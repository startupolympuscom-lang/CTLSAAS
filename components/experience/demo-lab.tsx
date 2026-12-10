"use client"

import { useState } from "react"
import { FileText, MessagesSquare, Star } from "lucide-react"
import { experienceContent } from "@/lib/experience-content"
import { useSiteContent } from "@/lib/use-site-content"
import { ChatDemo } from "./chat-demo"
import { ReviewsDemo } from "./reviews-demo"
import { AutoIndexDemo } from "./autoindex-demo"
import { Reveal } from "./reveal"

type Tab = "chat" | "reviews" | "autoindex"

export function DemoLab() {
  const { language } = useSiteContent()
  const d = experienceContent[language].demo
  const [tab, setTab] = useState<Tab>("chat")

  const tabs: { id: Tab; label: string; icon: typeof Star }[] = [
    { id: "chat", label: d.tabs.chat, icon: MessagesSquare },
    { id: "reviews", label: d.tabs.reviews, icon: Star },
    { id: "autoindex", label: d.tabs.autoindex, icon: FileText },
  ]

  return (
    <section id="demo" className="relative scroll-mt-28 overflow-hidden bg-ctl-black py-24 lg:py-32 text-white">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-ctl-yellow/60 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.25em] text-ctl-yellow">{d.eyebrow}</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-[1.05] text-balance">{d.title}</h2>
          <p className="mt-5 text-lg text-white/65">{d.intro}</p>
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1.5" role="tablist">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-sm font-semibold transition-all ${
                  tab === t.id ? "bg-ctl-yellow text-ctl-black shadow-lg" : "text-white/70 hover:text-white"
                }`}
              >
                <t.icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>
          <span className="text-xs text-white/40">{d.simulated}</span>
        </div>

        <div className="mt-10 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-5 sm:p-8 lg:p-12" role="tabpanel">
          <div key={`${tab}-${language}`} className="animate-ctl-pop">
            {tab === "chat" && <ChatDemo labels={d.chat} />}
            {tab === "reviews" && <ReviewsDemo samples={d.reviewSamples} labels={d.reviews} />}
            {tab === "autoindex" && <AutoIndexDemo fields={d.autoindex.fields} labels={d.autoindex} />}
          </div>
        </div>
      </div>
    </section>
  )
}
