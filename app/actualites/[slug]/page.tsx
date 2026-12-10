import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { publishedArticles } from "@/lib/site-content"
import { formatArticleDate } from "@/components/site/format-date"

export function generateStaticParams() {
  return publishedArticles.map((article) => ({ slug: article.slug }))
}

export const dynamicParams = false

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = publishedArticles.find((a) => a.slug === params.slug)
  if (!article) return {}
  return {
    title: `${article.title} | CTL`,
    description: article.excerpt,
    alternates: { canonical: `https://www.ctlsolution.org/actualites/${article.slug}` },
  }
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = publishedArticles.find((a) => a.slug === params.slug)
  if (!article) notFound()

  return (
    <article className="py-20 bg-white" lang="fr" dir="ltr">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/actualites"
          className="inline-flex items-center gap-2 text-sm font-semibold text-moroccan-charcoal/70 hover:text-moroccan-charcoal"
        >
          <ArrowLeft className="h-4 w-4" />
          Toutes les actualités
        </Link>

        <div className="mt-8 flex items-center gap-3 text-sm text-gray-500">
          <span className="rounded-full bg-moroccan-yellow/20 px-3 py-1 text-xs font-bold text-moroccan-charcoal">
            {article.tag}
          </span>
          {article.date && <time dateTime={article.date}>{formatArticleDate(article.date)}</time>}
        </div>
        <h1 className="mt-5 text-3xl md:text-5xl font-display font-bold text-moroccan-charcoal leading-tight text-balance">
          {article.title}
        </h1>

        <div className="mt-10 space-y-6 text-lg text-gray-700 leading-relaxed">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {article.bullets && (
            <div>
              <p className="font-semibold text-moroccan-charcoal">{article.bullets.intro}</p>
              <ul className="mt-3 list-disc space-y-2 ps-6">
                {article.bullets.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {article.closing && <p>{article.closing}</p>}
        </div>

        <div className="mt-16 rounded-2xl bg-moroccan-charcoal p-8 text-white">
          <p className="text-xl font-display font-bold">Un atelier de 2 heures pour savoir ce que l'IA peut faire chez vous.</p>
          <Link href="/ateliers" className="mt-4 inline-block font-semibold text-moroccan-yellow hover:underline">
            Réserver un atelier
          </Link>
        </div>
      </div>
    </article>
  )
}
