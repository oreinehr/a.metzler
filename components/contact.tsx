"use client"

import { useState } from "react"

export function Contact() {
  const [formData, setFormData] = useState({
    sobrenome: "",
    nome: "",
    email: "",
    telefone: "",
    mensagem: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form enviado:", formData)
  }

  return (
    <section id="contato" className="py-16 md:py-24 bg-gray-100 fade-blur">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
          
          {/* Texto */}
          <div className="lg:w-1/2 fade-blur-delay">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
              Vamos criar
              <br />
              algo juntos!
            </h2>
          </div>

          {/* Formulário */}
          <div className="lg:w-1/2 w-full fade-blur">
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Sobrenome"
                  value={formData.sobrenome}
                  onChange={(e) => setFormData({ ...formData, sobrenome: e.target.value })}
                  className="px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                <input
                  type="text"
                  placeholder="Nome"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              <input
                type="email"
                placeholder="E-mail"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />

              <input
                type="tel"
                placeholder="Telefone"
                value={formData.telefone}
                onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />

              <textarea
                placeholder="Mensagem"
                rows={4}
                value={formData.mensagem}
                onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-gray-900"
              />

              <button
                type="submit"
                className="w-full px-6 py-3 bg-black text-white text-sm rounded-full hover:bg-gray-800 transition-colors fade-blur-delay"
              >
                Enviar mensagem
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  )
}