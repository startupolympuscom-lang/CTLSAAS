import type { Metadata } from "next"
import PlaygroundClient from "@/components/site/pages/playground-client"

export const metadata: Metadata = {
  title: "Essayez nos agents IA | CTL",
  description:
    "Testez vous-même l'agent service client, la réponse aux avis Google et Neo Docs, l'envoi des factures dans l'ERP. Démos sur une boutique fictive.",
  alternates: { canonical: "https://www.ctlsolution.org/essayer" },
}

export default function PlaygroundPage() {
  return <PlaygroundClient />
}
