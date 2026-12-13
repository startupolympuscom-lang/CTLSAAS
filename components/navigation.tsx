"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowRight } from "lucide-react"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useSiteContent } from "@/lib/use-site-content"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { c } = useSiteContent()
  const pathname = usePathname()

  const navItems = [
    { href: "/services", label: c.nav.services },
    { href: "/essayer", label: c.nav.demo },
    { href: "/references", label: c.nav.references },
    { href: "/ateliers", label: c.nav.workshops },
    { href: "/actualites", label: c.nav.news },
    { href: "/about", label: c.nav.about },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setIsOpen(false), [pathname])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <nav className="sticky top-3 md:top-5 z-50 px-3 sm:px-4 lg:px-6" aria-label="Main navigation">
      <div
        className={`relative max-w-7xl mx-auto rounded-2xl md:rounded-full border px-3 sm:px-4 transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-ctl-black/85 shadow-2xl backdrop-blur-xl"
            : "border-white/10 bg-ctl-black/70 backdrop-blur-md"
        }`}
      >
        <div className="flex h-16 md:h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 ps-1" aria-label="CTL, accueil">
            <Image
              src="/images/ctl-badge-yellow.png"
              alt="CTL"
              width={72}
              height={44}
              className="h-10 w-auto md:h-11 transition-transform duration-300 hover:-rotate-3 hover:scale-105"
              priority
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex flex-1 items-center justify-center gap-1 lg:gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3 lg:px-4 py-2 text-sm lg:text-[0.9375rem] font-semibold transition-colors ${
                  isActive(item.href) ? "bg-white/10 text-ctl-yellow" : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2 [&_button]:text-white">
            <LanguageSwitcher />
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ctl-yellow px-5 py-2.5 text-sm lg:text-[0.9375rem] font-bold text-ctl-black transition-all hover:shadow-[0_0_30px_-4px_rgba(244,210,31,0.8)]"
            >
              {c.nav.contact}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
            </Link>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-1 [&_button]:text-white">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div
            id="mobile-menu"
            className="md:hidden absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl border border-white/10 bg-ctl-black/95 p-2 shadow-2xl backdrop-blur-xl animate-in fade-in-0 slide-in-from-top-3 duration-300"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-4 py-3 text-lg font-semibold ${
                  isActive(item.href) ? "bg-white/10 text-ctl-yellow" : "text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-ctl-yellow px-4 py-3 text-lg font-bold text-ctl-black"
            >
              {c.nav.contact}
              <ArrowRight className="h-5 w-5 rtl:rotate-180" />
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
