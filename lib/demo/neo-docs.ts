/**
 * Simulation of Neo Docs for the website demo: sample supplier documents,
 * the controls an accountant would run, and the resulting journal entry
 * (Moroccan chart of accounts, CGNC).
 */

export type DocKind = "invoice" | "credit"

export interface SampleDoc {
  id: string
  kind: DocKind
  supplier: string
  ice: string
  number: string
  date: string
  po: string
  /** credit notes reference the original invoice */
  ref?: string
  ht: number
  rate: number
  tva: number
  ttc: number
  lines: { label: string; qty: number; unit: number }[]
}

export const sampleDocs: SampleDoc[] = [
  {
    id: "ok",
    kind: "invoice",
    supplier: "Atlas Distribution SARL",
    ice: "001526789000045",
    number: "FA-2026-0418",
    date: "12/11/2026",
    po: "BC-7731",
    ht: 18400,
    rate: 20,
    tva: 3680,
    ttc: 22080,
    lines: [
      { label: "Ramettes papier A4 (carton de 5)", qty: 40, unit: 265 },
      { label: "Cartouches toner noir", qty: 12, unit: 650 },
    ],
  },
  {
    id: "gap",
    kind: "invoice",
    supplier: "Sobrimex Fournitures",
    ice: "002341567000081",
    number: "F-11872",
    date: "18/11/2026",
    po: "BC-7802",
    ht: 6520,
    rate: 20,
    tva: 1304,
    ttc: 7824,
    lines: [
      { label: "Chaises de bureau ergonomiques", qty: 4, unit: 1380 },
      { label: "Frais de livraison", qty: 1, unit: 1000 },
    ],
  },
  {
    id: "credit",
    kind: "credit",
    supplier: "Atlas Distribution SARL",
    ice: "001526789000045",
    number: "AV-2026-0057",
    date: "21/11/2026",
    po: "",
    ref: "FA-2026-0391",
    ht: 1200,
    rate: 20,
    tva: 240,
    ttc: 1440,
    lines: [{ label: "Retour : cartouches toner endommagées", qty: 2, unit: 600 }],
  },
]

/** Purchase orders known to the ERP (amount excl. VAT). */
export const purchaseOrders: Record<string, number> = { "BC-7731": 18400, "BC-7802": 6250, "BC-7790": 9900 }
/** Invoices already booked in the ERP. */
export const bookedInvoices = ["FA-2026-0391", "FA-2026-0402", "F-11790"]

export const vatRates = [20, 14, 10, 7]

export interface Check {
  id: "ice" | "vat" | "total" | "po" | "duplicate" | "origin"
  ok: boolean
  detail: string
}

const round = (n: number) => Math.round(n * 100) / 100

export function runChecks(doc: SampleDoc, fmt: (n: number) => string): Check[] {
  const checks: Check[] = []
  checks.push({ id: "ice", ok: /^\d{15}$/.test(doc.ice.replace(/\s/g, "")), detail: doc.ice })
  const expectedVat = round((doc.ht * doc.rate) / 100)
  checks.push({ id: "vat", ok: Math.abs(expectedVat - doc.tva) < 0.5, detail: `${fmt(doc.ht)} × ${doc.rate} % = ${fmt(expectedVat)}` })
  checks.push({ id: "total", ok: Math.abs(round(doc.ht + doc.tva) - doc.ttc) < 0.5, detail: `${fmt(doc.ht)} + ${fmt(doc.tva)} = ${fmt(round(doc.ht + doc.tva))}` })
  if (doc.kind === "invoice") {
    const po = purchaseOrders[doc.po.trim().toUpperCase()]
    checks.push({
      id: "po",
      ok: po !== undefined && Math.abs(po - doc.ht) < 0.5,
      detail: po === undefined ? doc.po || "—" : `${doc.po} : ${fmt(po)}`,
    })
    checks.push({ id: "duplicate", ok: !bookedInvoices.includes(doc.number.trim().toUpperCase()), detail: doc.number })
  } else {
    checks.push({ id: "origin", ok: bookedInvoices.includes((doc.ref ?? "").trim().toUpperCase()), detail: doc.ref ?? "—" })
  }
  return checks
}

export interface JournalLine {
  account: string
  label: string
  debit: number
  credit: number
}

export function journalEntry(doc: SampleDoc): JournalLine[] {
  const lines: JournalLine[] = [
    { account: "6111", label: "Achats de marchandises", debit: doc.ht, credit: 0 },
    { account: "34552", label: "État, TVA récupérable sur charges", debit: doc.tva, credit: 0 },
    { account: "4411", label: `Fournisseurs · ${doc.supplier}`, debit: 0, credit: doc.ttc },
  ]
  // A credit note reverses the purchase entry.
  return doc.kind === "credit" ? lines.map((l) => ({ ...l, debit: l.credit, credit: l.debit })) : lines
}
