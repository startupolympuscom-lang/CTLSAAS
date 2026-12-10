"use client"

import { experienceContent } from "@/lib/experience-content"
import { useSiteContent } from "@/lib/use-site-content"
import { AutoIndexDemo } from "@/components/experience/autoindex-demo"

/** Neo Docs demo: an emailed invoice is read and sent to the ERP. */
export function InvoiceDemo() {
  const { language } = useSiteContent()
  const d = experienceContent[language].demo.autoindex
  return <AutoIndexDemo fields={d.fields} labels={d} />
}
