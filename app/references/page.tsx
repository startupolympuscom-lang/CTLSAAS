import type { Metadata } from "next"
import ReferencesClient from "@/components/site/pages/references-client"

export const metadata: Metadata = {
  title: "Références | CTL",
  description: "Les clients de CTL et les structures qui l'ont incubée : Université Al Akhawayn et Startup Olympus.",
  alternates: { canonical: "https://www.ctlsolution.org/references" },
}

export default function ReferencesPage() {
  return <ReferencesClient />
}
