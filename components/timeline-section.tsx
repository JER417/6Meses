"use client"

import { useEffect, useRef, useState } from "react"

interface Milestone {
  date: string
  title: string
  description: string
}

const milestones: Milestone[] = [
  {
    date: "1 de Marzo de 2025",
    title: "El Comienzo",
    description: "El día en que tuvimos nuestra primera cita.El día que conocí al amor de mi vida.",
  },
  {
    date: "2 de Junio de 2025",
    title: "Propuesta para ser Novios",
    description: "Ese día que cambié mi vida para siempre al pedirte que fueras mi novia.",
  },
  {
    date: "2 de Diciembre de 2025",
    title: "Nuestros 6 Meses",
    description: "Nuestro sexto mes juntos, amando cada momento a tu lado.",
  }
]

export default function TimelineSection() {
  const [visibleIndices, setVisibleIndices] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleIndices((prev) => {
              if (!prev.includes(index)) {
                return [...prev, index]
              }
              return prev
            })
          }
        })
      },
      { threshold: 0.3 },
    )

    const elements = sectionRef.current?.querySelectorAll("[data-index]")
    elements?.forEach((el) => observer.observe(el))

    return () => {
      elements?.forEach((el) => observer.unobserve(el))
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 px-4 bg-gradient-to-b from-rose-50/50 via-cream to-pink-50/50"
    >
      <div className="max-w-4xl mx-auto">
        {/* Título de la sección */}
        <h2
          className="font-serif text-5xl md:text-6xl text-center text-rose-900 mb-20 font-light"
          style={{
            animation: "fadeInDown 0.8s ease-out",
          }}
        >
          Our Journey
        </h2>

        {/* Línea del tiempo vertical */}
        <div className="relative">
          {/* Línea conectora central */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent/20 via-accent/50 to-accent/20 transform -translate-x-1/2" />

          {/* Elementos de la línea del tiempo */}
          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                data-index={index}
                className={`relative transition-all duration-700 ease-out ${
                  visibleIndices.includes(index) ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  transform: visibleIndices.includes(index)
                    ? index % 2 === 0
                      ? "translateX(0) scale(1)"
                      : "translateX(0) scale(1)"
                    : index % 2 === 0
                      ? "translateX(-30px) scale(0.95)"
                      : "translateX(30px) scale(0.95)",
                }}
              >
                {/* Alternar elementos a izquierda y derecha */}
                <div className={`flex gap-8 items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  {/* Contenido */}
                  <div className="flex-1">
                    <div
                      className="p-6 rounded-lg bg-white/70 backdrop-blur-sm border border-accent/20 shadow-lg hover:shadow-xl transition-shadow"
                      style={{
                        boxShadow: "0 8px 32px rgba(200, 130, 100, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
                      }}
                    >
                      <p className="font-sans text-sm text-accent tracking-widest mb-2">{milestone.date}</p>
                      <h3 className="font-serif text-2xl text-rose-900 mb-3">{milestone.title}</h3>
                      <p className="font-sans text-rose-700 leading-relaxed text-sm">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Punto central (círculo) */}
                  <div className="flex-shrink-0 relative z-10">
                    <div
                      className="w-6 h-6 rounded-full bg-accent border-4 border-white shadow-lg"
                      style={{
                        boxShadow: "0 0 0 8px rgba(213, 120, 80, 0.1)",
                        animation: "pulseDot 2s ease-in-out infinite",
                        animationDelay: `${index * 0.2}s`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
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

        /* Animación de pulse suave en los puntos de la línea del tiempo */
        @keyframes pulseDot {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }
      `}</style>
    </section>
  )
}
