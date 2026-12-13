import type { Language } from "@/lib/translations"

/** CTL's WhatsApp number (international format, digits only). */
export const WHATSAPP_NUMBER = "212654187484"
export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`

export interface ContactCopy {
  tag: string
  title: string
  lead: string
  text: string
  formTitle: string
  topicLabel: string
  topics: string[]
  name: string
  namePh: string
  email: string
  emailPh: string
  company: string
  companyPh: string
  message: string
  messagePh: string
  required: string
  send: string
  sending: string
  success: string
  error: string
  infoLabel: string
  emailLabel: string
  phoneLabel: string
  whatsappLabel: string
  whatsappCta: string
  whatsappHint: string
  addressLabel: string
  address: string
  hoursLabel: string
  hours: { day: string; time: string }[]
  hoursNote: string
  workshopTitle: string
  workshopText: string
  workshopCta: string
}

const fr: ContactCopy = {
  tag: "CONTACT",
  title: "Parlons de vos équipes",
  lead: "Dites-nous ce qui leur prend le plus de temps.",
  text: "On vous répond sous 24 heures.",
  formTitle: "Votre message",
  topicLabel: "Votre sujet",
  topics: ["Avis Google", "Agent service client", "Neo Docs", "CTL Lab", "Autre"],
  name: "Nom",
  namePh: "Votre nom complet",
  email: "E-mail",
  emailPh: "votre.email@entreprise.com",
  company: "Entreprise",
  companyPh: "Nom de votre entreprise",
  message: "Message",
  messagePh: "Quelques mots sur votre besoin…",
  required: "*",
  send: "Envoyer le message",
  sending: "Envoi en cours…",
  success: "Merci ! Votre message est bien parti. On revient vers vous rapidement.",
  error: "L'envoi n'a pas abouti. Réessayez, ou écrivez-nous à contact@ctlsolution.org.",
  infoLabel: "NOUS JOINDRE",
  emailLabel: "E-mail",
  phoneLabel: "Téléphone",
  whatsappLabel: "WhatsApp",
  whatsappCta: "Continuer sur WhatsApp",
  whatsappHint: "Pour aller plus vite, envoyez-nous aussi votre message sur WhatsApp.",
  addressLabel: "Adresse",
  address: "Rue Menton VN, Meknès, Maroc",
  hoursLabel: "Horaires",
  hours: [
    { day: "Lundi – Vendredi", time: "9 h – 16 h" },
    { day: "Samedi", time: "9 h – 12 h" },
    { day: "Dimanche", time: "Fermé" },
  ],
  hoursNote: "Heure du Maroc (GMT+1)",
  workshopTitle: "Vous préférez commencer par un atelier ?",
  workshopText: "Dans un atelier de 2 heures, nous aidons vos équipes à repérer ce qui leur prend le plus de temps.",
  workshopCta: "Découvrir CTL Lab",
}

const en: ContactCopy = {
  tag: "CONTACT",
  title: "Let's talk about your teams",
  lead: "Tell us what takes up most of their time.",
  text: "We reply within 24 hours.",
  formTitle: "Your message",
  topicLabel: "Your topic",
  topics: ["Google reviews", "Customer service agent", "Neo Docs", "CTL Lab", "Other"],
  name: "Name",
  namePh: "Your full name",
  email: "Email",
  emailPh: "your.email@company.com",
  company: "Company",
  companyPh: "Your company name",
  message: "Message",
  messagePh: "A few words about your need…",
  required: "*",
  send: "Send message",
  sending: "Sending…",
  success: "Thank you! Your message is on its way. We'll get back to you shortly.",
  error: "The message could not be sent. Try again, or write to contact@ctlsolution.org.",
  infoLabel: "REACH US",
  emailLabel: "Email",
  phoneLabel: "Phone",
  whatsappLabel: "WhatsApp",
  whatsappCta: "Continue on WhatsApp",
  whatsappHint: "To go faster, send us your message on WhatsApp too.",
  addressLabel: "Address",
  address: "Rue Menton VN, Meknes, Morocco",
  hoursLabel: "Hours",
  hours: [
    { day: "Monday – Friday", time: "9 am – 4 pm" },
    { day: "Saturday", time: "9 am – 12 pm" },
    { day: "Sunday", time: "Closed" },
  ],
  hoursNote: "Morocco time (GMT+1)",
  workshopTitle: "Prefer to start with a workshop?",
  workshopText: "In a 2-hour workshop, we help your teams spot what takes up most of their time.",
  workshopCta: "Discover CTL Lab",
}

const ar: ContactCopy = {
  tag: "اتصل بنا",
  title: "لنتحدث عن فرقك",
  lead: "أخبرنا بما يأخذ معظم وقتها.",
  text: "نرد عليك خلال 24 ساعة.",
  formTitle: "رسالتك",
  topicLabel: "موضوعك",
  topics: ["تقييمات Google", "وكيل خدمة العملاء", "Neo Docs", "CTL Lab", "آخر"],
  name: "الاسم",
  namePh: "اسمك الكامل",
  email: "البريد الإلكتروني",
  emailPh: "your.email@company.com",
  company: "الشركة",
  companyPh: "اسم شركتك",
  message: "الرسالة",
  messagePh: "بضع كلمات عن حاجتك…",
  required: "*",
  send: "إرسال الرسالة",
  sending: "جارٍ الإرسال…",
  success: "شكرا! وصلت رسالتك. سنعود إليك قريبا.",
  error: "تعذر الإرسال. حاول مرة أخرى أو راسلنا على contact@ctlsolution.org.",
  infoLabel: "تواصل معنا",
  emailLabel: "البريد الإلكتروني",
  phoneLabel: "الهاتف",
  whatsappLabel: "واتساب",
  whatsappCta: "تابع على واتساب",
  whatsappHint: "لتسريع الأمر، أرسل لنا رسالتك على واتساب أيضا.",
  addressLabel: "العنوان",
  address: "Rue Menton VN، مكناس، المغرب",
  hoursLabel: "أوقات العمل",
  hours: [
    { day: "الاثنين – الجمعة", time: "9:00 – 16:00" },
    { day: "السبت", time: "9:00 – 12:00" },
    { day: "الأحد", time: "مغلق" },
  ],
  hoursNote: "بتوقيت المغرب (GMT+1)",
  workshopTitle: "تفضل البدء بورشة؟",
  workshopText: "في ورشة من ساعتين، نساعد فرقك على تحديد ما يستهلك معظم وقتها.",
  workshopCta: "اكتشف CTL Lab",
}

export function contactCopy(language: Language): ContactCopy {
  return language === "en" ? en : language === "ar" ? ar : fr
}
