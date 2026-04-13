"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-6 py-4 bg-black">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
                     <img
              src="/logo_ame.svg"
              alt="Logo"
              className="w-8 h-8 object-contain"
            />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#home" className="text-white text-sm hover:opacity-80 transition-opacity">
            Home
          </Link>
          <Link href="#projetos" className="text-white text-sm hover:opacity-80 transition-opacity">
            Projetos
          </Link>
          <Link href="#agenda" className="text-white text-sm hover:opacity-80 transition-opacity">
            Agenda
          </Link>
        </nav>

        <Link
          href="#contato"
          className="hidden md:inline-flex px-4 py-2 border border-white text-white text-sm rounded-full hover:bg-white hover:text-black transition-all"
        >
          Fale conosco
        </Link>

        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 px-6 py-4">
          <nav className="flex flex-col gap-4">
            <Link href="#home" className="text-white text-sm">Home</Link>
            <Link href="#projetos" className="text-white text-sm">Projetos</Link>
            <Link href="#agenda" className="text-white text-sm">Agenda</Link>
            <Link href="#contato" className="text-white text-sm">Fale conosco</Link>
          </nav>
        </div>
      )}
    </header>
  )
}
