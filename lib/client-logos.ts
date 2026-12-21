import { approvals } from "@/lib/site-content"

export interface ClientLogo {
  name: string
  logo: string
  /** width / height of the trimmed image */
  ratio: number
  /** optical correction: dense logos read bigger, thin ones smaller */
  weight?: number
  rounded?: boolean
  /** The organisation's website, opened when the logo is clicked. */
  url?: string
}

export const clientLogos: ClientLogo[] = [
  { name: "Electroplanet", url: "https://www.electroplanet.ma/", logo: "/images/logos/electroplanet-trim.png", ratio: 1, weight: 0.88, rounded: true },
  { name: "Salidor", url: "https://salidor.com/", logo: "/images/logos/salidor-trim.png", ratio: 3.061 },
  { name: "École Nationale d'Agriculture de Meknès", logo: "/images/logos/ena-meknes-trim.png", ratio: 1.002, weight: 1.05 },
  { name: "Al Akhawayn University", logo: "/images/logos/al-akhawayn-trim.png", ratio: 1.538 },
  { name: "Startup Olympus", url: "https://www.startupolympus.net/", logo: "/images/logos/startup-olympus-trim.png", ratio: 1.073, weight: 1.05 },
  ...(approvals.saudorLogo ? [{ name: "SAUDOR", logo: "/images/logos/saudor.jpeg", ratio: 1 }] : []),
]

/**
 * Size each logo so they all carry the same visual weight:
 * wide logos get less height, square ones more (height ∝ ratio^-0.45).
 */
export function logoSize(logo: ClientLogo, base: number) {
  const height = Math.round(base * Math.pow(logo.ratio, -0.45) * (logo.weight ?? 1))
  return { height, width: Math.round(height * logo.ratio) }
}

/** Same as logoSize, in rem so the logos scale with the rest of the site on large screens. */
export function logoSizeRem(logo: ClientLogo, base: number) {
  const { width, height } = logoSize(logo, base)
  return { width: `${width / 16}rem`, height: `${height / 16}rem` }
}
