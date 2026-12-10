"use client"

import { useLanguage } from "./language-context"
import { siteContent } from "./site-content"

export function useSiteContent() {
  const { language } = useLanguage()
  return { c: siteContent[language] ?? siteContent.fr, language }
}
