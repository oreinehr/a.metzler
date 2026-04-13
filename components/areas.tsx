"use client"

import Image from "next/image"

const corporateImages = [
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80"
]

const residentialImages = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
]

export function Areas() {
  return (
    <section className="py-16 md:py-24 bg-white fade-blur">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-12 px-6 fade-blur-delay">
          Áreas de atuação
        </h2>

        <div className="space-y-16">
          
          {/* Projetos Corporativos */}
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            
            <div className="lg:w-1/3 px-6 fade-blur-delay">
              <p className="text-gray-500 text-sm mb-1">Projetos</p>
              <h3 className="text-3xl md:text-4xl font-light text-gray-900">
                Corporativos
              </h3>
            </div>

            <div className="lg:w-2/3 w-full fade-blur">
              <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 lg:grid lg:grid-cols-3 lg:gap-3 lg:px-0 lg:overflow-visible">
                {corporateImages.map((image, index) => (
                  <div
                    key={index}
                    className="relative min-w-full lg:min-w-0 aspect-[4/3] rounded-lg overflow-hidden snap-center"
                  >
                    <Image
                      src={image}
                      alt={`Projeto corporativo ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Projetos Residenciais */}
          <div className="flex flex-col lg:flex-row-reverse gap-8 items-center">
            
            <div className="lg:w-1/3 lg:text-right px-6 fade-blur-delay">
              <p className="text-gray-500 text-sm mb-1">Projetos</p>
              <h3 className="text-3xl md:text-4xl font-light text-gray-900">
                Residenciais
              </h3>
            </div>

            <div className="lg:w-2/3 w-full fade-blur">
              <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 lg:grid lg:grid-cols-3 lg:gap-3 lg:px-0 lg:overflow-visible">
                {residentialImages.map((image, index) => (
                  <div
                    key={index}
                    className="relative min-w-full lg:min-w-0 aspect-[4/3] rounded-lg overflow-hidden snap-center"
                  >
                    <Image
                      src={image}
                      alt={`Projeto residencial ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}