import type { Metadata } from "next"
import HomePageClient from "./home-client"
import {
  JsonLd,
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
  createFAQSchema,
} from "@/components/seo/json-ld"

export const metadata: Metadata = {
  title: "CTL | L'IA au service de votre performance",
  description:
    "CTL conçoit et déploie des agents IA pour les enseignes et les industriels : service client en darija, français et arabe, gestion des avis Google, saisie automatique dans votre ERP.",
  openGraph: {
    title: "CTL | L'IA au service de votre performance",
    description:
      "Des agents IA qui répondent à vos clients, gèrent vos avis Google et saisissent vos documents dans votre ERP. Et des ateliers CTL Lab pour vos équipes.",
    url: "https://www.ctlsolution.org",
    images: [
      {
        url: "/og-image.png?v=2",
        width: 1200,
        height: 630,
        alt: "CTL, l'IA au service de votre performance",
      },
    ],
  },
  alternates: {
    canonical: "https://www.ctlsolution.org",
  },
}

const homeFAQs = [
  {
    question: "Quels services propose CTL ?",
    answer:
      "CTL propose quatre services : la gestion automatisée des avis Google, un agent service client IA, la saisie automatique de vos documents dans l'ERP (Neo Docs) et des ateliers CTL Lab pour les équipes.",
  },
  {
    question: "Où est basée CTL ?",
    answer: "CTL est basée à Meknès et travaille avec des entreprises dans tout le Maroc.",
  },
  {
    question: "Dans quelles langues répondent les agents IA de CTL ?",
    answer: "Les agents répondent en darija, en français, en arabe et en anglais.",
  },
  {
    question: "Comment démarrer avec CTL ?",
    answer:
      "Par un atelier de 2 heures avec vos équipes, pour repérer les tâches à confier à l'IA.",
  },
]

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={createFAQSchema(homeFAQs)} />
      <HomePageClient />
    </>
  )
}
