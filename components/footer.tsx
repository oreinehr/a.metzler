import Link from "next/link"
import Image from "next/image"
import { Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 bg-black fade-blur">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center gap-8">
          
          {/* Logo */}
          <div className="flex items-center gap-3 fade-blur-delay">
            <Image
              src="/logo_ame.svg"
              alt="A.Metzler"
              width={40}
              height={40}
              className="object-contain"
            />
          </div>

          {/* Navegação */}
          <nav className="flex items-center gap-8 fade-blur-delay">
            <Link href="#" className="text-white/60 text-sm hover:text-white transition-colors">
              Home
            </Link>
            <Link href="#" className="text-white/60 text-sm hover:text-white transition-colors">
              Sobre
            </Link>
            <Link href="#contato" className="text-white/60 text-sm hover:text-white transition-colors">
              Contato
            </Link>
          </nav>

          {/* Redes sociais */}
          <div className="flex items-center gap-6 fade-blur-delay">
            <Link href="#" className="text-white/60 hover:text-white transition-colors">
              <Instagram size={20} />
            </Link>
            <Link href="#" className="text-white/60 hover:text-white transition-colors">
              <Facebook size={20} />
            </Link>
          </div>

          {/* Copyright + logo pequeno */}
          <div className="flex items-baseline gap-2 fade-blur-delay">
            <p className="text-white/40 text-xs">
              © {new Date().getFullYear()} A.Metzler Empreendimentos.
            </p>

            <Image
              src="/logo_guada.png"
              alt="Logo pequeno"
              width={18}
              height={18}
              className="opacity-60 translate-y-[1px]"
            />
          </div>

        </div>
      </div>
    </footer>
  )
}