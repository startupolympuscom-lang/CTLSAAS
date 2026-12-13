import type { Language } from "@/lib/translations"

export interface AboutCopy {
  tag: string
  title: string
  lead: string
  text: string
  cta: string
  secondary: string
  cardLabel: string
  facts: { label: string; value: string }[]
  stepsEyebrow: string
  stepsTitle: string
  steps: { tag: string; title: string; text: string; href?: string }[]
  readMore: string
  principlesEyebrow: string
  principlesTitle: string
  principles: { title: string; text: string }[]
}

const fr: AboutCopy = {
  tag: "À PROPOS",
  title: "CTL, une startup IA née à Meknès",
  lead: "On accompagne ceux qui veulent mettre l'IA au service de leur performance.",
  text: "L'IA ne vous remplacera pas. Quelqu'un qui sait s'en servir, si.",
  cta: "Réserver un atelier",
  secondary: "Voir nos références",
  cardLabel: "CTL EN BREF",
  facts: [
    { label: "Fondée à", value: "Meknès" },
    { label: "Incubée par", value: "Université Al Akhawayn, Startup Olympus" },
    { label: "Fondateur", value: "Mohamed Hamza Benthami" },
  ],
  stepsEyebrow: "NOTRE PARCOURS",
  stepsTitle: "Les étapes qui ont construit CTL",
  steps: [
    {
      tag: "Incubation",
      title: "Université Al Akhawayn",
      text: "CTL fait ses premiers pas dans l'incubateur de l'université, qui croit au projet dès le départ.",
    },
    {
      tag: "Premier client",
      title: "Salidor",
      text: "La première entreprise à nous faire confiance. Une étape décisive pour CTL.",
      href: "/actualites/salidor-premier-client",
    },
    {
      tag: "Projet client",
      title: "Electroplanet",
      text: "Un grand projet, mené sur plus d'un an et demi, qui a fait changer CTL d'échelle.",
      href: "/actualites/electroplanet-agent-service-client",
    },
    {
      tag: "Intervention",
      title: "CCIS Rabat-Salé-Kénitra",
      text: "Invité à partager son parcours, le fondateur reçoit un certificat d'honneur.",
      href: "/actualites/ccis-rabat-sale-kenitra",
    },
    {
      tag: "Partenariat",
      title: "Startup Olympus",
      text: "Après l'incubation, un partenariat pour accélérer la transformation digitale des enseignes marocaines.",
      href: "/actualites/partenariat-startup-olympus",
    },
    {
      tag: "Projet client",
      title: "ENA Meknès, puis Neo Docs",
      text: "Un site web conçu avec des outils IA. Le projet qui a ouvert la voie à Neo Docs.",
      href: "/actualites/ena-meknes",
    },
  ],
  readMore: "Lire l'article",
  principlesEyebrow: "NOTRE FAÇON DE TRAVAILLER",
  principlesTitle: "Ce qui nous guide",
  principles: [
    { title: "Partir du terrain", text: "On écoute vos équipes avant de construire quoi que ce soit." },
    { title: "Prouver sur vos données", text: "Vous jugez le résultat sur votre environnement, avec vos données et votre gouvernance." },
    { title: "Faire monter vos équipes", text: "On construit avec elles, pour qu'elles maîtrisent l'IA au quotidien." },
  ],
}

const en: AboutCopy = {
  tag: "ABOUT",
  title: "CTL, an AI startup born in Meknes",
  lead: "We support those who want to put AI to work for their performance.",
  text: "AI won't replace you. Someone who knows how to use it will.",
  cta: "Book a workshop",
  secondary: "See our references",
  cardLabel: "CTL AT A GLANCE",
  facts: [
    { label: "Founded in", value: "Meknes" },
    { label: "Incubated by", value: "Al Akhawayn University, Startup Olympus" },
    { label: "Founder", value: "Mohamed Hamza Benthami" },
  ],
  stepsEyebrow: "OUR JOURNEY",
  stepsTitle: "The steps that built CTL",
  steps: [
    {
      tag: "Incubation",
      title: "Al Akhawayn University",
      text: "CTL takes its first steps in the university incubator, which believed in the project from the start.",
    },
    {
      tag: "First client",
      title: "Salidor",
      text: "The first company to trust us. A decisive step for CTL.",
      href: "/actualites/salidor-premier-client",
    },
    {
      tag: "Client project",
      title: "Electroplanet",
      text: "A big project, carried over more than a year and a half, that took CTL to another scale.",
      href: "/actualites/electroplanet-agent-service-client",
    },
    {
      tag: "Talk",
      title: "CCIS Rabat-Salé-Kénitra",
      text: "Invited to share his journey, the founder receives a certificate of honour.",
      href: "/actualites/ccis-rabat-sale-kenitra",
    },
    {
      tag: "Partnership",
      title: "Startup Olympus",
      text: "After incubation, a partnership to speed up the digital transformation of Moroccan retailers.",
      href: "/actualites/partenariat-startup-olympus",
    },
    {
      tag: "Client project",
      title: "ENA Meknes, then Neo Docs",
      text: "A website built with AI tools. The project that paved the way for Neo Docs.",
      href: "/actualites/ena-meknes",
    },
  ],
  readMore: "Read the article",
  principlesEyebrow: "HOW WE WORK",
  principlesTitle: "What guides us",
  principles: [
    { title: "Start from the field", text: "We listen to your teams before building anything." },
    { title: "Prove it on your data", text: "You judge the result in your environment, with your data and your governance." },
    { title: "Build up your teams", text: "We build with them, so they master AI day to day." },
  ],
}

export function aboutCopy(language: Language): AboutCopy {
  return language === "en" ? en : fr
}
