import { Star, MessagesSquare, FileText, Users } from "lucide-react"
import type { ServiceSlug } from "@/lib/site-content"

const icons = {
  "avis-google": Star,
  "agent-service-client": MessagesSquare,
  "indexation-documents": FileText,
  ateliers: Users,
} as const

export function ServiceIcon({ slug, className }: { slug: ServiceSlug; className?: string }) {
  const Icon = icons[slug]
  return <Icon className={className} aria-hidden="true" />
}
