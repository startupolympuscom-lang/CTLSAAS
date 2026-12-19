import type { Metadata } from "next"
import ServicesClient from "@/components/site/pages/services-client"

export const metadata: Metadata = {
  title: "Services | CTL",
  description:
    "Agent IA pour vos clients, gestion des avis Google, saisie automatique de vos documents dans l'ERP (Neo Docs) et ateliers CTL Lab.",
  alternates: { canonical: "https://www.ctlsolution.org/services" },
}

export default function ServicesPage() {
  return <ServicesClient />
}
