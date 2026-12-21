"use client"

import { clientLogos as clients, logoSizeRem } from "@/lib/client-logos"
import { LogoTile } from "@/components/site/logo-tile"
import { experienceContent } from "@/lib/experience-content"
import { useSiteContent } from "@/lib/use-site-content"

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
            <LogoTile
              key={`${client.name}-${i}`}
              url={client.url}
              label={client.name}
              duplicate={i >= clients.length}
              className="flex h-24 w-60 flex-shrink-0 items-center justify-center rounded-2xl bg-white px-6 shadow-subtle"
            >
              <img
                src={client.logo}
                alt={i < clients.length ? client.name : ""}
                style={logoSizeRem(client, 76)}
                className={`max-w-full object-contain ${client.rounded ? "rounded-lg" : ""}`}
              />
            </LogoTile>
          ))}
        </div>
      </div>
    </section>
  )
}
