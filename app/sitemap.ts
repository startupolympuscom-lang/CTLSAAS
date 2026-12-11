import type { MetadataRoute } from 'next'
import { publishedArticles, siteContent } from '@/lib/site-content'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.ctlsolution.org'
  const lastModified = new Date()

  const pages: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
    ...siteContent.fr.services.items.filter((service) => service.slug !== "ateliers").map((service) => ({
      path: `/services/${service.slug}`,
      priority: 0.8,
      changeFrequency: 'monthly' as const,
    })),
    { path: '/essayer', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/references', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/ateliers', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/actualites', priority: 0.8, changeFrequency: 'weekly' },
    ...publishedArticles.map((article) => ({
      path: `/actualites/${article.slug}`,
      priority: 0.6,
      changeFrequency: 'monthly' as const,
    })),
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.7, changeFrequency: 'monthly' },
  ]

  return pages.map((page) => ({
    url: `${baseUrl}${page.path}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))
}
