import type { Language } from "@/lib/translations"

export interface PlaygroundCopy {
  badge: string
  agent: {
    title: string
    intro: string
    store: string
    online: string
    restart: string
    typing: string
    suggestionsLabel: string
    suggestions: string[]
    behindTitle: string
    behindEmpty: string
    language: string
    intent: string
    actions: string
    noAction: string
    handoff: string
    langNames: Record<"fr" | "en" | "ar" | "darija", string>
    intents: Record<string, string>
  }
  reviews: {
    title: string
    intro: string
    store: string
    writeTitle: string
    nameLabel: string
    namePlaceholder: string
    starsLabel: string
    textLabel: string
    textPlaceholder: string
    examplesLabel: string
    examples: { name: string; stars: number; text: string }[]
    toneLabel: string
    tones: { warm: string; formal: string }
    submit: string
    generating: string
    replyBy: string
    posted: string
    draft: string
    approve: string
    alert: string
    detected: string
    topicsLabel: string
    topics: Record<string, string>
    noTopic: string
    stats: { rating: string; reviews: string; answered: string }
    seed: { name: string; stars: number; text: string; reply: string }[]
  }
  docs: { title: string; intro: string }
  cta: { title: string; text: string; button: string }
}

const fr: PlaygroundCopy = {
  badge: "Démo : boutique fictive. Aucune donnée n'est conservée",
  agent: {
    title: "Parlez à l'agent service client",
    intro:
      "Choisissez les questions d'un client, en français, en darija, en arabe ou en anglais. Dans le panneau « En coulisses », vous voyez ce que fait l'agent : il comprend la demande, consulte les systèmes et passe la main à un humain quand il le faut.",
    store: "Maison Atlas · boutique en ligne",
    online: "Répond 24 h/24",
    restart: "Nouvelle conversation",
    typing: "Neo écrit…",
    suggestionsLabel: "Choisissez une question de client",
    suggestions: [
      "Salam, fin wslat lcommande 48213 ?",
      "Vous livrez à Agadir ?",
      "Je cherche un matelas, budget 3000 DH",
      "هل يمكنني الدفع بالتقسيط؟",
      "Je veux retourner la commande 77120",
      "Where is my order 52107?",
      "Mon frigo ne refroidit plus, il est sous garantie ?",
      "C'est inadmissible, je veux parler à quelqu'un",
    ],
    behindTitle: "En coulisses",
    behindEmpty: "Envoyez un message pour voir l'agent travailler.",
    language: "Langue détectée",
    intent: "Intention",
    actions: "Actions dans vos systèmes",
    noAction: "Réponse directe, aucune action",
    handoff: "Transféré à un conseiller",
    langNames: { fr: "Français", en: "Anglais", ar: "Arabe", darija: "Darija" },
    intents: {
      greeting: "Salutation",
      thanks: "Remerciement",
      order: "Suivi de commande",
      delivery: "Livraison",
      payment: "Paiement",
      returns: "Retour produit",
      product: "Conseil produit",
      price: "Prix",
      hours: "Horaires et adresse",
      sav: "SAV",
      human: "Réclamation",
      fallback: "Non comprise",
    },
  },
  reviews: {
    title: "Laissez un avis, Neo y répond",
    intro:
      "Mettez-vous à la place d'un client : écrivez un avis, choisissez la note et le ton. Neo rédige la réponse dans la langue du client. Les avis négatifs attendent votre validation et déclenchent une alerte.",
    store: "Maison Atlas · Meknès",
    writeTitle: "Votre avis",
    nameLabel: "Prénom",
    namePlaceholder: "Ex. : Salma",
    starsLabel: "Note",
    textLabel: "Avis",
    textPlaceholder: "Racontez votre visite…",
    examplesLabel: "Ou prenez un exemple",
    examples: [
      { name: "Youssef", stars: 2, text: "40 minutes d'attente à la caisse et personne pour m'aider." },
      { name: "Salma", stars: 5, text: "Personnel très accueillant et livraison rapide. Je recommande !" },
      { name: "Karim", stars: 3, text: "Bons produits mais un peu cher, et le parking est trop petit." },
      { name: "Hind", stars: 1, text: "Lfrigo wslni khasr w livreur ma bghach ydkhlo." },
    ],
    toneLabel: "Ton de la réponse",
    tones: { warm: "Chaleureux", formal: "Formel" },
    submit: "Publier l'avis",
    generating: "Neo rédige la réponse…",
    replyBy: "Réponse du propriétaire",
    posted: "Publiée automatiquement",
    draft: "Brouillon : en attente de votre validation",
    approve: "Valider et publier",
    alert: "Alerte envoyée au responsable",
    detected: "Langue",
    topicsLabel: "Sujets repérés",
    topics: {
      wait: "Attente",
      delivery: "Livraison",
      staff: "Accueil",
      price: "Prix",
      quality: "Produit",
      parking: "Parking",
      aftersales: "SAV",
    },
    noTopic: "Avis général",
    stats: { rating: "Note moyenne", reviews: "avis", answered: "avis avec réponse" },
    seed: [
      {
        name: "Nadia",
        stars: 5,
        text: "Très bon conseil pour choisir mon matelas.",
        reply: "Merci beaucoup Nadia ! L'équipe sera ravie de lire votre message. À très bientôt !",
      },
      {
        name: "Omar",
        stars: 4,
        text: "Livraison rapide, rien à dire.",
        reply: "Merci Omar ! Nous transmettons vos compliments à notre équipe de livraison. À très bientôt !",
      },
    ],
  },
  docs: {
    title: "Envoyez une facture dans l'ERP",
    intro:
      "Une facture fournisseur arrive par e-mail ou par votre application web. Neo la lit, extrait le fournisseur, les références et les montants. Le responsable vérifie, corrige si besoin et valide : la facture part alors dans votre ERP. Lancez l'extraction pour le voir faire.",
  },
  cta: {
    title: "Vous voulez la même chose sur vos données ?",
    text: "Ces démos tournent sur une boutique fictive. En atelier, nous partons de vos vrais processus.",
    button: "Réserver un atelier",
  },
}

const en: PlaygroundCopy = {
  badge: "Demo: fictional store. No data is stored",
  agent: {
    title: "Talk to the customer service agent",
    intro:
      "Pick a customer's questions, in French, Darija, Arabic or English. The “Behind the scenes” panel shows what the agent does: it understands the request, checks your systems and hands over to a human when needed.",
    store: "Maison Atlas · online store",
    online: "Answers 24/7",
    restart: "New conversation",
    typing: "Neo is typing…",
    suggestionsLabel: "Pick a customer question",
    suggestions: [
      "Where is my order 52107?",
      "Do you deliver to Agadir?",
      "I need a fridge, budget 5000 DH",
      "Salam, fin wslat lcommande 48213 ?",
      "هل يمكنني الدفع بالتقسيط؟",
      "I want to return order 77120",
      "My fridge stopped cooling, is it under warranty?",
      "This is unacceptable, I want to talk to someone",
    ],
    behindTitle: "Behind the scenes",
    behindEmpty: "Send a message to watch the agent work.",
    language: "Language detected",
    intent: "Intent",
    actions: "Actions in your systems",
    noAction: "Direct answer, no action",
    handoff: "Handed over to an advisor",
    langNames: { fr: "French", en: "English", ar: "Arabic", darija: "Darija" },
    intents: {
      greeting: "Greeting",
      thanks: "Thanks",
      order: "Order tracking",
      delivery: "Delivery",
      payment: "Payment",
      returns: "Product return",
      product: "Product advice",
      price: "Price",
      hours: "Hours and address",
      sav: "After-sales service",
      human: "Complaint",
      fallback: "Not understood",
    },
  },
  reviews: {
    title: "Leave a review, Neo replies",
    intro:
      "Put yourself in a customer's shoes: write a review, pick the rating and tone. Neo writes the reply in the customer's language. Negative reviews wait for your approval and trigger an alert.",
    store: "Maison Atlas · Meknes",
    writeTitle: "Your review",
    nameLabel: "First name",
    namePlaceholder: "e.g. Salma",
    starsLabel: "Rating",
    textLabel: "Review",
    textPlaceholder: "Tell us about your visit…",
    examplesLabel: "Or use an example",
    examples: [
      { name: "Youssef", stars: 2, text: "Waited 40 minutes at the checkout and nobody helped me." },
      { name: "Salma", stars: 5, text: "Very friendly staff and fast delivery. Recommended!" },
      { name: "Karim", stars: 3, text: "Good products but a bit expensive, and the parking is too small." },
      { name: "Hind", stars: 1, text: "Lfrigo wslni khasr w livreur ma bghach ydkhlo." },
    ],
    toneLabel: "Reply tone",
    tones: { warm: "Warm", formal: "Formal" },
    submit: "Post review",
    generating: "Neo is writing the reply…",
    replyBy: "Response from the owner",
    posted: "Posted automatically",
    draft: "Draft: waiting for your approval",
    approve: "Approve and post",
    alert: "Alert sent to the manager",
    detected: "Language",
    topicsLabel: "Topics found",
    topics: {
      wait: "Waiting",
      delivery: "Delivery",
      staff: "Welcome",
      price: "Price",
      quality: "Product",
      parking: "Parking",
      aftersales: "After-sales",
    },
    noTopic: "General review",
    stats: { rating: "Average rating", reviews: "reviews", answered: "reviews answered" },
    seed: [
      {
        name: "Nadia",
        stars: 5,
        text: "Great advice choosing my mattress.",
        reply: "Thank you so much Nadia! The team will be delighted to read this. See you soon!",
      },
      {
        name: "Omar",
        stars: 4,
        text: "Fast delivery, nothing to add.",
        reply: "Thank you Omar! We'll pass your compliments on to our delivery team. See you soon!",
      },
    ],
  },
  docs: {
    title: "Send an invoice to the ERP",
    intro:
      "A supplier invoice arrives by email or through your web app. Neo reads it, extracts the supplier, references and amounts. The manager checks, corrects if needed and approves: only then does the invoice go to your ERP. Run the extraction to watch it work.",
  },
  cta: {
    title: "Want the same on your data?",
    text: "These demos run on a fictional store. In a workshop, we start from your real processes.",
    button: "Book a workshop",
  },
}

export function playgroundCopy(language: Language): PlaygroundCopy {
  return language === "en" ? en : fr
}
