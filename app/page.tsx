"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { Values } from "@/components/values"
import { Gallery } from "@/components/gallery"
import { Areas } from "@/components/areas"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Values />
      <Gallery />
      <Areas />
      <Contact />
      <Footer />
    </main>
  )
}
