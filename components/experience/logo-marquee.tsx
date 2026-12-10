"use client"

import { approvals } from "@/lib/site-content"
import { experienceContent } from "@/lib/experience-content"
import { useSiteContent } from "@/lib/use-site-content"

const clients: { name: string; logo?: string }[] = [
  { name: "Electroplanet", logo: "/images/logos/electroplanet.png" },
  { name: "Salidor", logo: "/images/logos/salidor.png" },
  { name: "École Nationale d'Agriculture de Meknès", logo: "/images/logos/ena-meknes.jpg" },
  { name: "Al Akhawayn University", logo: "/images/logos/al-akhawayn.png" },
  { name: "Startup Olympus", logo: "/images/logos/startup-olympus.jpeg" },
  ...(approvals.saudorLogo ? [{ name: "SAUDOR", logo: "/images/logos/saudor.jpeg" }] : []),
]

export function LogoMarquee() {
  const { language } = useSiteContent()
  const loop = [...clients, ...clients, ...clients, ...clients]

  return (
    <section className="border-y border-black/5 bg-ctl-yellow py-10 overflow-hidden" aria-label={experienceContent[language].marqueeTitle}>
      <p className="text-center text-xs font-bold tracking-[0.25em] uppercase text-ctl-black/70">
        {experienceContent[language].marqueeTitle}
      </p>
      <div className="relative mt-6" dir="ltr">
        <div className="flex w-max animate-ctl-marquee gap-5">
          {loop.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex h-20 w-56 flex-shrink-0 items-center justify-center rounded-2xl bg-white px-6 shadow-subtle"
              aria-hidden={i >= clients.length}
            >
              {client.logo ? (
                <img src={client.logo} alt={i < clients.length ? client.name : ""} className="max-h-12 max-w-full object-contain" />
              ) : (
                <span className="font-display text-2xl font-bold tracking-tight text-ctl-black">{client.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
