"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { publishedArticles } from "@/lib/site-content"
import { useSiteContent } from "@/lib/use-site-content"
import { SectionHeading } from "@/components/site/section-heading"
import { formatArticleDate } from "@/components/site/format-date"

export default function NewsClient() {
  const { c } = useSiteContent()

  return (
    <section className="py-20 bg-white min-h-[60vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" eyebrow={c.news.eyebrow} title={c.news.title} intro={c.news.intro} />

        {publishedArticles.length === 0 ? (
          <p className="mt-16 text-center text-gray-500">{c.news.empty}</p>
        ) : (
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" lang="fr" dir="ltr">
            {publishedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/actualites/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-subtle hover:shadow-medium hover:-translate-y-1 transition-all duration-300"
              >
                {article.image && (
                  <div className="relative aspect-[4/3] overflow-hidden bg-moroccan-yellow">
                    <Image
                      src={article.image.src}
                      alt={article.image.alt}
                      fill
                      sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: article.image.focus }}
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span className="rounded-full bg-moroccan-yellow/20 px-3 py-1 text-xs font-bold text-moroccan-charcoal">
                      {article.tag}
                    </span>
                    {article.date && <time dateTime={article.date}>{formatArticleDate(article.date)}</time>}
                  </div>
                  <h2 className="mt-4 text-lg font-display font-bold text-moroccan-charcoal leading-snug">{article.title}</h2>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-3">{article.excerpt}</p>
                  <span className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-semibold text-moroccan-charcoal">
                    {c.common.readArticle}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
