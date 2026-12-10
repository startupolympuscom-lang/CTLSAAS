import type { Metadata } from "next"
import ReferencesClient from "@/components/site/pages/references-client"

export const metadata: Metadata = {
  title: "Références | CTL",
  description: "Agents IA de service client en production chez Electroplanet et Salidor.",
  alternates: { canonical: "https://www.ctlsolution.org/references" },
}

export default function ReferencesPage() {
  return <ReferencesClient />
}
