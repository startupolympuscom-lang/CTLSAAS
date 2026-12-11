import type { Language } from "./translations"

/**
 * Copy for the interactive home page: Neo's greetings and the three live demos.
 * Every demo is scripted (no real AI call) and labelled as a simulation on the page.
 */

export type ChatLang = "darija" | "fr" | "ar" | "en"

export interface ChatTurn {
  q: string
  a: string
}

/** Demo conversations, by the language the visitor picks inside the chat (independent of the site language). */
export const chatScripts: Record<ChatLang, { label: string; dir: "ltr" | "rtl"; greeting: string; turns: ChatTurn[] }> = {
  darija: {
    label: "Darija",
    dir: "ltr",
    greeting: "Salam! Ana Neo. Kifach n9der n3awnek lyoum?",
    turns: [
      {
        q: "Wach kayn had l frigo f stock?",
        a: "Ah, kayn f stock f l magasin dyal Meknès o f site. Bghiti n9tare7 3lik modèles khrin 3la 7sab l budget dyalek?",
      },
      {
        q: "Ch7al katakhod livraison l Meknès?",
        a: "Livraison l Meknès katakhod bin 24 o 48 sa3a. 3tini numéro dyal commande o nt9ab3ha lik daba.",
      },
      {
        q: "Bghit nhder m3a chi conseiller",
        a: "Mafhoum. Ghadi nsifet l conversation l conseiller daba, o ghadi y9ra kolchi li tgal bach mat3awdch.",
      },
    ],
  },
  fr: {
    label: "Français",
    dir: "ltr",
    greeting: "Bonjour, je suis Neo. Comment puis-je vous aider aujourd'hui ?",
    turns: [
      {
        q: "Ce réfrigérateur est-il en stock ?",
        a: "Oui, il est disponible au magasin de Meknès et en ligne. Voulez-vous que je vous propose d'autres modèles selon votre budget ?",
      },
      {
        q: "Combien de temps pour une livraison à Meknès ?",
        a: "La livraison à Meknès prend 24 à 48 heures. Donnez-moi votre numéro de commande et je la suis pour vous.",
      },
      {
        q: "Je voudrais parler à un conseiller",
        a: "Bien sûr. Je transmets la conversation à un conseiller, qui aura tout l'historique : vous n'aurez rien à répéter.",
      },
    ],
  },
  ar: {
    label: "العربية",
    dir: "rtl",
    greeting: "مرحبا، أنا نيو. كيف يمكنني مساعدتك اليوم؟",
    turns: [
      {
        q: "هل هذه الثلاجة متوفرة؟",
        a: "نعم، هي متوفرة في متجر مكناس وعلى الموقع. هل تريد أن أقترح عليك نماذج أخرى حسب ميزانيتك؟",
      },
      {
        q: "كم يستغرق التوصيل إلى مكناس؟",
        a: "يستغرق التوصيل إلى مكناس من 24 إلى 48 ساعة. أعطني رقم طلبك وسأتابعه لك.",
      },
      {
        q: "أريد التحدث مع مستشار",
        a: "بالتأكيد. سأحوّل المحادثة إلى مستشار، وسيطّلع على كل ما قلته حتى لا تضطر إلى التكرار.",
      },
    ],
  },
  en: {
    label: "English",
    dir: "ltr",
    greeting: "Hi, I'm Neo. How can I help you today?",
    turns: [
      {
        q: "Is this fridge in stock?",
        a: "Yes, it's available at the Meknes store and online. Would you like me to suggest other models within your budget?",
      },
      {
        q: "How long does delivery to Meknes take?",
        a: "Delivery to Meknes takes 24 to 48 hours. Give me your order number and I'll track it for you.",
      },
      {
        q: "I'd like to talk to an advisor",
        a: "Of course. I'm handing the conversation to an advisor, who will see the whole history, so you won't have to repeat anything.",
      },
    ],
  },
}

export interface ReviewSample {
  author: string
  stars: number
  text: string
  reply: string
  alert?: string
}

export interface InvoiceField {
  label: string
  value: string
}

interface ExperienceCopy {
  neoGreetings: string[]
  neoClickHint: string
  scroll: string
  marqueeTitle: string
  demo: {
    eyebrow: string
    title: string
    intro: string
    simulated: string
    tabs: { chat: string; reviews: string; autoindex: string }
    chat: { pickLanguage: string; pickQuestion: string; online: string; restart: string; typing: string }
    reviews: { store: string; pick: string; replyBy: string; generating: string; posted: string }
    autoindex: {
      document: string
      run: string
      running: string
      done: string
      reset: string
      erpTitle: string
      inbox: string
      note: string
      verifyTitle: string
      verifyIntro: string
      approve: string
      reject: string
      rejected: string
      edited: string
      steps: string[]
      fields: InvoiceField[]
    }
    reviewSamples: ReviewSample[]
  }
  servicesHint: string
  processTitle: string
  ticket: { eyebrow: string; title: string; price: string; stub: string; details: string[]; cta: string }
  final: { title: string; highlight: string }
}

const fr: ExperienceCopy = {
  neoGreetings: ["Salam ! Ana Neo.", "Bonjour, je suis Neo.", "مرحبا، أنا نيو.", "Hi! I'm Neo."],
  neoClickHint: "Cliquez sur Neo",
  scroll: "Découvrir",
  marqueeTitle: "Ils nous font confiance",
  demo: {
    eyebrow: "ESSAYEZ NEO",
    title: "Testez nos agents vous-même.",
    intro: "Posez les questions d'un client à l'agent, laissez un avis, envoyez une facture dans l'ERP : tout se teste ici, sur une boutique fictive.",
    simulated: "Démonstration : réponses simulées",
    tabs: { chat: "Service client", reviews: "Avis Google", autoindex: "Neo Docs" },
    chat: {
      pickLanguage: "Langue du client",
      pickQuestion: "Posez une question",
      online: "En ligne 24h/24",
      restart: "Recommencer",
      typing: "Neo écrit…",
    },
    reviews: {
      store: "Votre magasin · Meknès",
      pick: "Choisissez un avis client",
      replyBy: "Réponse du magasin",
      generating: "Neo rédige la réponse…",
      posted: "Réponse publiée sur Google",
    },
    autoindex: {
      document: "Facture papier scannée, reçue par e-mail ou déposée dans l'application web que nous développons pour vous : photo prise au téléphone, PDF ou tout autre fichier.",
      steps: ["Scan reçu", "Lecture du texte", "Vérification", "Envoi dans l'ERP"],
      run: "Lancer l'extraction",
      running: "Lecture du document…",
      done: "Validé par le responsable : envoyé à votre ERP",
      verifyTitle: "Vérification",
      verifyIntro: "Le responsable contrôle les valeurs extraites, les corrige si besoin, puis valide ou rejette. Rien n'entre dans l'ERP sans son accord.",
      approve: "Valider",
      reject: "Rejeter",
      rejected: "Rejeté : le document n'est pas envoyé dans l'ERP",
      edited: "modifié",
      note: "Tout type de document peut être automatisé de la même manière : bons de livraison, bons de commande, relevés bancaires, contrats… Nous l'adaptons à vos besoins.",
      reset: "Recommencer",
      erpTitle: "ERP · Factures fournisseurs",
      inbox: "factures@votre-entreprise.ma",
      fields: [
        { label: "Fournisseur", value: "Atlas Distribution SARL" },
        { label: "N° de facture", value: "FA-2026-0418" },
        { label: "Date", value: "12/11/2026" },
        { label: "Bon de commande", value: "BC-7731" },
        { label: "Montant HT", value: "18 400,00 MAD" },
        { label: "TVA 20 %", value: "3 680,00 MAD" },
        { label: "Total TTC", value: "22 080,00 MAD" },
      ],
    },
    reviewSamples: [
      {
        author: "Salma B.",
        stars: 5,
        text: "Personnel très accueillant et livraison rapide. Je recommande !",
        reply:
          "Merci beaucoup Salma ! Toute l'équipe du magasin est ravie que la livraison vous ait satisfaite. À très bientôt.",
      },
      {
        author: "Youssef A.",
        stars: 2,
        text: "40 minutes d'attente à la caisse et personne pour m'aider.",
        reply:
          "Nous sommes désolés pour cette attente, Youssef. Ce n'est pas l'expérience que nous voulons vous offrir. Le responsable du magasin vous contacte aujourd'hui.",
        alert: "Alerte envoyée au responsable du magasin",
      },
      {
        author: "Karim E.",
        stars: 4,
        text: "Bon choix de produits, mais le parking est trop petit.",
        reply: "Merci pour votre avis, Karim. Nous transmettons votre remarque sur le parking à l'équipe du magasin.",
      },
    ],
  },
  servicesHint: "Survolez une carte",
  processTitle: "Comment on travaille",
  ticket: {
    eyebrow: "ATELIER DÉCOUVERTE",
    title: "Un atelier IA pour trouver vos premiers cas d'usage.",
    price: "2 h",
    stub: "d'atelier",
    details: ["2 heures", "Avec vos équipes", "Sur site ou en ligne", "Sans engagement"],
    cta: "Réserver mon atelier",
  },
  final: { title: "Un atelier de 2 heures pour savoir", highlight: "ce que l'IA peut faire chez vous." },
}

const en: ExperienceCopy = {
  neoGreetings: ["Salam! Ana Neo.", "Bonjour, je suis Neo.", "مرحبا، أنا نيو.", "Hi! I'm Neo."],
  neoClickHint: "Click Neo",
  scroll: "Explore",
  marqueeTitle: "They trust us",
  demo: {
    eyebrow: "TRY NEO",
    title: "Try our agents yourself.",
    intro: "Ask the agent a customer's questions, leave a review, send an invoice to the ERP: try it all here, on a fictional store.",
    simulated: "Demo: simulated replies",
    tabs: { chat: "Customer service", reviews: "Google reviews", autoindex: "Neo Docs" },
    chat: {
      pickLanguage: "Customer's language",
      pickQuestion: "Ask a question",
      online: "Online 24/7",
      restart: "Start over",
      typing: "Neo is typing…",
    },
    reviews: {
      store: "Your store · Meknes",
      pick: "Pick a customer review",
      replyBy: "Reply from the store",
      generating: "Neo is writing the reply…",
      posted: "Reply posted on Google",
    },
    autoindex: {
      document: "Scanned paper invoice, received by email or submitted in the web app we build for you: a phone photo, a PDF or any other file.",
      steps: ["Scan received", "Text read", "Review", "Sent to the ERP"],
      run: "Run extraction",
      running: "Reading the document…",
      done: "Approved by the manager: sent to your ERP",
      verifyTitle: "Review",
      verifyIntro: "The manager checks the extracted values, corrects them if needed, then approves or rejects. Nothing enters the ERP without their approval.",
      approve: "Approve",
      reject: "Reject",
      rejected: "Rejected: the document is not sent to the ERP",
      edited: "edited",
      note: "Any type of document can be automated the same way: delivery notes, purchase orders, bank statements, contracts… We adapt it to your needs.",
      reset: "Start over",
      erpTitle: "ERP · Supplier invoices",
      inbox: "invoices@your-company.ma",
      fields: [
        { label: "Supplier", value: "Atlas Distribution SARL" },
        { label: "Invoice no.", value: "FA-2026-0418" },
        { label: "Date", value: "12/11/2026" },
        { label: "Purchase order", value: "BC-7731" },
        { label: "Amount excl. VAT", value: "18,400.00 MAD" },
        { label: "VAT 20%", value: "3,680.00 MAD" },
        { label: "Total incl. VAT", value: "22,080.00 MAD" },
      ],
    },
    reviewSamples: [
      {
        author: "Salma B.",
        stars: 5,
        text: "Very friendly staff and fast delivery. Highly recommend!",
        reply: "Thank you so much, Salma! The whole store team is glad the delivery went well. See you soon.",
      },
      {
        author: "Youssef A.",
        stars: 2,
        text: "40 minutes waiting at the checkout and nobody to help me.",
        reply:
          "We're sorry about the wait, Youssef. That's not the experience we want to give you. The store manager will contact you today.",
        alert: "Alert sent to the store manager",
      },
      {
        author: "Karim E.",
        stars: 4,
        text: "Good choice of products, but the parking lot is too small.",
        reply: "Thanks for your review, Karim. We're passing your comment about the parking on to the store team.",
      },
    ],
  },
  servicesHint: "Hover a card",
  processTitle: "How we work",
  ticket: {
    eyebrow: "DISCOVERY WORKSHOP",
    title: "An AI workshop to find your first use cases.",
    price: "2 h",
    stub: "workshop",
    details: ["2 hours", "With your teams", "On site or online", "No commitment"],
    cta: "Book my workshop",
  },
  final: { title: "A 2-hour workshop to find out", highlight: "what AI can do for you." },
}

const ar: ExperienceCopy = {
  neoGreetings: ["Salam! Ana Neo.", "Bonjour, je suis Neo.", "مرحبا، أنا نيو.", "Hi! I'm Neo."],
  neoClickHint: "انقر على نيو",
  scroll: "اكتشف",
  marqueeTitle: "يثقون بنا",
  demo: {
    eyebrow: "جرّب نيو",
    title: "شاهد وكلاءنا يعملون، مباشرة.",
    intro: "ثلاثة عروض لما ننشره لدى عملائنا. انقر، ونيو يتكفل بالباقي.",
    simulated: "عرض توضيحي: ردود محاكاة",
    tabs: { chat: "خدمة العملاء", reviews: "تقييمات Google", autoindex: "Neo Docs" },
    chat: {
      pickLanguage: "لغة العميل",
      pickQuestion: "اطرح سؤالا",
      online: "متصل على مدار الساعة",
      restart: "ابدأ من جديد",
      typing: "نيو يكتب…",
    },
    reviews: {
      store: "متجرك · مكناس",
      pick: "اختر تقييم عميل",
      replyBy: "رد المتجر",
      generating: "نيو يكتب الرد…",
      posted: "تم نشر الرد على Google",
    },
    autoindex: {
      document: "فاتورة ورقية ممسوحة ضوئيا، وردت عبر البريد الإلكتروني أو أُودعت في تطبيق الويب الذي نطوره لكم: صورة بالهاتف أو ملف PDF أو أي ملف آخر.",
      steps: ["استلام النسخة الممسوحة", "قراءة النص", "التحقق", "الإرسال إلى ERP"],
      run: "ابدأ الاستخراج",
      running: "قراءة الوثيقة…",
      done: "صادق عليها المسؤول: أُرسلت إلى نظام ERP الخاص بكم",
      verifyTitle: "التحقق",
      verifyIntro: "يراجع المسؤول القيم المستخرجة ويصححها عند الحاجة، ثم يصادق عليها أو يرفضها. لا يدخل أي شيء إلى ERP دون موافقته.",
      approve: "مصادقة",
      reject: "رفض",
      rejected: "مرفوضة: لم تُرسل الوثيقة إلى ERP",
      edited: "معدّل",
      note: "يمكن أتمتة أي نوع من الوثائق بالطريقة نفسها: سندات التسليم، طلبات الشراء، الكشوفات البنكية، العقود… ونكيّف ذلك حسب احتياجاتكم.",
      reset: "ابدأ من جديد",
      erpTitle: "ERP · فواتير الموردين",
      inbox: "factures@votre-entreprise.ma",
      fields: [
        { label: "المورد", value: "Atlas Distribution SARL" },
        { label: "رقم الفاتورة", value: "FA-2026-0418" },
        { label: "التاريخ", value: "12/11/2026" },
        { label: "أمر الشراء", value: "BC-7731" },
        { label: "المبلغ دون ضريبة", value: "18 400,00 MAD" },
        { label: "الضريبة 20%", value: "3 680,00 MAD" },
        { label: "المجموع مع الضريبة", value: "22 080,00 MAD" },
      ],
    },
    reviewSamples: [
      {
        author: "سلمى ب.",
        stars: 5,
        text: "موظفون مرحبون جدا وتوصيل سريع. أنصح به!",
        reply: "شكرا جزيلا سلمى! يسعد فريق المتجر أن التوصيل نال رضاك. إلى اللقاء قريبا.",
      },
      {
        author: "يوسف أ.",
        stars: 2,
        text: "40 دقيقة من الانتظار عند الصندوق ولا أحد ليساعدني.",
        reply: "نعتذر عن هذا الانتظار يا يوسف. ليست هذه التجربة التي نريدها لك. سيتصل بك مسؤول المتجر اليوم.",
        alert: "تم إرسال تنبيه إلى مسؤول المتجر",
      },
      {
        author: "كريم إ.",
        stars: 4,
        text: "اختيار جيد للمنتجات، لكن موقف السيارات صغير جدا.",
        reply: "شكرا على تقييمك يا كريم. سننقل ملاحظتك حول موقف السيارات إلى فريق المتجر.",
      },
    ],
  },
  servicesHint: "مرّر فوق بطاقة",
  processTitle: "كيف نعمل",
  ticket: {
    eyebrow: "ورشة استكشافية",
    title: "ورشة في الذكاء الاصطناعي لتحديد حالات الاستخدام الأولى.",
    price: "2 h",
    stub: "ورشة",
    details: ["ساعتان", "مع فرقك", "حضوريا أو عن بعد", "دون التزام"],
    cta: "احجز ورشتي",
  },
  final: { title: "ورشة من ساعتين لمعرفة", highlight: "ما يمكن للذكاء الاصطناعي أن يقدمه لك." },
}

export const experienceContent: Record<Language, ExperienceCopy> = { fr, en, ar }
