import Image from "next/image"
import Link from "next/link"

const galleryImages = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80",
  "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=600&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80"
]

export function Gallery() {
  return (
    <section className="py-16 md:py-24 bg-black fade-blur">
      <div className="max-w-7xl mx-auto px-6">
        
        <h2 className="text-white text-3xl md:text-4xl font-light mb-4 fade-blur-delay">
          Galeria
        </h2>

        <p className="text-white/60 text-sm leading-relaxed mb-12 max-w-2xl fade-blur-delay">
          Antes da construção, a gente observa. Antes de executar, a gente 
          entende de Aqui na A.Metzler construímos com técnica, estudo e visão.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 fade-blur">
          {galleryImages.map((image, index) => (
            <div 
              key={index} 
              className={`relative overflow-hidden rounded-lg ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <div className="aspect-square relative">
                <Image
                  src={image}
                  alt={`Galeria ${index + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12 fade-blur-delay">
          <Link
            href="#"
            className="px-6 py-3 border border-white text-white text-sm rounded-full hover:bg-white hover:text-black transition-all"
          >
            Ver mais imagens
          </Link>
        </div>

      </div>
    </section>
  )
}