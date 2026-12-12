import type { Metadata } from "next"
import ServicesClient from "@/components/site/pages/services-client"

export const metadata: Metadata = {
  title: "Services | CTL",
  description:
    "Gestion automatisée des avis Google, agent service client IA, indexation automatique des documents financiers et ateliers agents IA & workflows.",
  alternates: { canonical: "https://www.ctlsolution.org/services" },
}

export default function ServicesPage() {
  return <ServicesClient />
}
