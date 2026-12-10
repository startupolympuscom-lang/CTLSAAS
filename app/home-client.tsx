"use client"

import { ExperienceHero } from "@/components/experience/hero"
import { LogoMarquee } from "@/components/experience/logo-marquee"
import { DemoLab } from "@/components/experience/demo-lab"
import { ServicesSpotlight } from "@/components/experience/services-spotlight"
import { ReferencesDark } from "@/components/experience/references-dark"
import { ProcessLine } from "@/components/experience/process-line"
import { WorkshopTicket } from "@/components/experience/workshop-ticket"
import { FounderSection } from "@/components/founder-section"
import { FinalCta } from "@/components/experience/final-cta"

export default function HomePageClient() {
  return (
    <div id="top" className="min-h-screen">
      <ExperienceHero />
      <LogoMarquee />
      <DemoLab />
      <ServicesSpotlight />
      <ReferencesDark />
      <ProcessLine />
      <FounderSection />
      <WorkshopTicket />
      <FinalCta />
    </div>
  )
}
