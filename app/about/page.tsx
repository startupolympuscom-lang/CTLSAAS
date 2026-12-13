import type { Metadata } from "next"
import AboutPageClient from "./about-client"
import { JsonLd, createBreadcrumbSchema } from "@/components/seo/json-ld"

export const metadata: Metadata = {
  title: "À propos | CTL",
  description:
    "CTL, startup IA née à Meknès, construit des agents IA pour les entreprises marocaines. Incubée par l'Université Al Akhawayn et Startup Olympus.",
  alternates: { canonical: "https://www.ctlsolution.org/about" },
}

const aboutPageSchema = {
  "@context": "https://schema.org" as const,
  "@type": "AboutPage" as const,
  name: "À propos de CTL",
  description: "CTL, startup IA née à Meknès, construit des agents IA pour les entreprises marocaines.",
  url: "https://www.ctlsolution.org/about",
  mainEntity: {
    "@id": "https://www.ctlsolution.org/#organization",
  },
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutPageSchema} />
      <JsonLd
        data={createBreadcrumbSchema([
          { name: "Accueil", url: "https://www.ctlsolution.org" },
          { name: "À propos", url: "https://www.ctlsolution.org/about" },
        ])}
      />
      <AboutPageClient />
    </>
  )
}
