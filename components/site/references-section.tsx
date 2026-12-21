"use client"

import { useSiteContent } from "@/lib/use-site-content"
import { ArrowUpRight } from "lucide-react"
import { SectionHeading } from "./section-heading"

export function ReferencesSection({
  showHeading = true,
  showSupport = false,
  supportOnly = false,
}: {
  showHeading?: boolean
  showSupport?: boolean
  /** Only the "Ils ont misé sur CTL" block, without the client cards. */
  supportOnly?: boolean
}) {
  const { c } = useSiteContent()

  return (
    <section id={supportOnly ? "support" : "references"} className="py-24 bg-moroccan-sand/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && <SectionHeading eyebrow={c.references.eyebrow} title={c.references.title} />}

        {!supportOnly && (
        <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 ${showHeading ? "mt-16" : ""}`}>
          {c.references.items.map((ref) => {
            const showFigures = ref.figuresApproved && ref.figures.length > 0

            return (
              <article
                key={ref.id}
                className="flex flex-col rounded-3xl bg-white p-8 lg:p-10 shadow-medium border border-gray-100"
              >
                <div className="flex items-center justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-moroccan-charcoal">{ref.client}</h3>
                    <p className="mt-1 text-sm text-gray-500">{ref.sector}</p>
                  </div>
                  {ref.logo && <img src={ref.logo} alt={ref.client} className="h-14 w-auto max-w-[8rem] flex-shrink-0 object-contain" />}
                </div>

                <span className="mt-6 inline-flex w-fit rounded-full bg-moroccan-yellow/20 px-3 py-1 text-xs font-bold text-moroccan-charcoal">
                  {ref.service}
                </span>
                <p className="mt-4 text-gray-600 leading-relaxed">{ref.description}</p>

                {showFigures && (
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {ref.figures.map((figure) => (
                      <li
                        key={figure}
                        className="rounded-xl bg-moroccan-charcoal px-4 py-3 text-sm font-semibold text-white leading-snug"
                      >
                        {figure}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            )
          })}
        </div>
        )}

        {(showSupport || supportOnly) && (
          <div className={supportOnly ? "" : "mt-24"}>
            <SectionHeading eyebrow={c.references.support.eyebrow} title={c.references.support.title} />
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
              {c.references.support.items.map((item) => (
                <article key={item.name} className="flex flex-col rounded-3xl bg-white p-8 lg:p-10 shadow-medium border border-gray-100">
                  <div className="flex items-center justify-between gap-6">
                    <div>
                      <h3 className="text-2xl font-display font-bold text-moroccan-charcoal">{item.name}</h3>
                      <p className="mt-1 text-sm text-gray-500">{item.sector}</p>
                    </div>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.name} className="flex-shrink-0 transition-opacity hover:opacity-80">
                        <img src={item.logo} alt={item.name} className="h-14 w-auto max-w-[8rem] object-contain" />
                      </a>
                    ) : (
                      <img src={item.logo} alt={item.name} className="h-14 w-auto max-w-[8rem] flex-shrink-0 object-contain" />
                    )}
                  </div>
                  <span className="mt-6 inline-flex w-fit rounded-full bg-moroccan-charcoal px-3 py-1 text-xs font-bold text-moroccan-yellow">
                    {item.tag}
                  </span>
                  <p className="mt-4 text-gray-600 leading-relaxed">{item.description}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-sm font-semibold text-moroccan-charcoal underline-offset-4 hover:underline"
                    >
                      {new URL(item.url).hostname.replace(/^www\./, "")}
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
