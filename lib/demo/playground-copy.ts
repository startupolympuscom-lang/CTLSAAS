import type { Language } from "@/lib/translations"

export interface PlaygroundCopy {
  badge: string
  agent: {
    title: string
    intro: string
    store: string
    online: string
    placeholder: string
    send: string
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
  docs: {
    title: string
    intro: string
    pickLabel: string
    docNames: Record<string, string>
    erpLabel: string
    run: string
    steps: string[]
    fieldsTitle: string
    editHint: string
    fields: { supplier: string; ice: string; number: string; date: string; po: string; ref: string; ht: string; rate: string; tva: string; ttc: string }
    invoice: string
    credit: string
    checksTitle: string
    checks: Record<string, { ok: string; ko: string }>
    entryTitle: string
    account: string
    label: string
    debit: string
    credit_: string
    sentTo: string
    reviewTo: string
  }
  cta: { title: string; text: string; button: string }
}

const fr: PlaygroundCopy = {
  badge: "Démo : boutique fictive, aucune donnée réelle",
  agent: {
    title: "Parlez à l'agent service client",
    intro:
      "Écrivez comme un vrai client, en français, en darija, en arabe ou en anglais. Dans le panneau « En coulisses », vous voyez ce que fait l'agent : il comprend la demande, consulte les systèmes et passe la main à un humain quand il le faut.",
    store: "Maison Atlas · boutique en ligne",
    online: "Répond 24 h/24",
    placeholder: "Écrivez votre message…",
    send: "Envoyer",
    restart: "Nouvelle conversation",
    typing: "Neo écrit…",
    suggestionsLabel: "Idées de questions",
    suggestions: [
      "Fin wslat lcommande dyali ?",
      "Vous livrez à Agadir ?",
      "Je cherche un matelas, budget 3000 DH",
      "بغيت نخلص بالتقسيط",
      "Je veux retourner un produit",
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
      "Choisissez un document reçu par e-mail. Neo le lit, contrôle les montants, l'ICE, le bon de commande et les doublons, puis prépare l'écriture comptable. Modifiez un montant pour voir les contrôles réagir.",
    pickLabel: "Document reçu",
    docNames: { ok: "Facture conforme", gap: "Facture avec écart", credit: "Avoir fournisseur" },
    erpLabel: "ERP de destination",
    run: "Relancer la lecture",
    steps: ["Reçu", "Lu", "Contrôlé", "Écriture"],
    fieldsTitle: "Données extraites",
    editHint: "Modifiable, comme le ferait votre comptable",
    fields: {
      supplier: "Fournisseur",
      ice: "ICE",
      number: "N° de pièce",
      date: "Date",
      po: "Bon de commande",
      ref: "Facture d'origine",
      ht: "Montant HT",
      rate: "Taux de TVA",
      tva: "TVA",
      ttc: "Total TTC",
    },
    invoice: "FACTURE",
    credit: "AVOIR",
    checksTitle: "Contrôles",
    checks: {
      ice: { ok: "ICE valide (15 chiffres)", ko: "ICE invalide" },
      vat: { ok: "TVA cohérente", ko: "TVA incohérente" },
      total: { ok: "Total TTC cohérent", ko: "Total TTC incohérent" },
      po: { ok: "Conforme au bon de commande", ko: "Écart avec le bon de commande" },
      duplicate: { ok: "Pas de doublon", ko: "Déjà comptabilisée" },
      origin: { ok: "Facture d'origine retrouvée", ko: "Facture d'origine introuvable" },
    },
    entryTitle: "Écriture comptable (plan comptable marocain)",
    account: "Compte",
    label: "Libellé",
    debit: "Débit",
    credit_: "Crédit",
    sentTo: "Tout est conforme : écriture envoyée dans",
    reviewTo: "Anomalie : la comptabilité valide avant l'envoi dans",
  },
  cta: {
    title: "Vous voulez la même chose sur vos données ?",
    text: "Ces démos tournent sur une boutique fictive. En atelier, nous partons de vos vrais processus.",
    button: "Réserver un atelier offert",
  },
}

const en: PlaygroundCopy = {
  badge: "Demo: fictional store, no real data",
  agent: {
    title: "Talk to the customer service agent",
    intro:
      "Write like a real customer, in French, Darija, Arabic or English. The “Behind the scenes” panel shows what the agent does: it understands the request, checks your systems and hands over to a human when needed.",
    store: "Maison Atlas · online store",
    online: "Answers 24/7",
    placeholder: "Type your message…",
    send: "Send",
    restart: "New conversation",
    typing: "Neo is typing…",
    suggestionsLabel: "Question ideas",
    suggestions: [
      "Where is my order?",
      "Do you deliver to Agadir?",
      "I need a fridge, budget 5000 DH",
      "Fin wslat lcommande dyali ?",
      "I want to return a product",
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
      "Pick a document received by email. Neo reads it, checks the amounts, the ICE, the purchase order and duplicates, then prepares the accounting entry. Change an amount to see the checks react.",
    pickLabel: "Document received",
    docNames: { ok: "Clean invoice", gap: "Invoice with a gap", credit: "Supplier credit note" },
    erpLabel: "Target ERP",
    run: "Read again",
    steps: ["Received", "Read", "Checked", "Entry"],
    fieldsTitle: "Extracted data",
    editHint: "Editable, as your accountant would",
    fields: {
      supplier: "Supplier",
      ice: "ICE",
      number: "Document no.",
      date: "Date",
      po: "Purchase order",
      ref: "Original invoice",
      ht: "Amount excl. VAT",
      rate: "VAT rate",
      tva: "VAT",
      ttc: "Total incl. VAT",
    },
    invoice: "INVOICE",
    credit: "CREDIT NOTE",
    checksTitle: "Checks",
    checks: {
      ice: { ok: "Valid ICE (15 digits)", ko: "Invalid ICE" },
      vat: { ok: "VAT consistent", ko: "VAT inconsistent" },
      total: { ok: "Total consistent", ko: "Total inconsistent" },
      po: { ok: "Matches the purchase order", ko: "Gap with the purchase order" },
      duplicate: { ok: "No duplicate", ko: "Already booked" },
      origin: { ok: "Original invoice found", ko: "Original invoice not found" },
    },
    entryTitle: "Accounting entry (Moroccan chart of accounts)",
    account: "Account",
    label: "Label",
    debit: "Debit",
    credit_: "Credit",
    sentTo: "All checks passed: entry sent to",
    reviewTo: "Issue found: accounting approves before sending to",
  },
  cta: {
    title: "Want the same on your data?",
    text: "These demos run on a fictional store. In a workshop, we start from your real processes.",
    button: "Book a free workshop",
  },
}

export function playgroundCopy(language: Language): PlaygroundCopy {
  return language === "en" ? en : fr
}
