import type { Language } from "./translations"

/* -------------------------------------------------------------------------- */
/*  Publication approvals                                                      */
/*                                                                             */
/*  Client figures, quotes and case-study articles stay hidden until the       */
/*  client has agreed in writing. Flip a flag to `true` once you have it.      */
/* -------------------------------------------------------------------------- */

export const approvals = {
  /** Show Electroplanet figures (10 000+ requests/month, etc.) */
  electroplanetFigures: false,
  /** Show Salidor figures (≈900 visitors, 3 800+ messages, etc.) */
  salidorFigures: false,
  /** Publish the Electroplanet case-study article (figures included) */
  electroplanetArticle: true,
  /** Publish the Salidor case-study article (figures included) */
  salidorArticle: true,
  /** Show the Saudor logo on the client strip */
  saudorLogo: false,
}

/** Testimonial quotes. Leave empty until the client has sent and approved one. */
export const testimonials: Record<"electroplanet" | "salidor" | "startupOlympus", { quote: string; author: string; role: string }> = {
  electroplanet: { quote: "", author: "", role: "" },
  salidor: { quote: "", author: "Khalid Saghiri", role: "" },
  startupOlympus: { quote: "", author: "Hamidine", role: "" },
}

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

export type ServiceSlug = "avis-google" | "agent-service-client" | "indexation-documents" | "ateliers"

export interface ServiceCopy {
  slug: ServiceSlug
  title: string
  short: string
  problem: string
  solution: string
  audienceLabel: string
  audience: string
  points: string[]
  cta: string
  ctaHref: string
}

export interface ReferenceCopy {
  id: "electroplanet" | "salidor" | "startupOlympus" | "aui" | "ena"
  client: string
  sector: string
  service: string
  description: string
  figures: string[]
  figuresApproved: boolean
  logo?: string
}

export interface ArticleCopy {
  slug: string
  published: boolean
  /** ISO date (YYYY-MM-DD). Leave empty if unknown: no date is shown. */
  date: string
  tag: string
  title: string
  excerpt: string
  paragraphs: string[]
  /** Optional photo shown on the article and its card. focus = CSS object-position for crops. */
  image?: { src: string; alt: string; caption?: string; focus?: string }
  bullets?: { intro: string; items: string[] }
  closing?: string
}

/* -------------------------------------------------------------------------- */
/*  French                                                                     */
/* -------------------------------------------------------------------------- */

const fr = {
  nav: {
    services: "Services",
    demo: "Essayer",
    references: "Références",
    workshops: "Ateliers",
    news: "Actualités",
    about: "À propos",
    contact: "Contact",
  },
  common: {
    eyebrowServices: "NOS SERVICES",
    learnMore: "En savoir plus",
    backToServices: "Tous les services",
    backToNews: "Toutes les actualités",
    problem: "Le problème",
    solution: "Ce que nous faisons",
    readArticle: "Lire l'article",
    contactUs: "Nous contacter",
  },
  hero: {
    eyebrow: "AGENTS IA POUR LES ENTREPRISES MAROCAINES",
    titlePrefix: "Vos clients, vos avis, vos documents.",
    titleHighlight: "Traités par l'IA, pilotés par vous.",
    description:
      "CTL conçoit et déploie des agents IA pour les enseignes et industriels marocains. Service client en darija, français et arabe, gestion des avis Google, saisie automatique dans votre ERP.",
    primaryCta: "Réserver un atelier",
    secondaryCta: "Voir nos références",
  },
  logos: {
    title: "Ils nous font confiance",
  },
  services: {
    title: "Quatre services, un même objectif : libérer vos équipes des tâches répétitives.",
    pageTitle: "Nos services",
    pageIntro:
      "Chaque service part d'un problème concret de vos équipes. Nous construisons la solution sur vos outils, puis nous mesurons ce qu'elle rapporte.",
    items: [
      {
        slug: "avis-google",
        title: "Gestion automatisée des avis Google",
        short: "Une réponse à chaque avis, dans le ton de votre marque, pour chaque magasin.",
        problem: "Vos magasins reçoivent des avis chaque jour. Beaucoup restent sans réponse et pèsent sur votre note.",
        solution:
          "Un agent IA répond à chaque avis Google de chaque magasin, dans le ton de votre marque, et alerte vos équipes sur les avis négatifs.",
        audienceLabel: "Pour qui",
        audience: "Enseignes multi-magasins : ameublement, électroménager, bricolage, distribution.",
        points: [
          "Réponse à chaque avis, positif ou négatif",
          "Ton et règles de réponse validés par votre marque",
          "Alerte immédiate sur les avis négatifs",
          "Suivi de la note par magasin",
        ],
        cta: "Voir une démo sur vos magasins",
        ctaHref: "/contact",
      },
      {
        slug: "agent-service-client",
        title: "Agent service client IA",
        short: "Un agent qui répond à vos clients 24h/24, en darija, français, arabe et anglais.",
        problem: "Vos équipes répondent toute la journée aux mêmes questions sur le stock, les prix et la livraison.",
        solution:
          "Un agent IA sur votre site, WhatsApp et Google Maps répond en darija, français et arabe, suit les commandes et passe la main à un humain quand il le faut.",
        audienceLabel: "Preuve",
        audience: "En production chez Electroplanet et Salidor, avec un rapport de performance mensuel.",
        points: [
          "Disponible 24h/24, 7j/7",
          "Conseil produit, prix, crédit et moyens de paiement",
          "Suivi de commande et réclamations",
          "Relais vers un conseiller humain",
        ],
        cta: "Voir nos références",
        ctaHref: "/references",
      },
      {
        slug: "indexation-documents",
        title: "Indexation automatique des documents financiers (Neo Docs)",
        short: "Factures et bons de commande saisis automatiquement dans votre ERP.",
        problem: "Factures, bons de commande et bons de livraison sont saisis à la main dans l'ERP.",
        solution:
          "Un agent détecte les documents reçus par email ou dépôt, extrait les données et les envoie directement dans votre ERP via API (SAP, Sage, Odoo ou autre).",
        audienceLabel: "Pour qui",
        audience: "Directions financières et industriels à fort volume de documents.",
        points: [
          "Lecture des factures, bons de commande et avis d'opération",
          "Contrôle des données avant envoi",
          "Intégration à votre ERP existant",
          "Moins de saisie, moins d'erreurs",
        ],
        cta: "Tester sur vos propres documents",
        ctaHref: "/contact",
      },
      {
        slug: "ateliers",
        title: "CTL Lab",
        short: "Saisie manuelle, copier-coller entre fichiers, relances par email : en 2 heures, on repère avec vos équipes ce qui leur prend le plus de temps.",
        problem: "Vos équipes passent des heures en saisie manuelle de factures, à relancer des validations par email et à répondre aux mêmes questions clients.",
        solution:
          "Un atelier avec vos employés pour identifier les tâches répétitives qui ralentissent leur quotidien, puis construire avec eux les agents IA et les workflows qui les prennent en charge, sur l'outil de votre choix (n8n, Power Automate, SAP Joule).",
        audienceLabel: "Format",
        audience: "2 heures, sur site ou en ligne.",
        points: [
          "Écoute des équipes et de leur quotidien",
          "Repérage des tâches répétitives et chronophages",
          "Priorisation selon le temps gagné",
          "Construction avec vos équipes, sur vos outils",
        ],
        cta: "Réserver un atelier",
        ctaHref: "/ateliers",
      },
    ] as ServiceCopy[],
  },
  references: {
    eyebrow: "RÉFÉRENCES",
    title: "Ils avancent avec CTL",
    pageIntro: "",
    figuresTitle: "Résultats",
    items: [
      {
        id: "electroplanet",
        client: "Electroplanet",
        sector: "Distribution d'électroménager et d'électronique",
        service: "Agent service client IA",
        description:
          "Un agent IA de service client sur le site e-commerce, en relais du centre d'appel. Il conseille les clients, explique le crédit et les moyens de paiement, et suit les commandes.",
        figures: ["10 000 tickets traités par mois", "Réponse en moins de 2 secondes", "24h/24, en 4 langues"],
        figuresApproved: approvals.electroplanetFigures,
        logo: "/images/logos/electroplanet-trim.png",
      },
      {
        id: "salidor",
        client: "Salidor",
        sector: "Literie, marque marocaine depuis 1993",
        service: "Agent service client IA",
        description:
          "Notre premier client. Un agent IA sur salidor.com conseille les clients sur les produits, les conditions de vente et le suivi de commande, avec un rapport de performance chaque mois.",
        figures: ["Près de 900 visiteurs accompagnés en un an", "Plus de 3 800 messages", "Abonnement renouvelé"],
        figuresApproved: approvals.salidorFigures,
        logo: "/images/logos/salidor-trim.png",
      },
      {
        id: "ena",
        client: "École Nationale d'Agriculture de Meknès",
        sector: "Enseignement supérieur agricole",
        service: "Site web conçu avec l'IA",
        description:
          "Des membres de l'École nationale d'agriculture de Meknès ont confié à CTL le développement d'un site web. Nous l'avons conçu et livré en nous appuyant sur des outils d'IA.",
        figures: [],
        figuresApproved: false,
        logo: "/images/logos/ena-meknes-trim.png",
      },
    ] as ReferenceCopy[],
  },
  process: {
    eyebrow: "MÉTHODE",
    title: "De l'idée à la production, en 3 étapes",
    steps: [
      { title: "On cible les gains", text: "En 2 heures d'atelier, vos équipes identifient les tâches qui leur coûtent le plus de temps. Vous repartez avec 2 à 3 cas d'usage notés, classés par impact, et une feuille de route claire." },
      { title: "On le prouve sur vos données", text: "Nous construisons le cas prioritaire avec vos équipes, sur vos vraies données et dans l'outil de votre choix. Vous jugez sur pièce, avant tout engagement." },
      { title: "On déploie, on mesure", text: "Nous mettons la solution en production et mesurons chaque mois le temps réellement gagné. Puis nous attaquons le cas suivant." },
    ],
  },
  workshops: {
    eyebrow: "ATELIERS",
    title: "Un atelier IA pour trouver vos premiers cas d'usage.",
    intro:
      "En 2 heures, avec vos équipes, nous repérons les tâches que l'IA peut prendre en charge et nous choisissons les premiers cas d'usage. Sans engagement.",
    facts: ["2 heures", "Avec vos équipes", "Sur site ou en ligne", "Sans engagement"],
    stepsTitle: "2 heures, 3 étapes",
    steps: [
      { title: "Comprendre", text: "Ce qu'est un agent IA, et ce qui le distingue d'un chatbot, d'un assistant IA ou d'un workflow classique." },
      { title: "Repérer", text: "Avec les cartes d'idéation, vos équipes listent les tâches où elles perdent le plus de temps." },
      { title: "Noter et prioriser", text: "Niveau d'autonomie, note sur 4 critères, puis choix du premier cas à prototyper." },
    ],
    afterTitle: "Et après l'atelier ?",
    afterText:
      "Nous construisons les solutions avec vos équipes, sur l'outil de votre choix. Vos employés repartent avec des agents et des workflows qu'ils comprennent et savent faire évoluer.",
    tools: ["n8n", "Power Automate", "SAP Joule"],
    cta: "Réserver un atelier",
  },
  news: {
    eyebrow: "ACTUALITÉS",
    title: "Actualités",
    intro: "Nos projets, nos interventions et la vie de CTL.",
    empty: "Les premiers articles arrivent bientôt.",
  },
  founder: {
    name: "Mohamed Hamza Benthami",
  },
  finalCta: {
    title: "Un atelier de 2 heures pour savoir ce que l'IA peut faire chez vous.",
    button: "Réserver un créneau",
    contactLine: "contact@ctlsolution.org · +212 654 187 484 · Meknès",
  },
  about: {
    ccisLine: "Intervenant invité à la CCIS Rabat-Salé-Kénitra, certificat d'honneur.",
    ccisLink: "Lire l'article",
  },
}

export type SiteContent = typeof fr

/* -------------------------------------------------------------------------- */
/*  English                                                                    */
/* -------------------------------------------------------------------------- */

const en: SiteContent = {
  nav: {
    services: "Services",
    demo: "Try it",
    references: "References",
    workshops: "Workshops",
    news: "News",
    about: "About",
    contact: "Contact",
  },
  common: {
    eyebrowServices: "OUR SERVICES",
    learnMore: "Learn more",
    backToServices: "All services",
    backToNews: "All news",
    problem: "The problem",
    solution: "What we do",
    readArticle: "Read the article",
    contactUs: "Contact us",
  },
  hero: {
    eyebrow: "AI AGENTS FOR MOROCCAN COMPANIES",
    titlePrefix: "Your customers, your reviews, your documents.",
    titleHighlight: "Handled by AI, steered by you.",
    description:
      "CTL designs and deploys AI agents for Moroccan retailers and manufacturers. Customer service in Darija, French and Arabic, Google review management, and automatic data entry into your ERP.",
    primaryCta: "Book a workshop",
    secondaryCta: "See our references",
  },
  logos: {
    title: "They trust us",
  },
  services: {
    title: "Four services, one goal: free your teams from repetitive work.",
    pageTitle: "Our services",
    pageIntro:
      "Each service starts from a concrete problem your teams face. We build the solution on your tools, then measure what it delivers.",
    items: [
      {
        slug: "avis-google",
        title: "Automated Google review management",
        short: "A reply to every review, in your brand's voice, for every store.",
        problem: "Your stores receive reviews every day. Many go unanswered and drag your rating down.",
        solution:
          "An AI agent replies to every Google review for every store, in your brand's voice, and alerts your teams to negative reviews.",
        audienceLabel: "Who it's for",
        audience: "Multi-store retailers: furniture, home appliances, DIY, retail.",
        points: [
          "A reply to every review, positive or negative",
          "Tone and reply rules approved by your brand",
          "Instant alert on negative reviews",
          "Rating tracked store by store",
        ],
        cta: "See a demo on your stores",
        ctaHref: "/contact",
      },
      {
        slug: "agent-service-client",
        title: "AI customer service agent",
        short: "An agent that answers your customers 24/7, in Darija, French, Arabic and English.",
        problem: "Your teams spend the day answering the same questions about stock, prices and delivery.",
        solution:
          "An AI agent on your website, WhatsApp and Google Maps answers in Darija, French and Arabic, tracks orders and hands over to a person when needed.",
        audienceLabel: "Proof",
        audience: "Live at Electroplanet and Salidor, with a monthly performance report.",
        points: [
          "Available 24/7",
          "Product advice, prices, credit and payment options",
          "Order tracking and complaints",
          "Hand-over to a human advisor",
        ],
        cta: "See our references",
        ctaHref: "/references",
      },
      {
        slug: "indexation-documents",
        title: "Automatic indexing of financial documents (Neo Docs)",
        short: "Invoices and purchase orders entered into your ERP automatically.",
        problem: "Invoices, purchase orders and delivery notes are typed into the ERP by hand.",
        solution:
          "An agent picks up documents received by email or upload, extracts the data and sends it straight into your ERP via API (SAP, Sage, Odoo or other).",
        audienceLabel: "Who it's for",
        audience: "Finance departments and manufacturers with high document volumes.",
        points: [
          "Reads invoices, purchase orders and transaction notices",
          "Checks the data before sending it",
          "Integrates with your existing ERP",
          "Less typing, fewer errors",
        ],
        cta: "Test it on your own documents",
        ctaHref: "/contact",
      },
      {
        slug: "ateliers",
        title: "CTL Lab",
        short: "Manual data entry, copy-pasting between files, chasing approvals by email: in 2 hours, we pinpoint with your teams what eats up their time.",
        problem: "Your teams spend hours manually entering invoices, chasing approvals by email and answering the same customer questions.",
        solution:
          "A workshop with your employees to identify the repetitive tasks that slow down their day, then build with them the AI agents and workflows that take them over, on the tool of your choice (n8n, Power Automate, SAP Joule).",
        audienceLabel: "Format",
        audience: "2 hours, on site or online.",
        points: [
          "Listening to your teams and their daily work",
          "Spotting repetitive, time-consuming tasks",
          "Prioritizing by time saved",
          "Building with your teams, on your tools",
        ],
        cta: "Book a workshop",
        ctaHref: "/ateliers",
      },
    ],
  },
  references: {
    eyebrow: "REFERENCES",
    title: "They move forward with CTL",
    pageIntro: "",
    figuresTitle: "Results",
    items: [
      {
        id: "electroplanet",
        client: "Electroplanet",
        sector: "Home appliance and electronics retail",
        service: "AI customer service agent",
        description:
          "An AI customer service agent on the e-commerce site, backing up the call center. It advises customers, explains credit and payment options, and tracks orders.",
        figures: ["10,000 tickets handled a month", "Replies in under 2 seconds", "24/7, in 4 languages"],
        figuresApproved: approvals.electroplanetFigures,
        logo: "/images/logos/electroplanet-trim.png",
      },
      {
        id: "salidor",
        client: "Salidor",
        sector: "Bedding, Moroccan brand since 1993",
        service: "AI customer service agent",
        description:
          "Our first client. An AI agent on salidor.com advises customers on products, terms of sale and order tracking, with a performance report every month.",
        figures: ["Nearly 900 visitors helped in a year", "3,800+ messages", "Subscription renewed"],
        figuresApproved: approvals.salidorFigures,
        logo: "/images/logos/salidor-trim.png",
      },
      {
        id: "ena",
        client: "École Nationale d'Agriculture de Meknès",
        sector: "Agricultural higher education",
        service: "Website built with AI",
        description:
          "Members of the National School of Agriculture of Meknes trusted CTL to develop a website. We designed and delivered it using AI tools.",
        figures: [],
        figuresApproved: false,
        logo: "/images/logos/ena-meknes-trim.png",
      },
    ],
  },
  process: {
    eyebrow: "METHOD",
    title: "From idea to production, in 3 steps",
    steps: [
      { title: "We pinpoint the gains", text: "In a 2-hour workshop, your teams identify the tasks that cost them the most time. You leave with 2 to 3 scored use cases, ranked by impact, and a clear roadmap." },
      { title: "We prove it on your data", text: "We build the top-priority case with your teams, on your real data and in the tool you choose. You judge the result before committing to anything." },
      { title: "We deploy and measure", text: "We put the solution into production and measure the time actually saved, every month. Then we tackle the next case." },
    ],
  },
  workshops: {
    eyebrow: "WORKSHOPS",
    title: "An AI workshop to find your first use cases.",
    intro:
      "In 2 hours, with your teams, we spot the tasks AI can take over and choose the first use cases. No commitment.",
    facts: ["2 hours", "With your teams", "On site or online", "No commitment"],
    stepsTitle: "2 hours, 3 steps",
    steps: [
      { title: "Understand", text: "What an AI agent is, and how it differs from a chatbot, an AI assistant or a rule-based workflow." },
      { title: "Spot", text: "With the ideation cards, your teams list the tasks where they lose the most time." },
      { title: "Score and prioritize", text: "Autonomy level, a score on 4 criteria, then the first case to prototype." },
    ],
    afterTitle: "What happens after the workshop?",
    afterText:
      "We build the solutions with your teams, on the tool of your choice. Your employees leave with agents and workflows they understand and can keep improving.",
    tools: ["n8n", "Power Automate", "SAP Joule"],
    cta: "Book a workshop",
  },
  news: {
    eyebrow: "NEWS",
    title: "News",
    intro: "Our projects, our talks and life at CTL.",
    empty: "The first articles are coming soon.",
  },
  founder: {
    name: "Mohamed Hamza Benthami",
  },
  finalCta: {
    title: "A 2-hour workshop to find out what AI can do for you.",
    button: "Book a slot",
    contactLine: "contact@ctlsolution.org · +212 654 187 484 · Meknes",
  },
  about: {
    ccisLine: "Guest speaker at the CCIS Rabat-Salé-Kénitra, certificate of honor.",
    ccisLink: "Read the article",
  },
}

/* -------------------------------------------------------------------------- */
/*  Arabic                                                                     */
/* -------------------------------------------------------------------------- */

const ar: SiteContent = {
  nav: {
    services: "الخدمات",
    demo: "جرّب",
    references: "المراجع",
    workshops: "الورشات",
    news: "الأخبار",
    about: "من نحن",
    contact: "اتصل بنا",
  },
  common: {
    eyebrowServices: "خدماتنا",
    learnMore: "اعرف المزيد",
    backToServices: "كل الخدمات",
    backToNews: "كل الأخبار",
    problem: "المشكلة",
    solution: "ما نقوم به",
    readArticle: "اقرأ المقال",
    contactUs: "اتصل بنا",
  },
  hero: {
    eyebrow: "وكلاء ذكاء اصطناعي للشركات المغربية",
    titlePrefix: "عملاؤك، تقييماتك، وثائقك.",
    titleHighlight: "يعالجها الذكاء الاصطناعي، وتبقى أنت المتحكم.",
    description:
      "تصمم CTL وتنشر وكلاء ذكاء اصطناعي للعلامات التجارية والمصنعين المغاربة: خدمة عملاء بالدارجة والفرنسية والعربية، إدارة تقييمات Google، وإدخال تلقائي للبيانات في نظام ERP الخاص بك.",
    primaryCta: "احجز ورشة استكشافية",
    secondaryCta: "شاهد مراجعنا",
  },
  logos: {
    title: "يثقون بنا",
  },
  services: {
    title: "أربع خدمات، هدف واحد: تحرير فرقك من المهام المتكررة.",
    pageTitle: "خدماتنا",
    pageIntro: "تنطلق كل خدمة من مشكلة ملموسة لدى فرقك. نبني الحل على أدواتك، ثم نقيس ما يحققه.",
    items: [
      {
        slug: "avis-google",
        title: "إدارة آلية لتقييمات Google",
        short: "رد على كل تقييم، بأسلوب علامتك، لكل متجر.",
        problem: "تتلقى متاجرك تقييمات كل يوم. كثير منها يبقى دون رد ويؤثر على تقييمك.",
        solution:
          "وكيل ذكاء اصطناعي يرد على كل تقييم Google لكل متجر، بأسلوب علامتك التجارية، وينبه فرقك إلى التقييمات السلبية.",
        audienceLabel: "لمن",
        audience: "العلامات متعددة المتاجر: الأثاث، الأجهزة المنزلية، الأدوات، التوزيع.",
        points: [
          "رد على كل تقييم، إيجابيا كان أو سلبيا",
          "أسلوب وقواعد رد تعتمدها علامتك",
          "تنبيه فوري عند التقييمات السلبية",
          "متابعة التقييم لكل متجر",
        ],
        cta: "شاهد عرضا على متاجرك",
        ctaHref: "/contact",
      },
      {
        slug: "agent-service-client",
        title: "وكيل خدمة العملاء بالذكاء الاصطناعي",
        short: "وكيل يجيب عملاءك على مدار الساعة، بالدارجة والفرنسية والعربية والإنجليزية.",
        problem: "تقضي فرقك اليوم كله في الإجابة عن نفس الأسئلة حول المخزون والأسعار والتوصيل.",
        solution:
          "وكيل ذكاء اصطناعي على موقعك وواتساب وخرائط Google يجيب بالدارجة والفرنسية والعربية، يتابع الطلبات ويحيل إلى موظف عند الحاجة.",
        audienceLabel: "الدليل",
        audience: "يعمل لدى Electroplanet وSalidor، مع تقرير أداء شهري.",
        points: [
          "متاح على مدار الساعة طوال الأسبوع",
          "نصائح حول المنتجات والأسعار والقروض وطرق الدفع",
          "متابعة الطلبات والشكايات",
          "تحويل إلى مستشار بشري",
        ],
        cta: "شاهد مراجعنا",
        ctaHref: "/references",
      },
      {
        slug: "indexation-documents",
        title: "الفهرسة الآلية للوثائق المالية (Neo Docs)",
        short: "إدخال الفواتير وأوامر الشراء تلقائيا في نظام ERP.",
        problem: "تُدخل الفواتير وأوامر الشراء ووصولات التسليم يدويا في نظام ERP.",
        solution:
          "وكيل يلتقط الوثائق الواردة عبر البريد الإلكتروني أو الإيداع، يستخرج البيانات ويرسلها مباشرة إلى نظام ERP عبر API (SAP أو Sage أو Odoo أو غيرها).",
        audienceLabel: "لمن",
        audience: "الإدارات المالية والمصنعون ذوو الحجم الكبير من الوثائق.",
        points: [
          "قراءة الفواتير وأوامر الشراء وإشعارات العمليات",
          "مراقبة البيانات قبل إرسالها",
          "تكامل مع نظام ERP الحالي",
          "إدخال أقل، أخطاء أقل",
        ],
        cta: "جرّبه على وثائقك",
        ctaHref: "/contact",
      },
      {
        slug: "ateliers",
        title: "CTL Lab",
        short: "الإدخال اليدوي للبيانات، النسخ واللصق بين الملفات، المتابعة عبر البريد: في ساعتين نحدد مع فرقك ما يستهلك معظم وقتها.",
        problem: "تقضي فرقك ساعات في الإدخال اليدوي للفواتير، ومتابعة الموافقات عبر البريد، والإجابة عن نفس أسئلة العملاء.",
        solution:
          "ورشة مع موظفيك لتحديد المهام المتكررة التي تبطئ عملهم اليومي، ثم بناء وكلاء الذكاء الاصطناعي ومسارات العمل التي تتكفل بها معهم، على الأداة التي تختارها (n8n أو Power Automate أو SAP Joule).",
        audienceLabel: "الصيغة",
        audience: "ساعتان، حضوريا أو عن بعد.",
        points: [
          "الاستماع إلى فرقك وعملها اليومي",
          "تحديد المهام المتكررة التي تستهلك الوقت",
          "ترتيب الأولويات حسب الوقت الموفر",
          "البناء مع فرقك، على أدواتك",
        ],
        cta: "احجز ورشة",
        ctaHref: "/ateliers",
      },
    ],
  },
  references: {
    eyebrow: "المراجع",
    title: "يتقدمون مع CTL",
    pageIntro: "",
    figuresTitle: "النتائج",
    items: [
      {
        id: "electroplanet",
        client: "Electroplanet",
        sector: "توزيع الأجهزة المنزلية والإلكترونيات",
        service: "وكيل خدمة العملاء بالذكاء الاصطناعي",
        description:
          "وكيل خدمة عملاء على موقع التجارة الإلكترونية، داعم لمركز الاتصال. ينصح العملاء، يشرح القروض وطرق الدفع، ويتابع الطلبات.",
        figures: ["10 000 تذكرة تتم معالجتها شهريا", "رد في أقل من ثانيتين", "على مدار الساعة، بأربع لغات"],
        figuresApproved: approvals.electroplanetFigures,
        logo: "/images/logos/electroplanet-trim.png",
      },
      {
        id: "salidor",
        client: "Salidor",
        sector: "أفرشة، علامة مغربية منذ 1993",
        service: "وكيل خدمة العملاء بالذكاء الاصطناعي",
        description:
          "أول عملائنا. وكيل ذكاء اصطناعي على salidor.com ينصح العملاء حول المنتجات وشروط البيع ومتابعة الطلبات، مع تقرير أداء كل شهر.",
        figures: ["قرابة 900 زائر في سنة", "أكثر من 3 800 رسالة", "تجديد الاشتراك"],
        figuresApproved: approvals.salidorFigures,
        logo: "/images/logos/salidor-trim.png",
      },
      {
        id: "ena",
        client: "المدرسة الوطنية للفلاحة بمكناس",
        sector: "التعليم العالي الفلاحي",
        service: "موقع إلكتروني مصمم بالذكاء الاصطناعي",
        description:
          "أوكل أعضاء من المدرسة الوطنية للفلاحة بمكناس إلى CTL تطوير موقع إلكتروني. صممناه وسلمناه بالاعتماد على أدوات الذكاء الاصطناعي.",
        figures: [],
        figuresApproved: false,
        logo: "/images/logos/ena-meknes-trim.png",
      },
    ],
  },
  process: {
    eyebrow: "المنهجية",
    title: "من الفكرة إلى التشغيل، في 3 مراحل",
    steps: [
      { title: "نحدد المكاسب", text: "في ورشة مدتها ساعتان، تحدد فرقك المهام التي تستنزف أكبر قدر من وقتها. وتغادر بـ2 إلى 3 حالات استخدام مقيّمة ومرتبة حسب الأثر، مع خارطة طريق واضحة." },
      { title: "نثبت النتيجة على بياناتك", text: "نبني الحالة ذات الأولوية مع فرقك، على بياناتك الحقيقية وبالأداة التي تختارها. تحكم على النتيجة قبل أي التزام." },
      { title: "ننشر ونقيس", text: "نضع الحل في الإنتاج ونقيس كل شهر الوقت الموفر فعلا. ثم ننتقل إلى الحالة التالية." },
    ],
  },
  workshops: {
    eyebrow: "الورشات",
    title: "ورشة في الذكاء الاصطناعي لتحديد حالات الاستخدام الأولى.",
    intro: "في ساعتين، ومع فرقك، نحدد المهام التي يمكن للذكاء الاصطناعي التكفل بها ونختار حالات الاستخدام الأولى. دون أي التزام.",
    facts: ["ساعتان", "مع فرقك", "حضوريا أو عن بعد", "دون التزام"],
    stepsTitle: "ساعتان، 3 مراحل",
    steps: [
      { title: "الفهم", text: "ما هو الوكيل الذكي، وما الذي يميزه عن روبوت المحادثة والمساعد الذكي وسير العمل الكلاسيكي." },
      { title: "التحديد", text: "بفضل بطاقات توليد الأفكار، تحدد فرقك المهام التي تضيع فيها أكبر وقت." },
      { title: "التقييم والترتيب", text: "مستوى الاستقلالية، وتقييم على 4 معايير، ثم اختيار الحالة الأولى للنموذج الأولي." },
    ],
    afterTitle: "وماذا بعد الورشة؟",
    afterText: "نبني الحلول مع فرقك على الأداة التي تختارها. يغادر موظفوك بوكلاء وسير عمل يفهمونها ويستطيعون تطويرها.",
    tools: ["n8n", "Power Automate", "SAP Joule"],
    cta: "احجز ورشة",
  },
  news: {
    eyebrow: "الأخبار",
    title: "الأخبار",
    intro: "مشاريعنا، مداخلاتنا، وحياة CTL.",
    empty: "المقالات الأولى قريبا.",
  },
  founder: {
    name: "محمد حمزة بنثامي",
  },
  finalCta: {
    title: "ورشة من ساعتين لمعرفة ما يمكن للذكاء الاصطناعي أن يقدمه لك.",
    button: "احجز موعدا",
    contactLine: "contact@ctlsolution.org · +212 654 187 484 · مكناس",
  },
  about: {
    ccisLine: "متحدث ضيف في غرفة التجارة والصناعة والخدمات لجهة الرباط-سلا-القنيطرة، شهادة تقدير.",
    ccisLink: "اقرأ المقال",
  },
}

export const siteContent: Record<Language, SiteContent> = { fr, en, ar }

/* -------------------------------------------------------------------------- */
/*  News articles                                                              */
/*                                                                             */
/*  Articles are written in French. Set `published: true` only once the       */
/*  missing details are filled in and the client has agreed in writing.        */
/* -------------------------------------------------------------------------- */

export const articles: ArticleCopy[] = [
  {
    slug: "ena-meknes",
    published: true,
    date: "",
    tag: "Projet client",
    title: "ENA Meknès : le projet qui nous a fait voir plus grand",
    excerpt:
      "Notre troisième projet : un site web conçu avec l'IA pour une structure affiliée à l'École nationale d'agriculture de Meknès. Un pari qui a donné confiance à toute l'équipe.",
    paragraphs: [
      "Quand l'École nationale d'agriculture de Meknès nous a confié le site web d'une de ses structures affiliées, on s'est posé la question. Jusque-là, CTL faisait une chose et la faisait bien : des agents IA de service client. Un site web, c'était un tout autre terrain.",
      "On a dit oui, et on a choisi de le construire autrement : en nous appuyant sur des outils d'IA innovants à chaque étape, de la structure du site aux contenus, jusqu'à la mise en ligne. Il y a eu des imprévus, des allers-retours, des moments où il a fallu revoir notre façon de faire. À chaque fois, on a trouvé une solution, et le site a été livré.",
      "Ce troisième projet a changé notre regard sur CTL. Il a donné confiance à l'équipe et nous a montré notre vraie force : savoir mettre l'IA au service d'un besoin, quel qu'il soit, bien au-delà de l'agent de service client.",
      "C'est dans cet élan qu'est né Neo Docs, notre solution d'indexation automatique des documents : l'IA lit les factures et bons de commande, en extrait les informations clés, puis les envoie directement dans l'ERP du client via API. Neo Docs a tout de suite suscité l'intérêt de nombreux prospects, et nous sommes aujourd'hui en train de conclure avec plusieurs d'entre eux.",
    ],
    closing: "Et on ne compte pas s'arrêter là.",
    image: {
      src: "/images/news/ctl-ena-meknes.jpg",
      alt: "Logos de CTL et de l'École nationale d'agriculture de Meknès",
      focus: "center",
    },
  },
  {
    slug: "electroplanet-agent-service-client",
    published: approvals.electroplanetArticle,
    date: "",
    tag: "Projet client",
    title: "Electroplanet : un agent IA de service client à grande échelle",
    excerpt:
      "Avec Electroplanet, CTL a changé d'échelle : un agent IA qui traite 10 000 tickets par mois, 24h/24, en 4 langues.",
    paragraphs: [
      "Avec Electroplanet, l'un des grands distributeurs d'électroménager et d'électronique au Maroc, CTL a changé d'échelle. Le défi : un agent IA de service client sur leur site e-commerce, capable de traiter 10 000 tickets par mois. Un projet exigeant : il nous a fallu plus d'un an et demi pour faire valider le projet et le mettre en production. Un long chemin, qui nous a appris la patience et nous a poussés à aller plus loin à chaque étape.",
      "Aujourd'hui, l'agent répond 24h/24 en français, darija, arabe et anglais, en relais du centre d'appel. Il recommande des produits selon le besoin et le budget, explique le crédit et les moyens de paiement, oriente vers le bon magasin, suit les commandes et accompagne les réclamations.",
    ],
    bullets: {
      intro: "Les résultats, chaque mois :",
      items: [
        "10 000 tickets traités par mois",
        "Près de 80 000 messages échangés",
        "Des réponses en moins de 2 secondes",
      ],
    },
    closing: "Un projet complexe, des résultats concrets : exactement ce pour quoi CTL existe.",
    image: {
      src: "/images/news/ctl-electroplanet.jpg",
      alt: "Logos de CTL et d'Electroplanet",
      focus: "center",
    },
  },
  {
    slug: "salidor-premier-client",
    published: approvals.salidorArticle,
    date: "",
    tag: "Projet client",
    title: "Salidor, notre premier client : une étape décisive pour CTL",
    excerpt:
      "CTL n'était qu'une toute jeune startup quand Salidor a décidé de lui faire confiance. Une étape décisive dans notre construction sur le marché marocain.",
    paragraphs: [
      "CTL n'était encore qu'une toute jeune startup quand Salidor, marque marocaine de literie depuis 1993, a décidé de nous faire confiance. Notre premier client. Pour nous, c'était bien plus qu'un contrat : la preuve que nos agents IA répondaient à un vrai besoin sur le marché marocain, et une étape décisive dans la construction de CTL.",
      "Premier projet, premiers défis : il a fallu tout construire en avançant. En septembre 2025, l'agent IA de service client était en ligne sur salidor.com. Disponible 24h/24 sur toutes les pages du site, il accueille les visiteurs, conseille les produits, explique les conditions de vente et suit les commandes. Chaque mois, un rapport de performance permet de suivre ses progrès.",
    ],
    bullets: {
      intro: "Les résultats en un an :",
      items: ["Près de 900 visiteurs accompagnés", "Plus de 3 800 messages échangés", "Des réponses en moins de 2 secondes"],
    },
    closing: "Un an plus tard, Salidor a renouvelé son abonnement.",
    image: {
      src: "/images/news/ctl-salidor.jpg",
      alt: "Logos de CTL et de Salidor",
      focus: "center",
    },
  },
  {
    slug: "partenariat-startup-olympus",
    published: true,
    date: "2025-09-20",
    tag: "Partenariat",
    title: "CTL et Startup Olympus s'associent pour accélérer la transformation digitale",
    excerpt:
      "CTL et l'incubateur Startup Olympus ont conclu un protocole d'accord pour lancer un programme de transformation digitale fondé sur l'IA.",
    paragraphs: [
      "Le 20 septembre 2025, CTL et Startup Olympus, incubateur privé qui accompagne l'innovation et l'entrepreneuriat en Afrique et au Moyen-Orient, ont conclu un protocole d'accord pour lancer ensemble un programme de transformation digitale.",
      "L'objectif : aider les organisations à digitaliser rapidement leurs processus administratifs, en intégrant l'intelligence artificielle dans leurs systèmes, avec des solutions sur mesure et accessibles.",
      "Startup Olympus structure le programme et accompagne les organisations clientes. CTL conçoit et intègre les solutions d'IA, forme les équipes et assure le support technique.",
    ],
    image: {
      src: "/images/news/ctl-startup-olympus.jpg",
      alt: "Logos de CTL et de Startup Olympus",
      focus: "center",
    },
  },
  {
    slug: "ccis-rabat-sale-kenitra",
    published: true,
    date: "2025-02-27",
    tag: "Intervention",
    title: "CTL invitée par la CCIS Rabat-Salé-Kénitra pour encourager les jeunes à entreprendre",
    excerpt:
      "Mohamed Hamza Benthami, fondateur de CTL, a partagé son parcours devant les membres de la Chambre et a reçu un certificat d'honneur.",
    paragraphs: [
      "Mohamed Hamza Benthami, fondateur de CTL, a été invité par la Chambre de Commerce, d'Industrie et de Services de la région Rabat-Salé-Kénitra (CCIS-RSK), présidée par M. Hassan Sakhi, lors d'un événement consacré à l'entrepreneuriat des jeunes.",
      "Devant les membres de la Chambre, il a partagé son parcours : ses études à l'Université Al Akhawayn, la création de CTL à Meknès, et le choix de construire une entreprise d'IA marocaine au service des entreprises marocaines. L'objectif de la rencontre : montrer aux jeunes qu'il est possible de créer une petite entreprise et de la faire grandir.",
      "À l'issue de l'événement, la CCIS-RSK lui a remis un certificat d'honneur pour sa contribution.",
    ],
    image: {
      src: "/images/news/ccis-certificat.jpg",
      alt: "Mohamed Hamza Benthami reçoit son certificat d'honneur à la CCIS Rabat-Salé-Kénitra",
      caption: "Remise du certificat d'honneur à Mohamed Hamza Benthami (au centre), en présence de M. Hassan Sakhi (à gauche), président de la CCIS Rabat-Salé-Kénitra.",
      focus: "center 30%",
    },
  },
]

/** Shown in the order of the list above (newest first, written by hand). */
export const publishedArticles = articles.filter((article) => article.published)
