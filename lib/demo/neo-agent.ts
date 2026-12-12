/**
 * Rule-based simulation of the CTL customer-service agent, for the website demo.
 * No AI model is called: intents are matched with keywords in French, English,
 * Arabic and Moroccan Darija, and answers come from the fictional store below.
 */

export type CustomerLang = "fr" | "en" | "ar" | "darija"

export type Intent =
  | "greeting"
  | "thanks"
  | "order"
  | "delivery"
  | "payment"
  | "returns"
  | "product"
  | "price"
  | "hours"
  | "sav"
  | "human"
  | "fallback"

export interface ToolCall {
  name: string
  args: string
  result: string
}

export interface AgentTurn {
  lang: CustomerLang
  intent: Intent
  reply: string
  tools: ToolCall[]
  handoff: boolean
  /** Product cards shown under the reply (fictional catalogue and links). */
  products?: ProductCard[]
}

export interface ProductCard {
  name: string
  price: string
  url: string
  category: "mattress" | "fridge" | "washer"
  recommended: boolean
}

export interface AgentState {
  awaiting: "order" | "return" | "product" | null
  category?: string
}

export const initialAgentState: AgentState = { awaiting: null }

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, " ")

/** Prefix match for stems; words of 3 letters or fewer must match whole. */
const has = (text: string, words: string[], whole = false) =>
  words.some((w) => {
    if (/^[\u0600-\u06FF]/.test(w)) return text.includes(w)
    const word = w.trim()
    const end = whole || word.length <= 3 ? "(?=$|[^a-z0-9])" : ""
    return new RegExp(`(^|[^a-z0-9])${word}${end}`).test(text)
  })

export function detectLanguage(raw: string): CustomerLang {
  if (/[؀-ۿ]/.test(raw)) return "ar"
  const t = normalize(raw)
  if (
    /[a-z][2379][a-z]/.test(t) ||
    has(t, [
      "wach", "wash", "chno", "shno", "bghit", "bghina", "kifach", "kifash", "fin ", "feen", "chhal", "ch7al", "wakha",
      "safi", "dyal", "dial", "afak", "labas", "mzyan", "kayn", "kain", "bzaf", "lyoum", "ghadi", "daba", "tawsil",
      "salam", "khoya", "khti", "nkhles", "nkhless", "kridi", "flous", "fiha", "wsel", "ma wselch", "nrje", "imta",
      "wslni", "wslat", "khasr", "bghach", "ydkhl", "ydkhlo", "lfrigo", "lcommande", "ghir", "walo", "machi", "kolchi",
      "hna", "zwin", "khayb", "mzyana", "bezzaf", "lmagasin", "dkhlo", "sme7", "nta", "nti",
    ], true)
  )
    return "darija"
  if (
    has(t, [
      "the", "what", "how", "when", "where", "do you", "can i", "my ", "order", "delivery", "hello", "hi ", "hey",
      "thanks", "thank", "price", "return", "refund", "shipping", "pay", "open", "human", "someone", "fridge", "mattress",
      "is", "are", "you", "your", "want", "need", "please",
      "and", "but", "with", "was", "not", "very", "good", "great", "bad", "staff", "friendly", "waited", "nobody",
      "helped", "expensive", "recommended", "products", "small", "fast", "slow", "too",
    ], true)
  )
    return "en"
  return "fr"
}

const keywords: Record<Exclude<Intent, "fallback">, string[]> = {
  sav: [
    "garantie", "panne", "ne marche plus", "ne fonctionne plus", "ne refroidit", "ne chauffe", "ne demarre", "repar",
    "technicien", "sav", "apres-vente", "apres vente", "warranty", "broken", "not working", "stopped working", "repair",
    "tkhser", "tkhsrat", "khasra", "ma khdamach", "ma bqatch khdama", "ضمان", "عطل", "معطل", "إصلاح", "اصلاح", "تقني",
  ],
  human: [
    "conseiller", "humain", "quelqu un", "reclamation", "plainte", "probleme", "pas content", "inadmissible",
    "human", "someone", "complaint", "problem", "manager", "angry", "agent humain",
    "chi wa7ed", "chi wahed", "mouchkil", "machakil", "m9alkh", "mklkh",
    "مشكل", "مشكلة", "شكاية", "مستشار", "شخص",
  ],
  order: [
    "commande", "suivi", "colis", "cmd", "ou en est", "order", "track", "parcel", "package",
    "talab", "tlabt", "lcommande", "colis dyali", "wsel", "ma wselch",
    "طلب", "طلبية", "الطلبية", "الطرد", "تتبع",
  ],
  returns: [
    "retour", "rembours", "echange", "echanger", "retourner", "return", "refund", "exchange",
    "rje3", "nrje3", "nrja", "beddel", "nbeddel", "استرجاع", "إرجاع", "ارجاع", "تبديل", "استبدال",
  ],
  payment: [
    "paiement", "payer", "paye", "carte", "credit", "cash", "espece", "facilite", "mensualit", "plusieurs fois",
    "pay", "card", "installment", "kridi", "nkhles", "nkhless", "khlas", "flous", "lkarta",
    "الدفع", "أدفع", "ادفع", "بطاقة", "تقسيط", "كريدي",
  ],
  delivery: [
    "livraison", "livrer", "livre", "delai", "expedition", "expedie", "deliver", "shipping", "ship",
    "tawsil", "twsil", "yowsal", "ywsal", "yousal", "توصيل", "التوصيل", "شحن", "يوصل",
  ],
  price: ["prix", "combien", "tarif", "cout", "price", "cost", "how much", "chhal", "ch7al", "taman", "ثمن", "سعر", "بكم", "شحال"],
  product: [
    "conseil", "recommand", "choisir", "matelas", "frigo", "refrigerateur", "machine a laver", "lave linge", "taille",
    "budget", "recommend", "which", "fridge", "mattress", "washing", "nkhtar", "chno nakhod", "tlaja", "ponja",
    "ثلاجة", "فراش", "أنصح", "انصح", "اختيار", "غسالة",
  ],
  hours: [
    "horaire", "ouvert", "adresse", "magasin", "ou etes", "ou se trouve", "hours", "open", "address", "store", "location",
    "fin kaynin", "fin kayn", "wa9t", "mhlol", "متجر", "عنوان", "ساعات", "مفتوح", "المحل",
  ],
  thanks: ["merci", "thanks", "thank", "choukran", "chokran", "shukran", "baraka", "شكرا"],
  greeting: ["bonjour", "bonsoir", "salut", "salam", "hello", "hi", "hey", "labas", "مرحبا", "السلام", "اهلا"],
}

const priority: Exclude<Intent, "fallback">[] = [
  "sav", "human", "order", "returns", "payment", "delivery", "price", "product", "hours", "thanks", "greeting",
]

export function detectIntent(raw: string): Intent {
  const t = normalize(raw)
  if (has(t, keywords.human)) return "human"
  if (has(t, keywords.returns)) return "returns"
  if (/\b(cmd|ord)[- ]?\d{3,}|\b\d{5,}\b(?!\s*(dh|mad|dirham|درهم))/.test(t)) return "order"
  return priority.find((intent) => has(t, keywords[intent])) ?? "fallback"
}

/* ---------------- fictional store data ---------------- */

const catalog = {
  mattress: [
    { name: "Matelas Atlas Confort 140×190", price: 2490 },
    { name: "Matelas Atlas Premium mémoire de forme 160×200", price: 4890 },
    { name: "Matelas Atlas Essentiel 90×190", price: 1290 },
  ],
  fridge: [
    { name: "Réfrigérateur combiné 300 L, A+", price: 4990 },
    { name: "Réfrigérateur double porte 450 L, No Frost", price: 7990 },
    { name: "Réfrigérateur compact 120 L", price: 1990 },
  ],
  washer: [
    { name: "Lave-linge 8 kg, 1 400 tr/min", price: 4290 },
    { name: "Lave-linge 6 kg, 1 000 tr/min", price: 2990 },
    { name: "Lave-linge séchant 10 kg", price: 6990 },
  ],
}

type Category = keyof typeof catalog

function detectCategory(raw: string): Category | null {
  const t = normalize(raw)
  if (has(t, ["matelas", "mattress", "ponja", "lit", "فراش", "سرير"])) return "mattress"
  if (has(t, ["frigo", "refrigerateur", "fridge", "tlaja", "ثلاجة"])) return "fridge"
  if (has(t, ["machine", "lave", "washing", "washer", "machina", "غسالة"])) return "washer"
  return null
}

function detectBudget(raw: string): number | null {
  const m = raw.replace(/\s(?=\d{3}\b)/g, "").match(/(\d{3,6})/)
  return m ? Number(m[1]) : null
}

const fmt = (n: number) => `${n.toLocaleString("fr-FR").replace(/ /g, " ")} DH`

function orderNumber(raw: string) {
  const m = raw.match(/\d{3,}/)
  return m ? `CMD-${m[0]}` : null
}

function orderStatus(id: string) {
  const n = Number(id.replace(/\D/g, "")) % 3
  return n
}

/* ---------------- replies ---------------- */

type Phrases = Record<CustomerLang, string>

const r = {
  greeting: {
    fr: "Bonjour ! Je suis Neo, l'assistant de Maison Atlas. Je peux suivre une commande, vous conseiller un produit, ou répondre sur la livraison, le paiement et les retours.",
    en: "Hello! I'm Neo, Maison Atlas's assistant. I can track an order, recommend a product, or answer questions on delivery, payment and returns.",
    ar: "مرحبا! أنا نيو، مساعد ميزون أطلس. يمكنني تتبع طلبيتك، أو نصحك باختيار منتج، أو الإجابة عن التوصيل والدفع والإرجاع.",
    darija: "Salam! Ana Neo, l'assistant dyal Maison Atlas. N9der ntb3 lik lcommande, nnsa7ek f chi produit, wla njawbek 3la tawsil, lkhlas w rjou3.",
  } as Phrases,
  thanks: {
    fr: "Avec plaisir ! Autre chose pour vous ?",
    en: "You're welcome! Anything else I can do?",
    ar: "بكل سرور! هل هناك شيء آخر؟",
    darija: "Bla jmil! Kayn chi haja khra?",
  } as Phrases,
  askOrder: {
    fr: "Bien sûr. Quel est votre numéro de commande ? (par exemple 48213)",
    en: "Sure. What's your order number? (for example 48213)",
    ar: "بكل تأكيد. ما هو رقم طلبيتك؟ (مثلا 48213)",
    darija: "Wakha. 3tini numéro dyal lcommande afak (b7al 48213).",
  } as Phrases,
  order: [
    {
      fr: (id: string) => `Votre commande ${id} est en préparation dans notre entrepôt. Elle partira demain ; vous recevrez un SMS avec le lien de suivi.`,
      en: (id: string) => `Your order ${id} is being prepared in our warehouse. It ships tomorrow; you'll get a text with the tracking link.`,
      ar: (id: string) => `طلبيتك ${id} قيد التحضير في مستودعنا. ستُشحن غدا، وستتوصل برسالة نصية فيها رابط التتبع.`,
      darija: (id: string) => `Lcommande ${id} kat twjjed f lmagasin. Ghadi tkhrej ghedda, w ghadi yjik SMS fih lien dyal suivi.`,
    },
    {
      fr: (id: string) => `Votre commande ${id} a été expédiée. Le livreur passera jeudi entre 10 h et 14 h.`,
      en: (id: string) => `Your order ${id} has shipped. The courier will come on Thursday between 10 am and 2 pm.`,
      ar: (id: string) => `تم شحن طلبيتك ${id}. سيمر عامل التوصيل يوم الخميس بين العاشرة صباحا والثانية بعد الزوال.`,
      darija: (id: string) => `Lcommande ${id} khrjat. Livreur ghadi ydouz nhar lkhmis bin 10 w 14.`,
    },
    {
      fr: (id: string) => `Votre commande ${id} a été livrée hier à 16 h 20. Un souci avec le produit ? Je peux ouvrir une demande de retour.`,
      en: (id: string) => `Your order ${id} was delivered yesterday at 4:20 pm. Any issue with it? I can open a return request.`,
      ar: (id: string) => `تم تسليم طلبيتك ${id} أمس على الساعة 16:20. هل هناك مشكل في المنتج؟ يمكنني فتح طلب إرجاع.`,
      darija: (id: string) => `Lcommande ${id} wslat lbareh m3a 16:20. Kayn chi mouchkil f produit? N9der n7el lik demande dyal rjou3.`,
    },
  ],
  delivery: {
    fr: "Nous livrons partout au Maroc : 24 à 48 h à Meknès, Fès, Rabat et Casablanca, 48 à 72 h ailleurs. La livraison est offerte dès 1 000 DH d'achat, sinon 39 DH.",
    en: "We deliver all over Morocco: 24 to 48 h in Meknes, Fes, Rabat and Casablanca, 48 to 72 h elsewhere. Free from 1,000 DH, otherwise 39 DH.",
    ar: "نوصل إلى جميع مدن المغرب: من 24 إلى 48 ساعة في مكناس وفاس والرباط والدار البيضاء، ومن 48 إلى 72 ساعة في باقي المدن. التوصيل مجاني ابتداء من 1000 درهم، وإلا فثمنه 39 درهما.",
    darija: "Kanwslo l ga3 lmdon: 24 l 48 sa3a f Meknès, Fès, Rbat w Casa, w 48 l 72 sa3a f lmdon lokhrin. Tawsil fabor men 1000 DH, w ila la 39 DH.",
  } as Phrases,
  payment: {
    fr: "Vous pouvez payer par carte bancaire, à la livraison, ou en 3, 6 ou 12 mensualités pour les achats de plus de 2 000 DH (sous réserve d'acceptation du dossier).",
    en: "You can pay by card, cash on delivery, or in 3, 6 or 12 monthly instalments for purchases over 2,000 DH (subject to approval).",
    ar: "يمكنك الدفع بالبطاقة البنكية، أو عند الاستلام، أو على 3 أو 6 أو 12 شهرا للمشتريات التي تفوق 2000 درهم (بعد قبول الملف).",
    darija: "T9der tkhles b lkarta, f lbab mli twslek, wla b kridi 3la 3, 6 wla 12 chhar ila kan l'achat fo9 2000 DH (ila tqbel dossier).",
  } as Phrases,
  deliveryCity: {
    fr: (city: string, eta: string) => `Oui, nous livrons à ${city}, dans un délai de ${eta}. La livraison est offerte dès 1 000 DH d'achat, sinon 39 DH.`,
    en: (city: string, eta: string) => `Yes, we deliver to ${city}, within ${eta}. Free from 1,000 DH, otherwise 39 DH.`,
    ar: (city: string, eta: string) => `نعم، نوصل إلى ${city} خلال ${eta}. التوصيل مجاني ابتداء من 1000 درهم، وإلا فثمنه 39 درهما.`,
    darija: (city: string, eta: string) => `Ah, kanwslo l ${city} f ${eta}. Tawsil fabor men 1000 DH, w ila la 39 DH.`,
  },
  instalments: {
    fr: "Oui, en 3, 6 ou 12 mensualités pour les achats de plus de 2 000 DH, sous réserve d'acceptation du dossier. Vous pouvez aussi payer par carte ou à la livraison.",
    en: "Yes, in 3, 6 or 12 monthly instalments for purchases over 2,000 DH, subject to approval. You can also pay by card or cash on delivery.",
    ar: "نعم، على 3 أو 6 أو 12 شهرا للمشتريات التي تفوق 2000 درهم، بعد قبول الملف. ويمكنك أيضا الدفع بالبطاقة البنكية أو عند الاستلام.",
    darija: "Ah, b kridi 3la 3, 6 wla 12 chhar ila kan l'achat fo9 2000 DH (ila tqbel dossier). W t9der tkhles b lkarta wla f lbab.",
  } as Phrases,
  returns: {
    fr: "Vous avez 14 jours après la livraison pour retourner un produit dans son emballage. Donnez-moi votre numéro de commande et j'ouvre la demande de retour.",
    en: "You have 14 days after delivery to return a product in its packaging. Give me your order number and I'll open the return request.",
    ar: "لديك 14 يوما بعد التسليم لإرجاع المنتج في غلافه. أعطني رقم الطلبية وسأفتح طلب الإرجاع.",
    darija: "3ndek 14 youm men nhar twslek bach trje3 produit f lcarton dyalo. 3tini numéro dyal lcommande w n7el lik demande dyal rjou3.",
  } as Phrases,
  returnOpened: {
    fr: (id: string) => `C'est fait : la demande de retour ${id} est ouverte. Un livreur passe récupérer le produit sous 72 h, et le remboursement suit la réception.`,
    en: (id: string) => `Done: return request ${id} is open. A courier will pick up the product within 72 h, and the refund follows once we receive it.`,
    ar: (id: string) => `تم فتح طلب الإرجاع ${id}. سيمر عامل التوصيل لاسترجاع المنتج خلال 72 ساعة، ويتم الاسترداد بعد التوصل به.`,
    darija: (id: string) => `Safi, t7elat demande dyal rjou3 ${id}. Livreur ghadi ydouz yakhod produit f 72 sa3a, w flous kayrj3o mli kanwslo b produit.`,
  },
  askProduct: {
    fr: "Avec plaisir. Vous cherchez plutôt un matelas, un réfrigérateur ou un lave-linge ? Et quel est votre budget ?",
    en: "Happy to help. Are you looking for a mattress, a fridge or a washing machine? And what's your budget?",
    ar: "بكل سرور. هل تبحث عن فراش أم ثلاجة أم غسالة؟ وما هي ميزانيتك؟",
    darija: "Mr7ba. Katgelleb 3la ponja, tlaja wla machina dyal sabon? W ch7al l budget dyalek?",
  } as Phrases,
  recommend: {
    fr: (name: string, price: string) => `Je vous conseille le ${name}, à ${price}. Il est en stock à Meknès et livrable sous 48 h. Voici le lien, avec deux autres options :`,
    en: (name: string, price: string) => `I'd recommend the ${name}, at ${price}. It's in stock in Meknes and can be delivered within 48 h. Here's the link, with two other options:`,
    ar: (name: string, price: string) => `أنصحك بـ ${name} بثمن ${price}. متوفر في مكناس ويمكن توصيله خلال 48 ساعة. إليك الرابط، مع خيارين آخرين:`,
    darija: (name: string, price: string) => `Nnsa7ek b ${name}, b ${price}. Kayn f stock f Meknès w kaywsel f 48 sa3a. Ha lien, m3a jouj d les options khrin:`,
  },
  hours: {
    fr: "Notre magasin de Meknès est ouvert du lundi au samedi, de 9 h à 20 h. Le service client en ligne, lui, répond 24 h/24.",
    en: "Our Meknes store is open Monday to Saturday, 9 am to 8 pm. Online customer service answers 24/7.",
    ar: "متجرنا في مكناس مفتوح من الاثنين إلى السبت، من 9 صباحا إلى 8 مساء. أما خدمة العملاء عبر الإنترنت فتجيب 24 ساعة على 24.",
    darija: "Lmagasin dyalna f Meknès m7loul men tnin l sebt, men 9 l 20. W service client online kayjawb 24/24.",
  } as Phrases,
  human: {
    fr: (ticket: string) => `Je comprends votre mécontentement, et je suis désolé. Je vous transfère à un conseiller : le dossier ${ticket} est ouvert en priorité, avec l'historique de notre échange, pour que vous n'ayez rien à répéter. Il vous rappelle dans les 2 heures (9 h – 19 h).`,
    en: (ticket: string) => `I understand your frustration, and I'm sorry. I'm handing you over to an advisor: case ${ticket} is open as a priority, with our conversation attached, so you won't have to repeat anything. They'll call you back within 2 hours (9 am – 7 pm).`,
    ar: (ticket: string) => `أتفهم استياءك، ونعتذر عن ذلك. سأحولك إلى مستشار: فتحت الملف ${ticket} بأولوية، مع سجل محادثتنا، حتى لا تضطر إلى إعادة أي شيء. سيتصل بك خلال ساعتين (من 9 إلى 19).`,
    darija: (ticket: string) => `Fhemtek, w smeh lina. Ghadi n7awlek l conseiller: 7elit dossier ${ticket} b priorité, m3a l'historique dyal hadchi li tkellemna fih, bach ma t3awed walo. Ghadi y3iyet lik f 2 d sa3at (men 9 l 19).`,
  },
  sav: {
    fr: (ticket: string) => `Désolé pour ce souci. Votre appareil est couvert par la garantie de 2 ans. J'ai ouvert la demande d'intervention ${ticket} : un technicien vous appelle sous 24 h pour fixer un rendez-vous à domicile.`,
    en: (ticket: string) => `Sorry about this. Your appliance is covered by the 2-year warranty. I've opened service request ${ticket}: a technician will call you within 24 h to book a home visit.`,
    ar: (ticket: string) => `نعتذر عن هذا المشكل. جهازك مشمول بضمان سنتين. فتحت طلب التدخل ${ticket}: سيتصل بك تقني خلال 24 ساعة لتحديد موعد في المنزل.`,
    darija: (ticket: string) => `Smeh lina 3la had lmouchkil. L'appareil dyalek fih garantie 2 snin. 7elit demande d'intervention ${ticket}: technicien ghadi y3iyet lik f 24 sa3a bach ytfa9 m3ak 3la rendez-vous f dar.`,
  },
  fallback: {
    fr: "Je ne suis pas sûr d'avoir compris. Je peux suivre une commande, conseiller un produit, ou répondre sur la livraison, le paiement et les retours. Sinon, je vous mets en relation avec un conseiller.",
    en: "I'm not sure I understood. I can track an order, recommend a product, or answer on delivery, payment and returns. Otherwise I can connect you with an advisor.",
    ar: "لست متأكدا أنني فهمت. يمكنني تتبع طلبية، أو نصحك بمنتج، أو الإجابة عن التوصيل والدفع والإرجاع. وإلا سأحولك إلى مستشار.",
    darija: "Ma fhmtch mzyan. N9der ntb3 lik lcommande, nnsa7ek f produit, wla njawbek 3la tawsil, lkhlas w rjou3. Wla nwsslek b conseiller.",
  } as Phrases,
}

const cities: { keys: string[]; fr: string; en: string; ar: string; fast: boolean }[] = [
  { keys: ["meknes", "مكناس"], fr: "Meknès", en: "Meknes", ar: "مكناس", fast: true },
  { keys: ["fes", "fez", "فاس"], fr: "Fès", en: "Fes", ar: "فاس", fast: true },
  { keys: ["rabat", "rbat", "الرباط"], fr: "Rabat", en: "Rabat", ar: "الرباط", fast: true },
  { keys: ["casablanca", "casa", "الدار البيضاء", "كازا"], fr: "Casablanca", en: "Casablanca", ar: "الدار البيضاء", fast: true },
  { keys: ["agadir", "أكادير", "اكادير"], fr: "Agadir", en: "Agadir", ar: "أكادير", fast: false },
  { keys: ["marrakech", "marrakesh", "مراكش"], fr: "Marrakech", en: "Marrakesh", ar: "مراكش", fast: false },
  { keys: ["tanger", "tangier", "طنجة"], fr: "Tanger", en: "Tangier", ar: "طنجة", fast: false },
  { keys: ["oujda", "وجدة"], fr: "Oujda", en: "Oujda", ar: "وجدة", fast: false },
  { keys: ["kenitra", "القنيطرة"], fr: "Kénitra", en: "Kenitra", ar: "القنيطرة", fast: false },
  { keys: ["tetouan", "تطوان"], fr: "Tétouan", en: "Tetouan", ar: "تطوان", fast: false },
]
const detectCity = (raw: string) => {
  const t = normalize(raw)
  return cities.find((c) => c.keys.some((k) => t.includes(k)))
}
const etaFor = (fast: boolean, lang: CustomerLang) =>
  ({ fr: fast ? "24 h à 48 h" : "48 h à 72 h", en: fast ? "24 to 48 h" : "48 to 72 h", ar: fast ? "24 إلى 48 ساعة" : "48 إلى 72 ساعة", darija: fast ? "24 l 48 sa3a" : "48 l 72 sa3a" })[lang]
const asksInstalments = (raw: string) =>
  /instal|installment|mensualit|credit|crédit|kridi|tqsit|تقسيط|كريدي|أقساط/i.test(raw)

const slugify = (text: string) =>
  normalize(text).replace(/[×]/g, "x").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

let ticketCounter = 1040

export function respond(message: string, state: AgentState): { turn: AgentTurn; state: AgentState } {
  const lang = detectLanguage(message)
  let intent = detectIntent(message)
  const tools: ToolCall[] = []

  // Follow-up answers to a question the agent asked.
  if (state.awaiting === "order" && /\d{3,}/.test(message)) intent = "order"
  if (state.awaiting === "return" && /\d{3,}/.test(message)) intent = "returns"
  if (
    state.awaiting === "product" &&
    (detectCategory(message) || detectBudget(message)) &&
    ["fallback", "product", "price"].includes(intent)
  )
    intent = "product"
  if (intent === "price" || (intent === "product" && !detectCategory(message) && state.awaiting !== "product")) {
    if (!detectCategory(message) && !state.category) {
      return {
        turn: { lang, intent: "product", reply: r.askProduct[lang], tools, handoff: false },
        state: { awaiting: "product" },
      }
    }
    intent = "product"
  }

  switch (intent) {
    case "order":
    case "returns": {
      const id = orderNumber(message)
      if (!id) {
        return {
          turn: { lang, intent, reply: intent === "returns" ? r.returns[lang] : r.askOrder[lang], tools, handoff: false },
          state: { awaiting: intent === "returns" ? "return" : "order" },
        }
      }
      const status = orderStatus(id)
      tools.push({
        name: "chercher_commande",
        args: id,
        result: ["en préparation", "expédiée", "livrée"][status],
      })
      if (intent === "returns") {
        const ret = "RET-" + id.slice(4)
        tools.push({ name: "ouvrir_retour", args: id, result: ret })
        tools.push({ name: "planifier_enlevement", args: ret, result: "sous 72 h" })
        return { turn: { lang, intent, reply: r.returnOpened[lang](ret), tools, handoff: false }, state: { awaiting: null } }
      }
      return { turn: { lang, intent: "order", reply: r.order[status][lang](id), tools, handoff: false }, state: { awaiting: null } }
    }
    case "product": {
      const category = detectCategory(message) ?? (state.category as Category | undefined) ?? "mattress"
      const budget = detectBudget(message)
      const items = [...catalog[category]].sort((a, b) => b.price - a.price)
      // No budget given: suggest the best seller (first in the catalogue).
      const pick = budget ? items.find((i) => i.price <= budget) ?? items[items.length - 1] : catalog[category][0]
      tools.push({ name: "chercher_catalogue", args: `${category}${budget ? `, ≤ ${fmt(budget)}` : ""}`, result: `${items.length} produits` })
      tools.push({ name: "verifier_stock", args: pick.name, result: "en stock · Meknès" })
      const products: ProductCard[] = [pick, ...items.filter((i) => i !== pick)].map((i) => ({
        name: i.name,
        price: fmt(i.price),
        url: `maison-atlas.demo/p/${slugify(i.name)}`,
        category,
        recommended: i === pick,
      }))
      return {
        turn: { lang, intent: "product", reply: r.recommend[lang](pick.name, fmt(pick.price)), tools, handoff: false, products },
        state: { awaiting: "product", category },
      }
    }
    case "sav": {
      const ticket = `SAV-${2080 + ++ticketCounter - 1040}`
      tools.push({ name: "verifier_garantie", args: "achat du 12/03", result: "couvert · 2 ans" })
      tools.push({ name: "ouvrir_intervention", args: "SAV à domicile", result: ticket })
      tools.push({ name: "planifier_technicien", args: ticket, result: "rappel sous 24 h" })
      return { turn: { lang, intent, reply: r.sav[lang](ticket), tools, handoff: false }, state: { awaiting: null } }
    }
    case "human": {
      const ticket = `TCK-${++ticketCounter}`
      tools.push({ name: "creer_ticket", args: "priorité haute", result: ticket })
      tools.push({ name: "joindre_historique", args: ticket, result: "ok" })
      tools.push({ name: "notifier_equipe", args: "service client", result: "envoyé" })
      return { turn: { lang, intent, reply: r.human[lang](ticket), tools, handoff: true }, state: { awaiting: null } }
    }
    case "delivery": {
      const city = detectCity(message)
      if (city) {
        const eta = etaFor(city.fast, lang)
        const name = lang === "ar" ? city.ar : lang === "en" ? city.en : city.fr
        tools.push({ name: "calculer_livraison", args: city.fr, result: etaFor(city.fast, "fr") })
        return { turn: { lang, intent, reply: r.deliveryCity[lang](name, eta), tools, handoff: false }, state: { awaiting: null } }
      }
      tools.push({ name: "lire_conditions", args: "livraison", result: "ok" })
      return { turn: { lang, intent, reply: r.delivery[lang], tools, handoff: false }, state: { awaiting: null } }
    }
    case "payment":
      if (asksInstalments(message)) {
        tools.push({ name: "lire_conditions", args: "paiement en plusieurs fois", result: "3, 6 ou 12 mois" })
        return { turn: { lang, intent, reply: r.instalments[lang], tools, handoff: false }, state: { awaiting: null } }
      }
      tools.push({ name: "lire_conditions", args: "paiement", result: "ok" })
      return { turn: { lang, intent, reply: r.payment[lang], tools, handoff: false }, state: { awaiting: null } }
    case "hours":
      return { turn: { lang, intent, reply: r.hours[lang], tools, handoff: false }, state: { awaiting: null } }
    case "thanks":
      return { turn: { lang, intent, reply: r.thanks[lang], tools, handoff: false }, state: { awaiting: null } }
    case "greeting":
      return { turn: { lang, intent, reply: r.greeting[lang], tools, handoff: false }, state: { awaiting: null } }
    default:
      return { turn: { lang, intent: "fallback", reply: r.fallback[lang], tools, handoff: false }, state }
  }
}

export const agentGreeting = r.greeting
