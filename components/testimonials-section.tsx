"use client"

import { approvals } from "@/lib/site-content"
import { useSiteContent } from "@/lib/use-site-content"

interface ClientLogo {
  name: string
  logo?: string
  className?: string
}

const clients: ClientLogo[] = [
  { name: "Electroplanet", logo: "/images/logos/electroplanet.png" },
  { name: "Salidor", logo: "/images/logos/salidor.png" },
  { name: "École Nationale d'Agriculture de Meknès", logo: "/images/logos/ena-meknes.jpg" },
  { name: "Al Akhawayn University", logo: "/images/logos/al-akhawayn.png" },
  { name: "Startup Olympus", logo: "/images/logos/startup-olympus.jpeg" },
  ...(approvals.saudorLogo ? [{ name: "SAUDOR", logo: "/images/logos/saudor.jpeg", className: "scale-125" }] : []),
]

/** Client logo strip ("Ils nous font confiance"). */
export function TestimonialsSection() {
  const { c } = useSiteContent()

  return (
    <section className="py-16 bg-moroccan-sand/10 border-y border-moroccan-charcoal/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold tracking-widest text-moroccan-charcoal/60 uppercase">{c.logos.title}</p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
          {clients.map((client) => (
            <div
              key={client.name}
              className="flex h-24 items-center justify-center rounded-2xl bg-white px-6 shadow-subtle border border-gray-100"
            >
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  className={`max-h-16 max-w-full object-contain ${client.className ?? ""}`}
                />
              ) : (
                <span className="font-display text-2xl font-bold tracking-tight text-moroccan-charcoal">{client.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
