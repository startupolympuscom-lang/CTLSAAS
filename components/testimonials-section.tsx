"use client"

import { clientLogos, logoSize } from "@/lib/client-logos"
import { useSiteContent } from "@/lib/use-site-content"

/** Client logo strip ("Ils nous font confiance"). */
export function TestimonialsSection() {
  const { c } = useSiteContent()

  return (
    <section className="py-16 bg-moroccan-sand/10 border-y border-moroccan-charcoal/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold tracking-widest text-moroccan-charcoal/60 uppercase">{c.logos.title}</p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
          {clientLogos.map((client) => {
            const size = logoSize(client, 84)
            return (
              <div
                key={client.name}
                className="flex h-28 items-center justify-center rounded-2xl bg-white px-6 shadow-subtle border border-gray-100"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  width={size.width}
                  height={size.height}
                  style={{ width: size.width, height: size.height }}
                  className={`max-w-full object-contain ${client.rounded ? "rounded-lg" : ""}`}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
