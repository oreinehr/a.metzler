"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      
      {/* Imagem animada */}
   
        <Image
          src="/hero.jpg"
          alt="Construção"
          fill
          className="object-cover"
          priority
        />
  

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/40 to-transparent" />

      {/* Texto animado */}
      <div className="absolute inset-0 flex items-end">
        <div className="max-w-7xl mx-auto w-full px-6 pb-16">
          
          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white text-4xl md:text-5xl lg:text-6xl font-light leading-tight"
          >
            Soluções em
            <br />
            construção
          </motion.h1>

        </div>
      </div>
    </section>
  )
}