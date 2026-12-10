/**
 * Template-based simulation of the Google review reply service, for the website demo.
 * Topics are detected with keywords; the reply is assembled in the review's language.
 */
import { detectLanguage, type CustomerLang } from "./neo-agent"

export type Tone = "warm" | "formal"

export type Topic = "wait" | "delivery" | "staff" | "price" | "quality" | "parking" | "aftersales"

export interface ReviewAnalysis {
  lang: CustomerLang
  sentiment: "positive" | "mixed" | "negative"
  topics: Topic[]
  mentions: { topic: Topic; positive: boolean }[]
  reply: string
  needsApproval: boolean
}

const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")

const topicWords: Record<Topic, string[]> = {
  wait: ["attente", "attendu", "attendre", "queue", "caisse", "lent", "wait", "slow", "line", "tsenna", "tsanna", "ntsenna", "صف", "انتظار", "انتظرت"],
  delivery: ["livraison", "livre", "livreur", "retard", "colis", "delivery", "delivered", "late", "courier", "tawsil", "livreur", "توصيل", "تأخر", "الطرد"],
  staff: ["personnel", "accueil", "aider", "help", "personne pour", "impoli", "malpoli", "desagreable", "rude", "impolite", "vendeur", "vendeuse", "equipe", "conseill", "staff", "friendly", "rude", "team", "seller", "khdama", "lvendeur", "موظف", "استقبال", "البائع"],
  price: ["prix", "cher", "promo", "tarif", "price", "expensive", "cheap", "ghali", "rkhis", "ثمن", "غالي", "سعر", "رخيص"],
  quality: ["qualite", "produit", "casse", "defaut", "abime", "quality", "broken", "product", "damaged", "mzyan", "khasr", "جودة", "منتج", "مكسور"],
  parking: ["parking", "stationn", "garer", "park", "موقف", "باركينغ"],
  aftersales: ["sav", "garantie", "reparation", "repair", "warranty", "after-sales", "ضمان", "إصلاح", "اصلاح"],
}

export function detectTopics(text: string): Topic[] {
  return [...new Set(topicMentions(text).map((m) => m.topic))]
}

/** Words that make a clause negative or positive, whatever the topic. */
const negativeCues = [
  "cher", "chere", "trop", "petit", "lent", "lente", "attente", "attendu", "retard", "casse", "abime", "defectueux", "defaut",
  "impoli", "desagreable", "mal", "mauvais", "mauvaise", "nul", "pas", "jamais", "personne", "aucun", "probleme", "inadmissible",
  "expensive", "small", "slow", "waited", "late", "broken", "damaged", "rude", "bad", "nobody", "never", "not", "poor", "problem",
  "khasr", "ma bghach", "bghach", "ghali", "khayb", "mzyanch", "walo", "tsenna", "tsanna", "mouchkil",
  "غالي", "مكسور", "تأخر", "سيء", "سيئ", "لم", "بطيء", "مشكل", "انتظار", "انتظرت",
]
const positiveCues = [
  "bon", "bons", "bonne", "excellent", "rapide", "accueillant", "accueillante", "super", "top", "parfait", "agreable", "recommande",
  "gentil", "professionnel", "merci", "bravo", "satisfait", "qualite",
  "good", "great", "fast", "quick", "friendly", "nice", "perfect", "excellent", "recommend", "helpful", "happy", "cheap",
  "mzyan", "mzyana", "zwin", "zwina", "top", "dghya", "rkhis", "naddi",
  "ممتاز", "جيد", "رائع", "سريع", "شكرا", "رخيص",
]
/** Topic words that are complaints on their own ("attente", "retard", "cher"…). */
const negativeTopicWords = ["attente", "attendu", "attendre", "queue", "lent", "retard", "late", "cher", "expensive", "ghali", "casse", "abime", "defaut", "broken", "damaged", "khasr", "rude", "wait", "slow", "tsenna", "tsanna", "انتظار", "تأخر", "غالي", "مكسور"]

export interface TopicMention {
  topic: Topic
  /** true praised, false criticised, null no clear cue */
  positive: boolean | null
}

const isArabic = (w: string) => /[\u0600-\u06FF]/.test(w)

/** Match from the start of a word (so "lent" never matches "excellent"); substring for Arabic script. */
const startsWord = (clause: string, words: string[]) =>
  words.some((w) => {
    const x = norm(w).trim()
    return isArabic(x) ? clause.includes(x) : new RegExp(`(^|[^a-z0-9])${x}`).test(clause)
  })

/** Whole-word match for Latin script, substring match for Arabic script. */
const hasCue = (clause: string, words: string[]) =>
  words.some((w) => {
    const x = norm(w).trim()
    return isArabic(x) ? clause.includes(x) : new RegExp(`(^|[^a-z0-9])${x}([^a-z0-9]|$)`).test(clause)
  })

/**
 * Split the review into clauses ("bons produits | un peu cher | le parking est trop petit")
 * and decide, clause by clause, whether each topic is praised or criticised.
 */
export function topicMentions(text: string): TopicMention[] {
  const clauses = norm(text)
    .split(/[.,;!?\n]+|\s(?:mais|et|but|and|w|walakin|wlakin|however|par contre|لكن|و)\s/)
    .map((c) => c.trim())
    .filter(Boolean)
  const mentions: TopicMention[] = []
  for (const clause of clauses) {
    for (const topic of Object.keys(topicWords) as Topic[]) {
      if (mentions.some((m) => m.topic === topic)) continue
      if (!startsWord(clause, topicWords[topic])) continue
      const neg = startsWord(clause, negativeTopicWords) || hasCue(clause, negativeCues)
      const pos = hasCue(clause, positiveCues)
      mentions.push({ topic, positive: neg ? false : pos ? true : null })
    }
  }
  return mentions
}

type L = Record<CustomerLang, string>

const opener: Record<Tone, Record<"positive" | "mixed" | "negative", Record<CustomerLang, (name: string) => string>>> = {
  warm: {
    positive: {
      fr: (n) => `Merci beaucoup ${n} ! Votre message fait plaisir à toute l'équipe.`,
      en: (n) => `Thank you so much ${n}! Your message made the whole team's day.`,
      ar: (n) => `شكرا جزيلا ${n}! رسالتك أسعدت الفريق كله.`,
      darija: (n) => `Choukran bzaf ${n}! Lmessage dyalek fer7 l'équipe kamla.`,
    },
    mixed: {
      fr: (n) => `Merci ${n} d'avoir pris le temps de partager votre avis.`,
      en: (n) => `Thank you ${n} for taking the time to share your feedback.`,
      ar: (n) => `شكرا ${n} على مشاركة رأيك معنا.`,
      darija: (n) => `Choukran ${n} 3la ra2y dyalek.`,
    },
    negative: {
      fr: (n) => `${n}, nous sommes sincèrement désolés.`,
      en: (n) => `${n}, we are truly sorry.`,
      ar: (n) => `${n}، نعتذر لك بصدق.`,
      darija: (n) => `${n}, smeh lina bzaf.`,
    },
  },
  formal: {
    positive: {
      fr: (n) => `Bonjour ${n}, nous vous remercions pour votre avis.`,
      en: (n) => `Dear ${n}, thank you for your review.`,
      ar: (n) => `السيد(ة) ${n}، نشكركم على تقييمكم.`,
      darija: (n) => `Salam ${n}, choukran 3la l'avis dyalek.`,
    },
    mixed: {
      fr: (n) => `Bonjour ${n}, nous vous remercions pour votre retour.`,
      en: (n) => `Dear ${n}, thank you for your feedback.`,
      ar: (n) => `السيد(ة) ${n}، نشكركم على ملاحظاتكم.`,
      darija: (n) => `Salam ${n}, choukran 3la l'avis dyalek.`,
    },
    negative: {
      fr: (n) => `Bonjour ${n}, nous vous présentons nos excuses pour cette expérience.`,
      en: (n) => `Dear ${n}, please accept our apologies for this experience.`,
      ar: (n) => `السيد(ة) ${n}، نقدم لكم اعتذارنا عن هذه التجربة.`,
      darija: (n) => `Salam ${n}, kan3tadro lik 3la had tajriba.`,
    },
  },
}

const topicLines: Record<Topic, { good: L; bad: L }> = {
  wait: {
    good: { fr: "Ravis que le passage en caisse ait été rapide.", en: "Glad checkout was quick.", ar: "سعداء بأن الأداء كان سريعا.", darija: "Fer7anin 7it lcaisse kant dghya." },
    bad: {
      fr: "Une attente pareille n'est pas acceptable : nous revoyons l'organisation des caisses aux heures de pointe.",
      en: "A wait like that is not acceptable: we are reviewing how checkouts are staffed at peak hours.",
      ar: "انتظار كهذا غير مقبول: نراجع تنظيم الصناديق في أوقات الذروة.",
      darija: "Had tsennaya ma ma9boulach: kanrajj3o tandim dyal lcaisse f wa9t zda7m.",
    },
  },
  delivery: {
    good: { fr: "Nous transmettons vos compliments à notre équipe de livraison.", en: "We'll pass your compliments on to our delivery team.", ar: "سننقل شكرك إلى فريق التوصيل.", darija: "Ghadi nwslo choukran dyalek l'équipe dyal tawsil." },
    bad: {
      fr: "Nous vérifions avec notre transporteur ce qui s'est passé sur votre livraison.",
      en: "We are checking with our carrier what happened with your delivery.",
      ar: "نتحقق مع شركة النقل مما حدث في توصيل طلبيتك.",
      darija: "Kanchoufo m3a transporteur chno w9e3 f tawsil dyalek.",
    },
  },
  staff: {
    good: { fr: "L'équipe sera ravie de lire votre message.", en: "The team will be delighted to read this.", ar: "سيسعد الفريق بقراءة رسالتك.", darija: "L'équipe ghadi tfer7 mli t9ra lmessage dyalek." },
    bad: {
      fr: "Ce n'est pas l'accueil que nous voulons offrir, et nous en parlons avec l'équipe du magasin.",
      en: "That is not the welcome we want to give, and we are raising it with the store team.",
      ar: "هذا ليس الاستقبال الذي نريده، وسنناقش الأمر مع فريق المتجر.",
      darija: "Machi hada l'accueil li bghina, w ghadi nhedro m3a l'équipe dyal lmagasin.",
    },
  },
  price: {
    good: { fr: "Heureux que nos prix vous conviennent.", en: "Happy our prices suit you.", ar: "سعداء بأن أسعارنا تناسبك.", darija: "Fer7anin 7it les prix 3jbouk." },
    bad: {
      fr: "Nous prenons note de votre remarque sur les prix ; pensez à nos offres du mois en magasin.",
      en: "We note your comment on prices; do look out for our monthly in-store offers.",
      ar: "نأخذ ملاحظتك عن الأسعار بعين الاعتبار؛ لا تفوّت عروض الشهر في المتجر.",
      darija: "Khdina remarque dyalek 3la les prix; chouf les offres dyal had chhar f lmagasin.",
    },
  },
  quality: {
    good: { fr: "Content que le produit vous plaise.", en: "Glad you like the product.", ar: "سعداء بأن المنتج أعجبك.", darija: "Fer7anin 7it produit 3jbek." },
    bad: {
      fr: "Un produit défectueux doit être échangé sans discussion : notre service après-vente s'en occupe.",
      en: "A faulty product should be exchanged, no questions asked: our after-sales team will handle it.",
      ar: "المنتج المعيب يجب استبداله دون نقاش: خدمة ما بعد البيع ستتكفل بذلك.",
      darija: "Produit li fih mouchkil khasso yitbeddel bla nqach: SAV ghadi ytkellef.",
    },
  },
  parking: {
    good: { fr: "Merci pour votre remarque sur l'accès au magasin.", en: "Thanks for your note on access to the store.", ar: "شكرا على ملاحظتك حول الوصول إلى المتجر.", darija: "Choukran 3la remarque dyalek 3la l'accès." },
    bad: {
      fr: "Nous transmettons votre remarque sur le parking à la direction du magasin.",
      en: "We are passing your comment about parking on to store management.",
      ar: "سننقل ملاحظتك حول موقف السيارات إلى إدارة المتجر.",
      darija: "Ghadi nwslo remarque dyalek 3la parking l la direction.",
    },
  },
  aftersales: {
    good: { fr: "Merci de votre confiance envers notre service après-vente.", en: "Thank you for trusting our after-sales service.", ar: "شكرا على ثقتك في خدمة ما بعد البيع.", darija: "Choukran 3la thi9a dyalek f SAV." },
    bad: {
      fr: "Notre service après-vente reprend votre dossier en priorité.",
      en: "Our after-sales team is picking up your case as a priority.",
      ar: "خدمة ما بعد البيع ستعالج ملفك بالأولوية.",
      darija: "SAV ghadi ychouf dossier dyalek b l'priorité.",
    },
  },
}

const closer: Record<"positive" | "mixed" | "negative", Record<Tone, L>> = {
  positive: {
    warm: { fr: "À très bientôt !", en: "See you soon!", ar: "إلى اللقاء قريبا!", darija: "Nchoufouk 9rib!" },
    formal: { fr: "Au plaisir de vous accueillir à nouveau.", en: "We look forward to welcoming you again.", ar: "يسعدنا استقبالكم مجددا.", darija: "Mr7ba bik dima." },
  },
  mixed: {
    warm: { fr: "Merci de nous aider à nous améliorer !", en: "Thanks for helping us improve!", ar: "شكرا لمساعدتنا على التحسن!", darija: "Choukran 7it 3awentina nthssno!" },
    formal: { fr: "Vos remarques nous aident à progresser.", en: "Your comments help us improve.", ar: "ملاحظاتكم تساعدنا على التطور.", darija: "Remarques dyalek kay3awnouna." },
  },
  negative: {
    warm: {
      fr: "Le responsable du magasin vous contacte aujourd'hui pour trouver une solution.",
      en: "The store manager will contact you today to sort this out.",
      ar: "سيتصل بك مسؤول المتجر اليوم لإيجاد حل.",
      darija: "Mas2oul lmagasin ghadi yt3iyet lik lyoum bach nl9aw 7al.",
    },
    formal: {
      fr: "Le responsable du magasin prendra contact avec vous aujourd'hui.",
      en: "The store manager will contact you today.",
      ar: "سيتواصل معكم مسؤول المتجر اليوم.",
      darija: "Mas2oul lmagasin ghadi ytwasel m3ak lyoum.",
    },
  },
}

const generic: Record<"positive" | "mixed" | "negative", L> = {
  positive: { fr: "Nous sommes ravis que votre visite se soit bien passée.", en: "We're glad your visit went well.", ar: "سعداء بأن زيارتك كانت موفقة.", darija: "Fer7anin 7it zyara dyalek dazt mzyan." },
  mixed: { fr: "Nous prenons note de vos remarques.", en: "We have noted your comments.", ar: "أخذنا ملاحظاتك بعين الاعتبار.", darija: "Khdina remarques dyalek b3in li3tibar." },
  negative: { fr: "Nous prenons votre retour très au sérieux.", en: "We take your feedback very seriously.", ar: "نأخذ ملاحظتك بجدية كبيرة.", darija: "Kankhdo l'avis dyalek b jedd." },
}

export function analyzeReview({ stars, text, name, tone }: { stars: number; text: string; name: string; tone: Tone }): ReviewAnalysis {
  const lang = text.trim() ? detectLanguage(text) : "fr"
  const sentiment = stars >= 4 ? "positive" : stars === 3 ? "mixed" : "negative"
  // A topic with no clear cue takes the polarity of the rating.
  const mentions = topicMentions(text).map((m) => ({ ...m, positive: m.positive ?? stars >= 4 }))
  const topics = mentions.map((m) => m.topic)
  const who = name.trim() || { fr: "cher client", en: "there", ar: "عزيزي الزبون", darija: "khoya" }[lang]

  const parts = [opener[tone][sentiment][lang](who)]
  if (mentions.length === 0) parts.push(generic[sentiment][lang])
  // Thank for what went well first, then answer each complaint.
  const ordered = [...mentions.filter((m) => m.positive), ...mentions.filter((m) => !m.positive)].slice(0, 3)
  ordered.forEach((m) => parts.push(topicLines[m.topic][m.positive ? "good" : "bad"][lang]))
  parts.push(closer[sentiment][tone][lang])

  return { lang, sentiment, topics, mentions, reply: parts.join(" "), needsApproval: stars <= 2 }
}
