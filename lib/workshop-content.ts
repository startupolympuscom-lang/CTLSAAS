import type { Language } from "./translations"

/**
 * Copy for the "Ateliers" page: the real 2-hour workshop programme.
 * The method is adapted from SAP AppHaus' public design-thinking toolkit
 * (Agentic AI ideation cards, agentic potential cards, use case and
 * scenario canvases) and CTL's own introduction to AI agents.
 */

export interface AgendaStep {
  time: string
  title: string
  text: string
  output: string
}

export interface IdeationCard {
  theme: string
  question: string
  scenarioTitle: string
  scenario: string
}

export interface AutonomyLevel {
  level: string
  title: string
  analogy: string
  question: string
  examples: string[]
}

export interface Criterion {
  label: string
  low: string
  high: string
}

interface WorkshopCopy {
  hero: { eyebrow: string; title: string; intro: string; facts: string[]; cta: string; programme: string }
  agenda: { eyebrow: string; title: string; outputLabel: string; steps: AgendaStep[] }
  agent: {
    eyebrow: string
    title: string
    intro: string
    columns: string[]
    rows: { label: string; values: string[] }[]
    /** Shown when the assistant column is selected: one assistant, several agents. */
    assistant: { label: string; agents: string[] }
    keyMessage: string
  }
  ideation: { eyebrow: string; title: string; intro: string; flip: string; back: string; cards: IdeationCard[] }
  autonomy: { eyebrow: string; title: string; intro: string; examplesLabel: string; levels: AutonomyLevel[] }
  scoring: {
    eyebrow: string
    title: string
    intro: string
    scenarioLabel: string
    scenarioExample: string
    criteria: Criterion[]
    potentialLabel: string
    valueLabel: string
    verdicts: { priority: string; assist: string; rules: string; later: string }
  }
  canvas: {
    eyebrow: string
    title: string
    intro: string
    asIs: string
    toBe: string
    roles: string
    example: { asIs: string[]; toBe: string[]; roles: string[] }
  }
  deliverables: { eyebrow: string; title: string; items: { title: string; text: string }[] }
  after: { title: string; text: string; tools: string[] }
  credit: string
  cta: { title: string; button: string }
  method: {
    eyebrow: string
    title: string
    intro: string
    requestLabel: string
    request: string
    prdTitle: string
    prdRows: { label: string; value: string }[]
    prdBadge: string
    steps: { title: string; text: string }[]
  }
}

const fr: WorkshopCopy = {
  hero: {
    eyebrow: "ATELIER DÉCOUVERTE AGENTS IA",
    title: "2 heures pour trouver où un agent IA fera gagner du temps à vos équipes.",
    intro:
      "Un atelier structuré, avec une méthode éprouvée : vos équipes repartent avec des cas d'usage notés, priorisés et prêts à être prototypés.",
    facts: ["2 heures", "Avec vos équipes", "Sur site ou en ligne", "Méthode éprouvée"],
    cta: "Réserver un atelier",
    programme: "Voir le programme",
  },
  agenda: {
    eyebrow: "PROGRAMME",
    title: "Le déroulé, minute par minute.",
    outputLabel: "Ce que vous obtenez",
    steps: [
      {
        time: "0:00 – 0:20",
        title: "Qu'est-ce qu'un agent IA ?",
        text: "Les 4 capacités d'un agent, la différence avec un chatbot, un assistant IA ou un workflow classique, et des exemples concrets par département.",
        output: "Un vocabulaire commun pour toute l'équipe",
      },
      {
        time: "0:20 – 0:50",
        title: "Idéation avec les cartes",
        text: "Quatre questions guident vos équipes vers les tâches où elles perdent le plus de temps : imprévus, va-et-vient entre logiciels, contenus à adapter, documents à lire.",
        output: "Une liste de tâches candidates",
      },
      {
        time: "0:50 – 1:15",
        title: "Niveau d'autonomie",
        text: "Pour chaque idée, on décide ensemble : règles fixes, IA qui propose, ou agent qui agit sous supervision humaine.",
        output: "Chaque idée classée : faible, moyen ou fort potentiel",
      },
      {
        time: "1:15 – 1:45",
        title: "Cartographie et notation",
        text: "Pour les meilleures idées : le processus actuel étape par étape, le processus cible avec l'agent, les rôles impliqués, puis une note sur 4 critères.",
        output: "2 à 3 scénarios détaillés et notés",
      },
      {
        time: "1:45 – 2:00",
        title: "Priorisation et suite",
        text: "On classe les scénarios selon leur valeur et leur facilité, et on choisit le premier à prototyper sur vos données.",
        output: "Le premier cas d'usage et un plan d'action",
      },
    ],
  },
  agent: {
    eyebrow: "PARTIE 1",
    title: "Un chatbot répond. Un agent agit. Un assistant coordonne.",
    intro:
      "Un agent IA accomplit une tâche précise : il planifie les étapes, utilise vos logiciels et demande une validation humaine quand c'est nécessaire. Un assistant IA réunit plusieurs agents et confie chaque demande au bon.",
    columns: ["Workflow classique", "Chatbot", "Agent IA", "Assistant IA"],
    rows: [
      { label: "Fonctionne avec", values: ["Des règles fixes, définies à l'avance", "Des réponses standard, préparées à l'avance", "Un objectif précis et l'accès à vos logiciels", "Plusieurs agents, chacun sur sa tâche"] },
      { label: "Face à l'imprévu", values: ["S'arrête : il est rigide", "Renvoie vers un conseiller", "Adapte son plan et demande validation si besoin", "Confie la demande à l'agent compétent"] },
      { label: "Ce qu'il fait", values: ["Répète les mêmes étapes, dans le même ordre", "Répond aux questions fréquentes, sans agir", "Accomplit une tâche dans vos logiciels, de A à Z", "Prend en charge un service entier, de bout en bout"] },
      {
        label: "Exemple",
        values: [
          "Envoyer les factures clients le 25 de chaque mois à 9 h",
          "« Quels sont vos horaires d'ouverture ? »",
          "Traiter une réclamation : vérifier la commande, proposer une solution, informer le client",
          "Un assistant service client : un agent pour les commandes, un pour les retours, un pour le conseil produit",
        ],
      },
    ],
    assistant: { label: "Assistant service client", agents: ["Agent commandes", "Agent retours", "Agent conseil produit"] },
    keyMessage: "L'agent fait le travail répétitif, l'humain garde la décision.",
  },
  ideation: {
    eyebrow: "PARTIE 2",
    title: "Quatre questions pour trouver vos cas d'usage.",
    intro: "Chaque participant reçoit ces cartes. Retournez-en une pour voir l'exemple qui l'accompagne.",
    flip: "Voir l'exemple",
    back: "Revenir à la question",
    cards: [
      {
        theme: "Imprévus",
        question: "Quand devez-vous gérer à la main une situation imprévue et ajuster en réfléchissant ?",
        scenarioTitle: "Une facture fournisseur bloquée",
        scenario:
          "Le responsable financier doit vérifier les coordonnées de paiement, les écarts avec le contrat et les validations, puis décider d'escalader ou non, sans retarder les paiements.",
      },
      {
        theme: "Entre deux logiciels",
        question: "Quand devez-vous faire le lien à la main entre plusieurs logiciels ou services ?",
        scenarioTitle: "Une livraison en retard",
        scenario:
          "Le responsable logistique met à jour le suivi, écrit au client, décale le planning et prévient l'entrepôt, en passant d'un outil à l'autre.",
      },
      {
        theme: "Contenus à adapter",
        question: "Quand devez-vous créer ou adapter un contenu à la main selon la situation ?",
        scenarioTitle: "Une formation d'intégration",
        scenario:
          "Le responsable RH relit chaque jour les profils des nouvelles recrues et ajuste à la main leur parcours de formation. C'est lent et source d'erreurs.",
      },
      {
        theme: "Documents à lire",
        question: "Quand devez-vous lire beaucoup de documents non structurés pour décider de la suite ?",
        scenarioTitle: "Des centaines d'e-mails de réclamation",
        scenario:
          "L'équipe lit chaque e-mail, en extrait les informations utiles et les ressaisit dans un format structuré. Le traitement prend des jours.",
      },
    ],
  },
  autonomy: {
    eyebrow: "PARTIE 3",
    title: "Quel niveau d'autonomie pour chaque idée ?",
    intro: "Toutes les tâches n'ont pas besoin d'un agent. On choisit le bon niveau, ni plus ni moins.",
    examplesLabel: "Exemples",
    levels: [
      {
        level: "Faible",
        title: "Le système suit des règles fixes",
        analogy: "Comme une caisse automatique : elle suit toujours les mêmes étapes et s'arrête si quelque chose change.",
        question: "Votre processus suit-il toujours les mêmes étapes, selon des règles connues ?",
        examples: ["Rapprocher factures et paiements", "Saisie et contrôle de données", "Router des tickets par catégorie"],
      },
      {
        level: "Moyen",
        title: "L'IA propose, l'humain décide",
        analogy: "Comme un GPS : il analyse le trafic et propose un détour, mais c'est vous qui choisissez la route.",
        question: "Votre processus gagnerait-il à recevoir des suggestions, tout en gardant la décision ?",
        examples: ["Analyser les avis clients", "Prioriser les prospects", "Proposer un réassort de stock"],
      },
      {
        level: "Fort",
        title: "L'agent décide et agit, sous supervision",
        analogy: "Comme un taxi autonome : il choisit l'itinéraire et s'adapte au trafic pendant que vous voyagez.",
        question: "Votre processus change-t-il souvent et demande-t-il de raisonner pour avancer ?",
        examples: ["Répondre aux clients 24h/24", "Optimiser une campagne en continu", "Bloquer une transaction suspecte"],
      },
    ],
  },
  scoring: {
    eyebrow: "PARTIE 4",
    title: "Notez un scénario sur 4 critères.",
    intro: "C'est la grille utilisée en atelier. Déplacez les curseurs pour voir le verdict.",
    scenarioLabel: "Scénario",
    scenarioExample: "Traiter les réclamations clients",
    criteria: [
      { label: "Complexité et variabilité du processus", low: "Très simple", high: "Très complexe" },
      { label: "Décisions : règles ou jugement ?", low: "Règles claires", high: "Jugement humain" },
      { label: "Interaction avec vos logiciels", low: "Lecture seule", high: "Lire, écrire, exécuter" },
      { label: "Valeur pour l'entreprise", low: "Minime", high: "Décisive" },
    ],
    potentialLabel: "Potentiel agentique",
    valueLabel: "Valeur",
    verdicts: {
      priority: "Candidat prioritaire : un agent IA, avec validation humaine sur les actions sensibles.",
      assist: "Bon candidat pour une IA qui propose et un humain qui valide.",
      rules: "Un workflow classique suffit : inutile d'ajouter un agent.",
      later: "Gain limité pour l'instant : à garder pour plus tard.",
    },
  },
  canvas: {
    eyebrow: "LE CANEVAS",
    title: "Avant et après l'agent, étape par étape.",
    intro: "Pour chaque scénario retenu, l'équipe décrit le processus actuel, puis le processus cible avec l'agent et les rôles concernés.",
    asIs: "Aujourd'hui",
    toBe: "Avec l'agent",
    roles: "Rôles impliqués",
    example: {
      asIs: [
        "Le client envoie une réclamation par e-mail",
        "Un conseiller cherche la commande dans l'ERP",
        "Il vérifie la livraison chez le transporteur",
        "Il rédige une réponse et attend la validation",
      ],
      toBe: [
        "L'agent lit l'e-mail et retrouve la commande",
        "Il vérifie la livraison et propose une solution",
        "Il demande la validation si un remboursement est en jeu",
        "Il répond au client et met à jour le dossier",
      ],
      roles: ["Service client", "Responsable des remboursements"],
    },
  },
  deliverables: {
    eyebrow: "À LA FIN DE L'ATELIER",
    title: "Vous repartez avec :",
    items: [
      { title: "Une liste de cas d'usage", text: "Les tâches repérées par vos équipes, classées par niveau d'autonomie." },
      { title: "2 à 3 scénarios détaillés", text: "Processus actuel, processus cible, rôles et note sur 4 critères." },
      { title: "Une priorisation", text: "Les scénarios classés selon leur valeur et leur facilité." },
      { title: "Un plan d'action", text: "Le premier cas à prototyper sur vos données, et les étapes pour y arriver." },
    ],
  },
  after: {
    title: "Et après l'atelier ?",
    text: "Nous construisons les solutions avec vos équipes, sur l'outil de votre choix, puis nous mesurons le temps gagné.",
    tools: ["n8n", "Power Automate", "SAP Joule"],
  },
  credit: "Méthode adaptée des outils de design thinking publics de SAP AppHaus.",
  cta: { title: "Prêt à trouver votre premier cas d'usage ?", button: "Réserver mon atelier" },
  method: {
    eyebrow: "NOTRE MÉTHODE",
    title: "De votre demande à un agent fiable",
    intro: "Chaque agent suit le même chemin. Rien n'est une boîte noire.",
    requestLabel: "Votre demande, en langage naturel",
    request: "« Les factures reçues par email doivent arriver dans notre ERP. Au-delà d'un certain montant, la direction financière valide. »",
    prdTitle: "Cahier des charges (PRD) · Agent factures",
    prdRows: [
      { label: "Problème", value: "Factures saisies à la main dans l'ERP" },
      { label: "Utilisateurs", value: "Comptabilité, direction financière" },
      { label: "Règles", value: "Validation de la direction au-delà d'un seuil" },
      { label: "Critère de réussite", value: "Chaque facture contrôlée avant envoi" },
    ],
    prdBadge: "Validé avec vos équipes",
    steps: [
      { title: "Votre demande", text: "Vous décrivez le besoin en langage naturel : le problème, qui est concerné, ce qui doit changer." },
      { title: "Le cahier des charges (PRD)", text: "On le traduit en document de cadrage : problème, utilisateurs, règles, critères de réussite. Vos équipes le valident avec nous." },
      { title: "La conception", text: "Architecture, connexions à vos logiciels, règles de sécurité." },
      { title: "La construction", text: "L'agent est construit à partir du cahier des charges, et reste lisible." },
      { title: "Les tests", text: "Chaque comportement est vérifié contre les critères de réussite, puis ajusté." },
      { title: "La mise en service", text: "Déploiement, suivi de chaque action, un responsable nommé chez vous." },
    ],
  },
}

const en: WorkshopCopy = {
  hero: {
    eyebrow: "AI AGENTS DISCOVERY WORKSHOP",
    title: "2 hours to find where an AI agent will save your teams time.",
    intro:
      "A structured workshop with a proven method: your teams leave with scored, prioritized use cases ready to prototype.",
    facts: ["2 hours", "With your teams", "On site or online", "Proven method"],
    cta: "Book a workshop",
    programme: "See the programme",
  },
  agenda: {
    eyebrow: "PROGRAMME",
    title: "The session, minute by minute.",
    outputLabel: "What you get",
    steps: [
      {
        time: "0:00 – 0:20",
        title: "What is an AI agent?",
        text: "The 4 capabilities of an agent, how it differs from a chatbot, an AI assistant or a rule-based workflow, and concrete examples by department.",
        output: "A shared vocabulary for the whole team",
      },
      {
        time: "0:20 – 0:50",
        title: "Ideation with the cards",
        text: "Four questions guide your teams to the tasks that cost them the most time: surprises, switching between tools, content to adapt, documents to read.",
        output: "A list of candidate tasks",
      },
      {
        time: "0:50 – 1:15",
        title: "Level of autonomy",
        text: "For each idea we decide together: fixed rules, AI that suggests, or an agent that acts under human supervision.",
        output: "Each idea rated low, medium or high potential",
      },
      {
        time: "1:15 – 1:45",
        title: "Mapping and scoring",
        text: "For the best ideas: today's process step by step, the target process with the agent, the roles involved, then a score on 4 criteria.",
        output: "2 to 3 detailed, scored scenarios",
      },
      {
        time: "1:45 – 2:00",
        title: "Prioritization and next steps",
        text: "We rank the scenarios by value and ease, and choose the first one to prototype on your data.",
        output: "The first use case and an action plan",
      },
    ],
  },
  agent: {
    eyebrow: "PART 1",
    title: "A chatbot answers. An agent acts. An assistant coordinates.",
    intro:
      "An AI agent completes a specific task: it plans the steps, uses your software and asks a human to approve when needed. An AI assistant brings several agents together and hands each request to the right one.",
    columns: ["Rule-based workflow", "Chatbot", "AI agent", "AI assistant"],
    rows: [
      { label: "Works with", values: ["Fixed rules, set in advance", "Standard answers, prepared in advance", "A specific goal and access to your software", "Several agents, each on its own task"] },
      { label: "When something unexpected happens", values: ["Stops: it is rigid", "Hands over to a human advisor", "Adapts its plan and asks for approval when needed", "Hands the request to the right agent"] },
      { label: "What it does", values: ["Repeats the same steps, in the same order", "Answers frequent questions, without acting", "Completes a task in your software, start to finish", "Runs a whole service, end to end"] },
      {
        label: "Example",
        values: [
          "Send customer invoices on the 25th of each month at 9 am",
          "“What are your opening hours?”",
          "Handle a complaint: check the order, offer a solution, inform the customer",
          "A customer service assistant: one agent for orders, one for returns, one for product advice",
        ],
      },
    ],
    assistant: { label: "Customer service assistant", agents: ["Orders agent", "Returns agent", "Product advice agent"] },
    keyMessage: "The agent does the repetitive work; the human keeps the decision.",
  },
  ideation: {
    eyebrow: "PART 2",
    title: "Four questions to find your use cases.",
    intro: "Every participant gets these cards. Flip one to see its example.",
    flip: "See the example",
    back: "Back to the question",
    cards: [
      {
        theme: "Surprises",
        question: "When do you have to handle an unexpected situation by hand and adjust by reasoning?",
        scenarioTitle: "A blocked supplier invoice",
        scenario:
          "The finance manager checks payment details, contract discrepancies and approvals, then decides whether to escalate, without delaying payments.",
      },
      {
        theme: "Between systems",
        question: "When do you have to bridge several systems or departments by hand?",
        scenarioTitle: "A delayed shipment",
        scenario:
          "The logistics manager updates tracking, emails the customer, reschedules deliveries and warns the warehouse, switching from one tool to another.",
      },
      {
        theme: "Content to adapt",
        question: "When do you have to create or adapt content by hand as the situation changes?",
        scenarioTitle: "Onboarding training",
        scenario:
          "The HR manager reviews new hires' profiles every day and adjusts their learning paths by hand. It's slow and error-prone.",
      },
      {
        theme: "Documents to read",
        question: "When do you have to read lots of unstructured documents to decide what to do next?",
        scenarioTitle: "Hundreds of complaint emails",
        scenario:
          "The team reads every email, extracts the useful details and retypes them into a structured format. Processing takes days.",
      },
    ],
  },
  autonomy: {
    eyebrow: "PART 3",
    title: "What level of autonomy for each idea?",
    intro: "Not every task needs an agent. We pick the right level, no more and no less.",
    examplesLabel: "Examples",
    levels: [
      {
        level: "Low",
        title: "The system follows fixed rules",
        analogy: "Like a self-checkout: it always follows the same steps and stops if anything changes.",
        question: "Does your process always follow the same steps, based on known rules?",
        examples: ["Matching invoices to payments", "Data entry and validation", "Routing tickets by category"],
      },
      {
        level: "Medium",
        title: "AI suggests, the human decides",
        analogy: "Like a GPS: it checks traffic and suggests a detour, but you choose the route.",
        question: "Would your process benefit from suggestions while you keep the decision?",
        examples: ["Analysing customer reviews", "Prioritizing sales leads", "Suggesting stock replenishment"],
      },
      {
        level: "High",
        title: "The agent decides and acts, under supervision",
        analogy: "Like a self-driving taxi: it picks the route and adapts to traffic while you ride.",
        question: "Does your process change often and require reasoning to move forward?",
        examples: ["Answering customers 24/7", "Optimizing a campaign continuously", "Blocking a suspicious transaction"],
      },
    ],
  },
  scoring: {
    eyebrow: "PART 4",
    title: "Score a scenario on 4 criteria.",
    intro: "This is the grid we use in the workshop. Move the sliders to see the verdict.",
    scenarioLabel: "Scenario",
    scenarioExample: "Handling customer complaints",
    criteria: [
      { label: "Process complexity and variability", low: "Very simple", high: "Very complex" },
      { label: "Decisions: rules or judgement?", low: "Clear rules", high: "Human judgement" },
      { label: "Interaction with your software", low: "Read only", high: "Read, write, execute" },
      { label: "Business value", low: "Minimal", high: "Game changer" },
    ],
    potentialLabel: "Agentic potential",
    valueLabel: "Value",
    verdicts: {
      priority: "Top candidate: an AI agent, with human approval on sensitive actions.",
      assist: "Good candidate for AI that suggests and a human who approves.",
      rules: "A rule-based workflow is enough: no need for an agent.",
      later: "Limited gain for now: keep it for later.",
    },
  },
  canvas: {
    eyebrow: "THE CANVAS",
    title: "Before and after the agent, step by step.",
    intro: "For each selected scenario, the team describes today's process, then the target process with the agent and the roles involved.",
    asIs: "Today",
    toBe: "With the agent",
    roles: "Roles involved",
    example: {
      asIs: [
        "The customer emails a complaint",
        "An advisor looks up the order in the ERP",
        "They check the delivery with the carrier",
        "They write a reply and wait for approval",
      ],
      toBe: [
        "The agent reads the email and finds the order",
        "It checks the delivery and proposes a solution",
        "It asks for approval if a refund is involved",
        "It replies to the customer and updates the file",
      ],
      roles: ["Customer service", "Refunds manager"],
    },
  },
  deliverables: {
    eyebrow: "AT THE END OF THE WORKSHOP",
    title: "You leave with:",
    items: [
      { title: "A list of use cases", text: "The tasks your teams identified, rated by level of autonomy." },
      { title: "2 to 3 detailed scenarios", text: "Today's process, target process, roles and a score on 4 criteria." },
      { title: "A prioritization", text: "Scenarios ranked by value and ease." },
      { title: "An action plan", text: "The first case to prototype on your data, and the steps to get there." },
    ],
  },
  after: {
    title: "What happens after the workshop?",
    text: "We build the solutions with your teams, on the tool of your choice, then measure the time saved.",
    tools: ["n8n", "Power Automate", "SAP Joule"],
  },
  credit: "Method adapted from SAP AppHaus' public design-thinking toolkit.",
  cta: { title: "Ready to find your first use case?", button: "Book my workshop" },
  method: {
    eyebrow: "OUR METHOD",
    title: "From your request to a reliable agent",
    intro: "Every agent follows the same path. Nothing is a black box.",
    requestLabel: "Your request, in natural language",
    request: "“Invoices received by email should land in our ERP. Above a certain amount, the finance department approves.”",
    prdTitle: "Product Requirements Document (PRD) · Invoice agent",
    prdRows: [
      { label: "Problem", value: "Invoices typed into the ERP by hand" },
      { label: "Users", value: "Accounting, finance department" },
      { label: "Rules", value: "Management approval above a threshold" },
      { label: "Success criteria", value: "Every invoice checked before it is sent" },
    ],
    prdBadge: "Approved with your teams",
    steps: [
      { title: "Your request", text: "You describe the need in natural language: the problem, who is involved, what should change." },
      { title: "The requirements document (PRD)", text: "We turn it into a scoping document: problem, users, rules, success criteria. Your teams approve it with us." },
      { title: "The design", text: "Architecture, connections to your software, security rules." },
      { title: "The build", text: "The agent is built from the requirements document, and stays readable." },
      { title: "The tests", text: "Every behaviour is checked against the success criteria, then adjusted." },
      { title: "Going live", text: "Deployment, every action tracked, a named owner on your side." },
    ],
  },
}

const ar: WorkshopCopy = {
  hero: {
    eyebrow: "ورشة استكشاف وكلاء الذكاء الاصطناعي",
    title: "ساعتان لمعرفة أين سيوفر وكيل ذكاء اصطناعي الوقت لفرقك.",
    intro: "ورشة منظمة بمنهجية مجربة: تغادر فرقك بحالات استخدام مقيّمة ومرتبة وجاهزة للنموذج الأولي.",
    facts: ["ساعتان", "مع فرقك", "حضوريا أو عن بعد", "منهجية مجربة"],
    cta: "احجز ورشة",
    programme: "اطلع على البرنامج",
  },
  agenda: {
    eyebrow: "البرنامج",
    title: "سير الورشة، دقيقة بدقيقة.",
    outputLabel: "ما تحصل عليه",
    steps: [
      {
        time: "0:00 – 0:20",
        title: "ما هو وكيل الذكاء الاصطناعي؟",
        text: "القدرات الأربع للوكيل، والفرق بينه وبين روبوت المحادثة والمساعد الذكي وسير العمل الكلاسيكي، وأمثلة ملموسة حسب كل قسم.",
        output: "لغة مشتركة لكل الفريق",
      },
      {
        time: "0:20 – 0:50",
        title: "توليد الأفكار بالبطاقات",
        text: "أربعة أسئلة توجه فرقك نحو المهام التي تضيع فيها أكبر وقت: المفاجآت، التنقل بين البرامج، المحتوى الذي يجب تكييفه، والوثائق التي يجب قراءتها.",
        output: "قائمة بالمهام المرشحة",
      },
      {
        time: "0:50 – 1:15",
        title: "مستوى الاستقلالية",
        text: "لكل فكرة نقرر معا: قواعد ثابتة، أو ذكاء اصطناعي يقترح، أو وكيل يتصرف تحت إشراف بشري.",
        output: "كل فكرة مصنفة: إمكانات ضعيفة أو متوسطة أو قوية",
      },
      {
        time: "1:15 – 1:45",
        title: "رسم الخريطة والتقييم",
        text: "لأفضل الأفكار: العملية الحالية خطوة بخطوة، والعملية المستهدفة مع الوكيل، والأدوار المعنية، ثم تقييم على 4 معايير.",
        output: "من 2 إلى 3 سيناريوهات مفصلة ومقيّمة",
      },
      {
        time: "1:45 – 2:00",
        title: "ترتيب الأولويات والخطوات التالية",
        text: "نرتب السيناريوهات حسب قيمتها وسهولتها، ونختار الأول لبناء نموذج أولي على بياناتك.",
        output: "أول حالة استخدام وخطة عمل",
      },
    ],
  },
  agent: {
    eyebrow: "الجزء 1",
    title: "روبوت المحادثة يجيب. الوكيل يتصرف. المساعد ينسق.",
    intro:
      "ينجز وكيل الذكاء الاصطناعي مهمة محددة: يخطط للخطوات، ويستخدم برامجك، ويطلب موافقة بشرية عند الحاجة. أما المساعد الذكي فيجمع عدة وكلاء ويوجه كل طلب إلى الوكيل المناسب.",
    columns: ["سير عمل كلاسيكي", "روبوت محادثة", "وكيل ذكاء اصطناعي", "مساعد ذكي"],
    rows: [
      { label: "يعمل بـ", values: ["قواعد ثابتة محددة مسبقا", "أجوبة موحدة معدة مسبقا", "هدف محدد وولوج إلى برامجك", "عدة وكلاء، لكل منهم مهمته"] },
      { label: "أمام غير المتوقع", values: ["يتوقف: إنه جامد", "يحيل إلى مستشار بشري", "يعدل خطته ويطلب الموافقة عند الحاجة", "يسند الطلب إلى الوكيل المختص"] },
      { label: "ماذا يفعل", values: ["يكرر نفس الخطوات بنفس الترتيب", "يجيب عن الأسئلة المتكررة دون أن يتصرف", "ينجز مهمة داخل برامجك من البداية إلى النهاية", "يتكفل بخدمة كاملة من البداية إلى النهاية"] },
      {
        label: "مثال",
        values: [
          "إرسال فواتير العملاء يوم 25 من كل شهر على الساعة 9 صباحا",
          "« ما هي أوقات العمل؟ »",
          "معالجة شكاية: التحقق من الطلبية، اقتراح حل، إخبار العميل",
          "مساعد لخدمة العملاء: وكيل للطلبيات، وآخر للإرجاع، وثالث لنصائح المنتجات",
        ],
      },
    ],
    assistant: { label: "مساعد خدمة العملاء", agents: ["وكيل الطلبيات", "وكيل الإرجاع", "وكيل نصائح المنتجات"] },
    keyMessage: "الوكيل يقوم بالعمل المتكرر، والإنسان يحتفظ بالقرار.",
  },
  ideation: {
    eyebrow: "الجزء 2",
    title: "أربعة أسئلة لإيجاد حالات الاستخدام.",
    intro: "يتلقى كل مشارك هذه البطاقات. اقلب بطاقة لترى المثال المرافق لها.",
    flip: "شاهد المثال",
    back: "العودة إلى السؤال",
    cards: [
      {
        theme: "المفاجآت",
        question: "متى تضطر إلى معالجة وضعية غير متوقعة يدويا والتعديل بالتفكير؟",
        scenarioTitle: "فاتورة مورد عالقة",
        scenario: "يتحقق المسؤول المالي من بيانات الدفع والفروقات مع العقد والموافقات، ثم يقرر هل يصعّد الأمر، دون تأخير المدفوعات.",
      },
      {
        theme: "بين البرامج",
        question: "متى تضطر إلى الربط يدويا بين عدة برامج أو مصالح؟",
        scenarioTitle: "شحنة متأخرة",
        scenario: "يحدّث مسؤول اللوجستيك التتبع، ويراسل العميل، ويعدّل جدول التسليم، ويخبر المستودع، متنقلا من أداة إلى أخرى.",
      },
      {
        theme: "محتوى يجب تكييفه",
        question: "متى تضطر إلى إنشاء محتوى أو تكييفه يدويا حسب الوضعية؟",
        scenarioTitle: "تكوين الموظفين الجدد",
        scenario: "يراجع مسؤول الموارد البشرية كل يوم ملفات الموظفين الجدد ويعدّل مسارات تكوينهم يدويا. عمل بطيء ومعرض للأخطاء.",
      },
      {
        theme: "وثائق يجب قراءتها",
        question: "متى تضطر إلى قراءة الكثير من الوثائق غير المنظمة لتقرر الخطوة التالية؟",
        scenarioTitle: "مئات رسائل الشكايات",
        scenario: "يقرأ الفريق كل رسالة، ويستخرج المعلومات المفيدة، ويعيد إدخالها في صيغة منظمة. تستغرق المعالجة أياما.",
      },
    ],
  },
  autonomy: {
    eyebrow: "الجزء 3",
    title: "أي مستوى من الاستقلالية لكل فكرة؟",
    intro: "ليست كل المهام بحاجة إلى وكيل. نختار المستوى المناسب، لا أكثر ولا أقل.",
    examplesLabel: "أمثلة",
    levels: [
      {
        level: "ضعيف",
        title: "النظام يتبع قواعد ثابتة",
        analogy: "مثل صندوق الدفع الذاتي: يتبع دائما نفس الخطوات ويتوقف إذا تغير شيء.",
        question: "هل تتبع عمليتك دائما نفس الخطوات، حسب قواعد معروفة؟",
        examples: ["مطابقة الفواتير والمدفوعات", "إدخال البيانات ومراقبتها", "توجيه الطلبات حسب الفئة"],
      },
      {
        level: "متوسط",
        title: "الذكاء الاصطناعي يقترح، والإنسان يقرر",
        analogy: "مثل نظام GPS: يحلل حركة المرور ويقترح طريقا بديلا، لكنك أنت من يختار.",
        question: "هل ستستفيد عمليتك من اقتراحات مع احتفاظك بالقرار؟",
        examples: ["تحليل آراء العملاء", "ترتيب أولويات العملاء المحتملين", "اقتراح إعادة تموين المخزون"],
      },
      {
        level: "قوي",
        title: "الوكيل يقرر ويتصرف، تحت الإشراف",
        analogy: "مثل سيارة أجرة ذاتية القيادة: تختار الطريق وتتكيف مع حركة المرور بينما أنت مسافر.",
        question: "هل تتغير عمليتك كثيرا وتتطلب التفكير للتقدم؟",
        examples: ["الرد على العملاء على مدار الساعة", "تحسين حملة باستمرار", "إيقاف معاملة مشبوهة"],
      },
    ],
  },
  scoring: {
    eyebrow: "الجزء 4",
    title: "قيّم سيناريو على 4 معايير.",
    intro: "هذه هي الشبكة المستعملة في الورشة. حرك المؤشرات لترى النتيجة.",
    scenarioLabel: "السيناريو",
    scenarioExample: "معالجة شكايات العملاء",
    criteria: [
      { label: "تعقيد العملية وتغيرها", low: "بسيطة جدا", high: "معقدة جدا" },
      { label: "القرارات: قواعد أم تقدير؟", low: "قواعد واضحة", high: "تقدير بشري" },
      { label: "التفاعل مع برامجك", low: "قراءة فقط", high: "قراءة وكتابة وتنفيذ" },
      { label: "القيمة بالنسبة للمقاولة", low: "ضئيلة", high: "حاسمة" },
    ],
    potentialLabel: "إمكانات الوكيل",
    valueLabel: "القيمة",
    verdicts: {
      priority: "مرشح ذو أولوية: وكيل ذكاء اصطناعي، مع موافقة بشرية على الإجراءات الحساسة.",
      assist: "مرشح جيد لذكاء اصطناعي يقترح وإنسان يصادق.",
      rules: "سير العمل الكلاسيكي يكفي: لا حاجة إلى وكيل.",
      later: "فائدة محدودة حاليا: تُترك لوقت لاحق.",
    },
  },
  canvas: {
    eyebrow: "اللوحة",
    title: "قبل الوكيل وبعده، خطوة بخطوة.",
    intro: "لكل سيناريو مختار، يصف الفريق العملية الحالية، ثم العملية المستهدفة مع الوكيل والأدوار المعنية.",
    asIs: "اليوم",
    toBe: "مع الوكيل",
    roles: "الأدوار المعنية",
    example: {
      asIs: ["يرسل العميل شكاية عبر البريد", "يبحث مستشار عن الطلب في ERP", "يتحقق من التسليم لدى الناقل", "يكتب ردا وينتظر الموافقة"],
      toBe: ["يقرأ الوكيل البريد ويجد الطلب", "يتحقق من التسليم ويقترح حلا", "يطلب الموافقة إذا تعلق الأمر باسترداد", "يرد على العميل ويحدّث الملف"],
      roles: ["خدمة العملاء", "مسؤول الاسترداد"],
    },
  },
  deliverables: {
    eyebrow: "في نهاية الورشة",
    title: "تغادر ومعك:",
    items: [
      { title: "قائمة بحالات الاستخدام", text: "المهام التي حددتها فرقك، مصنفة حسب مستوى الاستقلالية." },
      { title: "من 2 إلى 3 سيناريوهات مفصلة", text: "العملية الحالية والمستهدفة والأدوار وتقييم على 4 معايير." },
      { title: "ترتيب الأولويات", text: "السيناريوهات مرتبة حسب قيمتها وسهولتها." },
      { title: "خطة عمل", text: "أول حالة لبناء نموذج أولي على بياناتك، والخطوات للوصول إليها." },
    ],
  },
  after: {
    title: "وماذا بعد الورشة؟",
    text: "نبني الحلول مع فرقك على الأداة التي تختارها، ثم نقيس الوقت الذي تم توفيره.",
    tools: ["n8n", "Power Automate", "SAP Joule"],
  },
  credit: "منهجية مقتبسة من أدوات التفكير التصميمي العمومية لـ SAP AppHaus.",
  cta: { title: "مستعد لإيجاد أول حالة استخدام؟", button: "احجز ورشتي" },
  method: {
    eyebrow: "منهجيتنا",
    title: "من طلبك إلى وكيل موثوق",
    intro: "كل وكيل يمر بنفس المسار. لا شيء صندوق أسود.",
    requestLabel: "طلبك، بلغة طبيعية",
    request: "« يجب أن تصل الفواتير الواردة عبر البريد إلى نظام ERP. وفوق مبلغ معين، تصادق عليها الإدارة المالية. »",
    prdTitle: "دفتر التحملات (PRD) · وكيل الفواتير",
    prdRows: [
      { label: "المشكلة", value: "فواتير تُدخل يدويا في نظام ERP" },
      { label: "المستخدمون", value: "المحاسبة، الإدارة المالية" },
      { label: "القواعد", value: "مصادقة الإدارة فوق سقف معين" },
      { label: "معيار النجاح", value: "مراقبة كل فاتورة قبل إرسالها" },
    ],
    prdBadge: "مُصادق عليه مع فرقك",
    steps: [
      { title: "طلبك", text: "تصف الحاجة بلغة طبيعية: المشكلة، من المعني، وما الذي يجب أن يتغير." },
      { title: "دفتر التحملات (PRD)", text: "نحوله إلى وثيقة تأطير: المشكلة، المستخدمون، القواعد، معايير النجاح. تصادق عليها فرقك معنا." },
      { title: "التصميم", text: "البنية، الربط ببرامجك، قواعد الأمان." },
      { title: "البناء", text: "يُبنى الوكيل انطلاقا من دفتر التحملات، ويبقى واضحا." },
      { title: "الاختبارات", text: "يُتحقق من كل سلوك وفق معايير النجاح، ثم يُعدَّل." },
      { title: "التشغيل", text: "النشر، تتبع كل إجراء، ومسؤول مُعيَّن لديكم." },
    ],
  },
}

export const workshopContent: Record<Language, WorkshopCopy> = { fr, en, ar }
