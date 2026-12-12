import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { siteContent } from "@/lib/site-content"
import ServiceDetailClient from "@/components/site/pages/service-detail-client"

const services = siteContent.fr.services.items

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = services.find((s) => s.slug === params.slug)
  if (!service) return {}
  return {
    title: `${service.title} | CTL`,
    description: `${service.short} ${service.solution}`,
    alternates: { canonical: `https://www.ctlsolution.org/services/${service.slug}` },
  }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  if (!services.some((s) => s.slug === params.slug)) notFound()
  return <ServiceDetailClient slug={params.slug} />
}
