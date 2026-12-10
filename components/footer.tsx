"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { useSiteContent } from "@/lib/use-site-content"

export function Footer() {
  const [email, setEmail] = useState("")
  const { t } = useLanguage()
  const { c } = useSiteContent()

  const quickLinks = [
    { href: "/services", label: c.nav.services },
    { href: "/essayer", label: c.nav.demo },
    { href: "/references", label: c.nav.references },
    { href: "/ateliers", label: c.nav.workshops },
    { href: "/actualites", label: c.nav.news },
    { href: "/about", label: c.nav.about },
    { href: "/contact", label: c.nav.contact },
  ]

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Newsletter signup:", email)
    setEmail("")
  }

  return (
    <footer className="relative overflow-hidden bg-ctl-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image src="/images/ctl-badge-yellow.png" alt="CTL" width={90} height={54} className="h-12 w-auto" />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">{t.home.partnerForGrowth}</p>
            <div className="flex space-x-4">
              <a href="mailto:contact@ctlsolution.org" aria-label="Email">
                <Mail className="h-5 w-5 text-ctl-yellow hover:text-white transition-colors" />
              </a>
              <a href="tel:+212654187484" aria-label="Téléphone">
                <Phone className="h-5 w-5 text-ctl-yellow hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-white">{t.common.quickLinks}</h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-ctl-yellow transition-colors duration-200 flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="font-semibold mb-4 text-white ml-7">{t.common.contactInfo}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3 text-gray-300">
                <Mail className="h-4 w-4 mt-0.5 text-ctl-yellow flex-shrink-0" />
                <span className="break-all">contact@ctlsolution.org</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-300">
                <Phone className="h-4 w-4 mt-0.5 text-ctl-yellow flex-shrink-0" />
                <span>+212 654 187 484</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-300">
                <MapPin className="h-4 w-4 mt-0.5 text-ctl-yellow flex-shrink-0" />
                <span>Rue Menton VN, Meknes, Maroc</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="text-center">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} CTL - Charikate Tikniate Lrhade. {t.common.allRightsReserved}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
