"use client"

import { useEffect, useRef, useState } from "react"

export default function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true)
          }
        })
      },
      { threshold: 0.5 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const toggleLetter = () => {
    setIsOpen(!isOpen)
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen py-20 px-4 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #F5E6E1 0%, #FFF8F3 50%, #FFE8E3 100%)",
      }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Decoración de flores (SVG simple) */}
        <div className="absolute top-10 left-5 opacity-30 animate-pulse">
          <svg className="w-12 h-12 text-accent" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3zm6 8c0-1.657-1.343-3-3-3s-3 1.343-3 3 1.343 3 3 3 3-1.343 3-3zm-12-2c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3zm0 8c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3zm12 0c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3z" />
          </svg>
        </div>

        <div className="absolute bottom-20 right-5 opacity-30 animate-pulse">
          <svg className="w-16 h-16 text-accent" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3zm6 8c0-1.657-1.343-3-3-3s-3 1.343-3 3 1.343 3 3 3 3-1.343 3-3zm-12-2c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3zm0 8c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3zm12 0c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3z" />
          </svg>
        </div>

        {/* Título */}
        <h2
          className="font-serif text-5xl md:text-6xl text-center text-rose-900 mb-12 font-light"
          style={{
            animation: isInView ? "fadeInDown 0.8s ease-out" : "none",
          }}
        >
          Mi carta para ti
        </h2>

        {/* Sobre/Carta animada */}
        <div className="flex items-center justify-center mb-12">
          <div
            className="relative w-full max-w-md cursor-pointer"
            onClick={toggleLetter}
            style={{
              perspective: "1000px",
            }}
          >
            {/* Sobre cerrado */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                isOpen ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"
              }`}
              style={{
                transformStyle: "preserve-3d",
                transform: isOpen ? "rotateY(90deg)" : "rotateY(0deg)",
              }}
            >
              <div
                className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-2xl border border-accent/20"
                style={{
                  boxShadow: "0 20px 60px rgba(200, 130, 100, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
                }}
              >
                {/* Solapa del sobre */}
                <div
                  className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-accent/30 to-transparent rounded-t-lg"
                  style={{
                    clipPath: "polygon(0 0, 50% 60%, 100% 0, 100% 100%, 0 100%)",
                  }}
                />

                <div className="relative z-10 text-center pt-8">
                  <p className="font-serif text-3xl text-rose-900 mb-4">♡</p>
                  <p className="font-sans text-rose-700 font-medium">Click para abrirla carta</p>
                </div>
              </div>
            </div>

            {/* Carta abierta */}
            <div
              className={`transition-all duration-700 ease-out ${
                isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{
                transformStyle: "preserve-3d",
                transform: isOpen ? "rotateY(0deg)" : "rotateY(-90deg)",
                pointerEvents: isOpen ? "auto" : "none",
              }}
            >
              <div
                className="bg-white/90 backdrop-blur-sm rounded-lg p-8 shadow-2xl border border-accent/20 min-h-96"
                style={{
                  boxShadow: "0 20px 60px rgba(200, 130, 100, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
                }}
              >
                <div className="space-y-4 mb-8">
                  <p className="font-serif text-xl text-rose-900">Mi Amor,</p>

                  <p className="font-sans text-rose-700 leading-relaxed">
                    Seis meses contigo han sido los más hermosos de mi vida. Cada día a tu lado es un regalo que guardo muy 
                    profundamente en mi corazón. Tus ojos iluminan mis días grises, tu risa es mi sonido favorita, y estar junto a ti me da mucha paz y alegría.
                  </p>

                  <p className="font-sans text-rose-700 leading-relaxed">
                    Te amo con todo mi corazón princesa, quiero seguir construyendo recuerdos juntos, soluconando desafíos y celebrando cada pequeño momento que compartimos.
                    Eres mi princesa, la mujer con la que siempre soñé y cada día me siento más afortunado de tenerte a mi lado.
                    Espero mucho ese día en el que nos casemos y podamos pasar el resto de nuestras vidas juntos y formar una familia.
                  </p>

                  <p className="font-sans text-rose-700 leading-relaxed">
                    Gracias por ser tú, por amarme y por permitirme amarte. Te amo con toda el alma, se que esto es un regalo un poco diferente pero es de corazón, quería darte algo diferente que se hacer y que me gustaría que quede para la eternidad como nuestro calendario de memorias.

                  </p>

                  <p className="font-serif text-xl text-accent pt-4">Con todo mi amor,</p>
                  <p className="font-serif text-2xl text-rose-900">Para mi princesa Liz ♡</p>
                </div>

                <button
                  onClick={toggleLetter}
                  className="w-full py-3 px-4 bg-accent/10 hover:bg-accent/20 text-accent font-sans font-medium rounded-lg transition-colors border border-accent/30"
                >
                  Cerrar Carta
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CTA final */}
        <div
          className="text-center mt-16"
          style={{
            animation: isInView ? "fadeInUp 1s ease-out 0.3s both" : "none",
          }}
        >
          <p className="font-serif text-2xl text-rose-900 mb-4">Te amo ♡</p>
          <p className="font-sans text-rose-700">Aquí está a nuestro futuro juntos</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
