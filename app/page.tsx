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
  title: "CTL | Agents IA pour les entreprises marocaines",
  description:
    "CTL conçoit et déploie des agents IA pour les enseignes et industriels marocains : service client en darija, français et arabe, gestion des avis Google, saisie automatique dans votre ERP.",
  openGraph: {
    title: "CTL | Agents IA pour les entreprises marocaines",
    description:
      "Service client IA, gestion des avis Google, indexation automatique des documents financiers et ateliers découverte IA.",
    url: "https://www.ctlsolution.org",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CTL, agents IA pour les entreprises marocaines",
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
      "CTL propose quatre services : la gestion automatisée des avis Google, un agent service client IA, l'indexation automatique des documents financiers dans l'ERP (AutoIndex) et des ateliers découverte IA pour les équipes.",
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
      "Par un atelier découverte de 2 heures avec vos équipes, pour repérer les tâches à automatiser. Le premier atelier est offert.",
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
