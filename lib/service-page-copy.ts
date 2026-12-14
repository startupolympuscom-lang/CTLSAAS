import type { Language } from "@/lib/translations"

/**
 * Extra copy for the service detail pages: a tag, the points in detail, and what changes for the teams.
 * Only facts already stated elsewhere on the site: no invented figures.
 */

export interface ServicePageCopy {
  /** Short category tag shown above the title. */
  tag: string
  capabilities: { title: string; text: string }[]
  impactIntro: string
  benefits: string[]
}

interface PageLabels {
  write: string
  problemLabel: string
  tryEyebrow: string
  practiceEyebrow: string
  practiceTitle: string
  teamsEyebrow: string
  teamsTitle: string
  moreTitle: string
}

type ServicePages = Record<string, ServicePageCopy>

const fr: ServicePages = {
  "agent-service-client": {
    tag: "AGENT IA",
    capabilities: [
      { title: "Disponible 24h/24", text: "Vos clients obtiennent une réponse à toute heure, même le week-end et les jours fériés." },
      { title: "Quatre langues", text: "Il comprend et répond en darija, en français, en arabe et en anglais." },
      { title: "Sur vos canaux", text: "Votre site et vos réseaux Meta (WhatsApp, Instagram, Messenger) : il répond là où vos clients écrivent." },
      { title: "Connecté à vos données", text: "Stock, prix, crédit, moyens de paiement et suivi de commande, à partir de vos propres informations." },
      { title: "Relais vers un humain", text: "Quand une demande le dépasse, il passe la main à un conseiller avec tout le contexte." },
      { title: "Rapport mensuel", text: "Chaque mois, un rapport de performance montre ce que l'agent a traité." },
    ],
    impactIntro:
      "Les questions répétitives sont prises en charge par l'agent. Vos équipes se concentrent sur les demandes qui ont besoin d'elles.",
    benefits: [
      "Moins de temps passé sur les mêmes questions",
      "Des clients servis sans attente, à toute heure",
      "Une réponse dans la langue du client",
      "Un relais vers vos équipes pour les cas complexes",
      "Une vision claire des demandes quotidiennes de vos clients",
    ],
  },
  "avis-google": {
    tag: "AVIS GOOGLE",
    capabilities: [
      { title: "Chaque avis traité", text: "Positif ou négatif, chaque avis de chaque magasin reçoit une réponse." },
      { title: "Le ton de votre marque", text: "Ton et règles de réponse définis et validés avec vous avant la mise en ligne." },
      { title: "Réponses sur mesure", text: "L'agent repère ce dont parle le client (attente, livraison, accueil, prix…) et y répond précisément." },
      { title: "Validation des avis négatifs", text: "Un avis à 1 ou 2 étoiles ? La réponse attend l'accord de votre équipe avant publication." },
      { title: "Alerte en temps réel", text: "Notification push à vos équipes dès qu'un avis négatif est publié." },
      { title: "Suivi par magasin", text: "La note de chaque magasin, suivie en temps réel dans un tableau de bord web conçu pour vous." },
    ],
    impactIntro:
      "Plus aucun avis ne reste sans réponse. Vos clients voient une marque qui les écoute, magasin par magasin.",
    benefits: [
      "Plus aucun avis sans réponse",
      "Une image de marque cohérente dans tous les magasins",
      "Des avis négatifs traités rapidement",
      "Des équipes libérées d'une tâche répétitive",
      "Une vision claire de la note de chaque magasin",
    ],
  },
  "indexation-documents": {
    tag: "NEO DOCS",
    capabilities: [
      { title: "Tous vos canaux", text: "Documents reçus par e-mail ou déposés dans l'application web : photo, PDF ou scan." },
      { title: "Lecture automatique", text: "Les champs nécessaires, comme le fournisseur, les références, les dates et les montants, sont extraits de chaque document." },
      { title: "Vérification par un responsable", text: "Les valeurs sont présentées pour contrôle : votre responsable corrige si besoin, puis valide ou rejette." },
      { title: "Envoi dans votre ERP", text: "Une fois validées, les données partent dans votre ERP via API : SAP, Sage, Odoo ou autre." },
      { title: "Tout type de document", text: "Factures, bons de commande, bons de livraison, avis d'opération, contrats… adaptés à vos besoins." },
      { title: "Moins d'erreurs", text: "Les données sont contrôlées avant l'envoi : fini les fautes de saisie dans l'ERP." },
    ],
    impactIntro:
      "La saisie manuelle disparaît. Vos équipes ne font plus que vérifier et valider, et vos données arrivent propres dans l'ERP.",
    benefits: [
      "Moins de saisie manuelle",
      "Moins d'erreurs dans l'ERP",
      "Un contrôle humain conservé avant chaque envoi",
      "Des documents traités dès leur réception",
      "Une solution adaptée à chaque type de document",
    ],
  },
  ateliers: {
    tag: "ATELIER",
    capabilities: [
      { title: "Comprendre", text: "Ce qu'est un agent IA, et ce qui le distingue d'un chatbot, d'un assistant IA ou d'un workflow classique." },
      { title: "Repérer", text: "Avec les cartes d'idéation, vos équipes listent les tâches où elles perdent le plus de temps." },
      { title: "Noter et prioriser", text: "Niveau d'autonomie, note sur 4 critères, puis choix du premier cas à prototyper." },
      { title: "Sur site ou en ligne", text: "2 heures avec vos équipes, dans vos locaux ou à distance." },
      { title: "Construire ensemble", text: "Après l'atelier, nous construisons les solutions avec vos équipes." },
      { title: "Sur vos outils", text: "n8n, Power Automate ou SAP Joule : l'outil de votre choix." },
    ],
    impactIntro:
      "Vos équipes repartent avec la liste des tâches qui leur coûtent le plus de temps, notées et priorisées, et un premier cas prêt à prototyper.",
    benefits: [
      "Des cas d'usage choisis par vos propres équipes",
      "Un premier cas prioritaire prêt à prototyper",
      "Des équipes qui comprennent les agents IA et s'en servent pour gagner en performance",
      "Des agents et des workflows qu'elles savent faire évoluer",
      "Une feuille de route claire",
    ],
  },
}

const en: ServicePages = {
  "agent-service-client": {
    tag: "AI AGENT",
    capabilities: [
      { title: "Available 24/7", text: "Your customers get an answer at any time, weekends and holidays included." },
      { title: "Four languages", text: "It understands and answers in Darija, French, Arabic and English." },
      { title: "On your channels", text: "Your website and Meta channels (WhatsApp, Instagram, Messenger): it answers where your customers write." },
      { title: "Connected to your data", text: "Stock, prices, credit, payment methods and order tracking, from your own information." },
      { title: "Hand-off to a human", text: "When a request is beyond it, it hands over to an advisor with the full context." },
      { title: "Monthly report", text: "Every month, a performance report shows what the agent handled." },
    ],
    impactIntro:
      "Repetitive questions are handled by the agent. Your teams focus on the requests that need them.",
    benefits: [
      "Less time spent on the same questions",
      "Customers served without waiting, at any hour",
      "Answers in the customer's language",
      "Handoff to your teams for complex cases",
      "A clear view of your customers' daily requests",
    ],
  },
  "avis-google": {
    tag: "GOOGLE REVIEWS",
    capabilities: [
      { title: "Every review handled", text: "Positive or negative, every review of every store gets a reply." },
      { title: "Your brand's tone", text: "Tone and reply rules defined and approved with you before going live." },
      { title: "Tailored replies", text: "The agent spots what the customer talks about (waiting, delivery, staff, prices…) and answers precisely." },
      { title: "Approval for negative reviews", text: "A 1 or 2-star review? The reply waits for your team's approval before it is published." },
      { title: "Real-time alert", text: "Push notification to your teams as soon as a negative review is posted." },
      { title: "Tracking per store", text: "Each store's rating, tracked live in a web dashboard built for you." },
    ],
    impactIntro:
      "No review goes unanswered anymore. Your customers see a brand that listens, store by store.",
    benefits: [
      "No more unanswered reviews",
      "A consistent brand image across all stores",
      "Negative reviews handled quickly",
      "Teams freed from a repetitive task",
      "A clear view of each store's rating",
    ],
  },
  "indexation-documents": {
    tag: "NEO DOCS",
    capabilities: [
      { title: "All your channels", text: "Documents received by email or dropped in the web app: photo, PDF or scan." },
      { title: "Automatic reading", text: "The fields you need, such as supplier, references, dates and amounts, are extracted from every document." },
      { title: "Manager review", text: "Values are shown for checking: your manager corrects them if needed, then approves or rejects." },
      { title: "Sent to your ERP", text: "Once approved, the data goes to your ERP via API: SAP, Sage, Odoo or another." },
      { title: "Any document type", text: "Invoices, purchase orders, delivery notes, bank advices, contracts… adapted to your needs." },
      { title: "Fewer errors", text: "Data is checked before it is sent: no more typing mistakes in the ERP." },
    ],
    impactIntro:
      "Manual data entry disappears. Your teams only check and approve, and your data reaches the ERP clean.",
    benefits: [
      "Less manual data entry",
      "Fewer errors in the ERP",
      "Human control kept before every submission",
      "Documents processed as soon as they arrive",
      "A solution adapted to each document type",
    ],
  },
  ateliers: {
    tag: "WORKSHOP",
    capabilities: [
      { title: "Understand", text: "What an AI agent is, and how it differs from a chatbot, an AI assistant or a rule-based workflow." },
      { title: "Spot", text: "With the ideation cards, your teams list the tasks where they lose the most time." },
      { title: "Score and prioritize", text: "Autonomy level, a score on 4 criteria, then the first case to prototype." },
      { title: "On site or online", text: "2 hours with your teams, at your premises or remotely." },
      { title: "Build together", text: "After the workshop, we build the solutions with your teams." },
      { title: "On your tools", text: "n8n, Power Automate or SAP Joule: the tool of your choice." },
    ],
    impactIntro:
      "Your teams leave with the list of tasks that cost them the most time, scored and prioritized, and a first case ready to prototype.",
    benefits: [
      "Use cases chosen by your own teams",
      "A first priority case ready to prototype",
      "Teams who know how AI agents work and use them to boost their performance",
      "Agents and workflows they can keep improving",
      "A clear roadmap",
    ],
  },
}

const labels: Record<"fr" | "en", PageLabels> = {
  fr: {
    write: "Nous écrire",
    problemLabel: "Le problème",
    tryEyebrow: "ESSAYEZ",
    practiceEyebrow: "EN PRATIQUE",
    practiceTitle: "Comment ça marche, point par point",
    teamsEyebrow: "POUR VOS ÉQUIPES",
    teamsTitle: "Ce qui change au quotidien",
    moreTitle: "Les autres services CTL",
  },
  en: {
    write: "Write to us",
    problemLabel: "The problem",
    tryEyebrow: "TRY IT",
    practiceEyebrow: "IN PRACTICE",
    practiceTitle: "How it works, point by point",
    teamsEyebrow: "FOR YOUR TEAMS",
    teamsTitle: "What changes day to day",
    moreTitle: "Other CTL services",
  },
}

/** Arabic is not offered in the language menu yet: it falls back to French. */
export function servicePageCopy(language: Language) {
  const lang = language === "en" ? "en" : "fr"
  return { pages: lang === "en" ? en : fr, labels: labels[lang] }
}
