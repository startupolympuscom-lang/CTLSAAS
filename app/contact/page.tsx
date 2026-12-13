import type { Metadata } from "next"
import ContactPageClient from "./contact-client"
import { JsonLd, createBreadcrumbSchema, localBusinessSchema } from "@/components/seo/json-ld"

export const metadata: Metadata = {
  title: "Contact | CTL",
  description: "Dites-nous ce qui prend le plus de temps à vos équipes. CTL vous répond sous 24 heures.",
  alternates: { canonical: "https://www.ctlsolution.org/contact" },
}

const contactPageSchema = {
  "@context": "https://schema.org" as const,
  "@type": "ContactPage" as const,
  name: "Contacter CTL",
  description: "Dites-nous ce qui prend le plus de temps à vos équipes. CTL vous répond sous 24 heures.",
  url: "https://www.ctlsolution.org/contact",
  mainEntity: {
    "@id": "https://www.ctlsolution.org/#localbusiness",
  },
}

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageSchema} />
      <JsonLd data={localBusinessSchema} />
      <JsonLd
        data={createBreadcrumbSchema([
          { name: "Accueil", url: "https://www.ctlsolution.org" },
          { name: "Contact", url: "https://www.ctlsolution.org/contact" },
        ])}
      />
      <ContactPageClient />
    </>
  )
}
