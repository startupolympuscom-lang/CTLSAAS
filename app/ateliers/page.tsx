import type { Metadata } from "next"
import WorkshopsClient from "@/components/site/pages/workshops-client"

export const metadata: Metadata = {
  title: "Ateliers découverte IA | CTL",
  description:
    "Un atelier de 2 heures avec vos équipes pour repérer les tâches que l'IA peut prendre en charge. Premier atelier offert.",
  alternates: { canonical: "https://www.ctlsolution.org/ateliers" },
}

export default function WorkshopsPage() {
  return <WorkshopsClient />
}
