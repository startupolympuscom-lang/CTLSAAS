import type { Metadata } from "next"
import NewsClient from "@/components/site/pages/news-client"

export const metadata: Metadata = {
  title: "Actualités | CTL",
  description: "Les projets, les interventions et la vie de CTL.",
  alternates: { canonical: "https://www.ctlsolution.org/actualites" },
}

export default function NewsPage() {
  return <NewsClient />
}
