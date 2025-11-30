"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    // Initialize on mount to handle refresh after scrolling
    handleScroll()

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
  ]

  const pathName = usePathname();


  return (
    <nav className={`fixed whitespace-nowrap top-0 left-0 right-0 z-50 font-[objectivity]`}>
      <div
        className={`transition-all duration-300 ${
          isScrolled ? "bg-black text-white" : "rounded-2xl xl:rounded-full bg-background/80 backdrop-blur-md shadow-lg scale-95 transition-all  border border-border/40 container w-full mx-auto my-4"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-3 md:px-8 md:py-4">
          {/* Logo */}
          <Link href="/" className={`font-bold text-md md:text-xl hover:text-primary transition-colors flex items-center gap-2 justify-center ${isScrolled ? "text-white" : "text-foreground"}`}>
            <Image src="/images/logo.png" alt="Logo" className="w-10 h-10" width={120} height={40} />
            {'The Tidy Turtle'}
          </Link>

          {/* Desktop Navigation */}
          <div className="flex items-center justify-center gap-3">
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm md:text-lg font-medium hover:bg-secondary/50 ${isScrolled ? 'hover:bg-background': 'hover:bg-black hover:text-white'} transition-colors ${pathName === item.href ? `bg-secondary/70 text-foreground bg-background ${isScrolled ? "text-foreground" : "text-white bg-black"}` : null}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA and Mobile Menu */}
          <div className="flex items-center gap-3">
            <button className={`hidden bg-background text-md text-foreground xl:inline-block md:text-lg px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium text-sm hover:opacity-90 transition-opacity ${isScrolled ? 'bg-background text-foreground' : 'bg-black text-white'}`}>
              Contact Us
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2 hover:bg-secondary/50 rounded-full transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="xl:hidden border-t border-border/40 px-6 py-4 space-y-2 animate-in slide-in-from-top duration-300">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block px-4 py-2 rounded-lg text-white hover:bg-secondary/50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <button className="w-full mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium text-sm hover:opacity-90 transition-opacity">
              Contact Us
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
