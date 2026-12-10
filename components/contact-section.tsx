"use client"

import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"
import Link from "next/link"
import { useSiteContent } from "@/lib/use-site-content"

/** Final call to action: book a workshop + contact details. */
export function ContactSection() {
  const { c } = useSiteContent()

  return (
    <section className="py-24 bg-moroccan-charcoal text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight text-balance">{c.finalCta.title}</h2>
        <div className="mt-6 h-0.5 w-10 bg-moroccan-yellow mx-auto" aria-hidden="true" />
        <div className="mt-10 flex justify-center">
          <Button
            asChild
            size="xl"
            className="group bg-moroccan-yellow text-moroccan-charcoal hover:bg-moroccan-yellow/90 px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-bold"
          >
            <Link href="/ateliers" className="flex items-center gap-3">
              <Send className="h-5 w-5" />
              <span>{c.finalCta.button}</span>
            </Link>
          </Button>
        </div>
        <p className="mt-10 text-white/70">{c.finalCta.contactLine}</p>
      </div>
    </section>
  )
}
