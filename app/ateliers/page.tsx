import type { Metadata } from "next"
import ServiceDetailClient from "@/components/site/pages/service-detail-client"

export const metadata: Metadata = {
  title: "CTL Lab : ateliers IA pour vos équipes | CTL",
  description:
    "Un atelier de 2 heures avec vos équipes pour repérer les tâches que l'IA peut prendre en charge.",
  alternates: { canonical: "https://www.ctlsolution.org/ateliers" },
}

export default function WorkshopsPage() {
  return <ServiceDetailClient slug="ateliers" />
}
