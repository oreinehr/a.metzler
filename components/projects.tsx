import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "Título",
    description: "Lorem ipsum dolor sit amet consectetur elit, dolor placeratqui do sint.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
  },
  {
    id: 2,
    title: "Título",
    description: "Lorem ipsum dolor sit amet consectetur elit, dolor placeratqui do sint.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80"
  },
  {
    id: 3,
    title: "Título",
    description: "Lorem ipsum dolor sit amet consectetur elit, dolor placeratqui do sint esuque dolor ex labore aut incesunt sunt.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80"
  }
]

export function Projects() {
  return (
    <section id="projetos" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
          Projetos
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-12 max-w-2xl">
          Antes da construção, a gente observa. Antes de executar, a gente 
          entende de Aqui na A.Metzler construímos com técnica, estudo e visão.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-lg">
              <div className="aspect-[4/5] relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-xl font-medium mb-2">{project.title}</h3>
                <p className="text-white/80 text-xs leading-relaxed">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Link
            href="#"
            className="px-6 py-3 border border-black text-black text-sm rounded-full hover:bg-black hover:text-white transition-all"
          >
            Ver mais projetos
          </Link>
        </div>
      </div>
    </section>
  )
}
