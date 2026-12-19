import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/lib/language-context"
import { SiteChrome } from "@/components/site-chrome"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ctlsolution.org"),
  title: {
    default: "CTL | L'IA au service de votre performance",
    template: "%s",
  },
  description:
    "CTL, startup IA basée à Meknès, conçoit des agents IA pour les entreprises : service client IA, gestion des avis Google, saisie automatique dans votre ERP et ateliers CTL Lab.",
  keywords: [
    "CTL",
    "CTL Solution",
    "CTL Meknès",
    "Charikate Tikniate Lrhade",
    "agents IA",
    "agent IA Maroc",
    "agent service client IA",
    "chatbot darija",
    "avis Google",
    "indexation de factures ERP",
    "Neo Docs",
    "CTL Lab",
    "atelier IA",
    "Meknès",
    "Maroc",
  ],
  authors: [{ name: "CTL - Charikate Tikniate Lrhade", url: "https://www.ctlsolution.org" }],
  creator: "CTL",
  publisher: "CTL",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    alternateLocale: ["en_US", "ar_MA"],
    url: "https://www.ctlsolution.org",
    title: "CTL | L'IA au service de votre performance",
    description:
      "Des agents IA qui répondent à vos clients, gèrent vos avis Google et saisissent vos documents dans votre ERP. Et des ateliers CTL Lab pour vos équipes.",
    siteName: "CTL",
    images: [
      {
        url: "/og-image.png?v=2",
        width: 1200,
        height: 630,
        alt: "CTL, l'IA au service de votre performance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CTL | L'IA au service de votre performance",
    description: "Des agents IA qui répondent à vos clients, gèrent vos avis Google et saisissent vos documents dans votre ERP. Et des ateliers CTL Lab pour vos équipes.",
    images: ["/og-image.png?v=2"],
  },
  verification: {
    google: "WLocl340svlq2Zbq_t1nV1vc3zjembyKOe7idANfLSc",
  },
  category: "technology",
  applicationName: "CTL",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  other: {
    "msapplication-TileColor": "#F4D21F",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4D21F" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "light dark",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        {/* Clash Display (brand heading font), served by Fontshare under its free licence */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap" />

        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <link rel="manifest" href="/manifest.json" />

        <meta name="geo.region" content="MA" />
        <meta name="geo.placename" content="Meknes" />
        <meta name="geo.position" content="33.8731;-5.5407" />
        <meta name="ICBM" content="33.8731, -5.5407" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <LanguageProvider>
          <SiteChrome>{children}</SiteChrome>
        </LanguageProvider>
      </body>
    </html>
  )
}
