"use client"

import Image from "next/image"
import Link from "next/link"

export function About() {
  return (
    <section className="py-16 md:py-24 bg-white fade-blur">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* Imagem */}
          <div className="lg:w-1/2 fade-blur">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Projeto arquitetônico"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Conteúdo */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-6 fade-blur-delay">
              Sobre nós
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed mb-4 fade-blur-delay">
              Antes da construção, a gente observa. Antes de executar, a gente entende de 
              Arquitetura. Reformas, novas formas como 
              Alvenaria, estrutura e mais.
            </p>

            <p className="text-gray-600 text-sm leading-relaxed mb-8 fade-blur-delay">
              Confiança para apresentar ao construir: 
              Assessoramos Você do macro ao micro através 
              da excelente Gestão de custos e eficiente
            </p>

            <Link
              href="#contato"
              className="inline-flex w-fit px-6 py-3 border border-black text-black text-sm rounded-full hover:bg-black hover:text-white transition-all fade-blur-delay"
            >
              Ver mais
            </Link>

          </div>
        </div>
      </div>
    </section>
  )
}