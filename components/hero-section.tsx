"use client"

import { useEffect, useState } from "react"

export default function HeroSection() {
  const [days, setDays] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  // Calcular los días desde el inicio de la relación (6 meses = ~182 días)
  useEffect(() => {
    // Cambiar esta fecha al inicio real de la relación
    const startDate = new Date("2024-06-02")
    const today = new Date()
    const timeDifference = today.getTime() - startDate.getTime()
    const daysDifference = Math.floor(timeDifference / (1000 * 3600 * 24))
    setDays(daysDifference)
  }, [])

  // Detectar scroll para efecto parallax
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #FFF8F3 0%, #FFE8E3 50%, #F5E6E1 100%)",
      }}
    >
      {/* Fondo con imagen y filtro sutil */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          transform: `translateY(${isScrolled ? -20 : 0}px)`,
          transition: "transform 0.3s ease-out",
        }}
      />

      {/* Overlay gradient sutil */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

      {/* Contenido principal */}
      <div
        className="relative z-10 text-center px-4 max-w-2xl animate-fadeInUp"
        style={{
          animation: "fadeInUp 1.2s ease-out",
        }}
      >
        {/* Título principal */}
        <h1
          className="font-serif text-6xl md:text-8xl text-rose-900 mb-6 font-light tracking-wider"
          style={{
            letterSpacing: "0.05em",
            textShadow: "0 2px 20px rgba(0, 0, 0, 0.05)",
          }}
        >
          6 Meses
        </h1>

        {/* Fecha del aniversario */}
        <p className="font-sans text-lg md:text-xl text-rose-700 mb-12 tracking-widest">Diciembre 2 de 2025</p>

        {/* ELEMENTO CENTRAL ANIMADO: Contador con efecto glow */}
        <div
          className="inline-flex items-center justify-center relative"
          style={{
            animation: "pulseGlow 3s ease-in-out infinite",
          }}
        >
          <div
            className="absolute inset-0 rounded-full bg-accent/30 blur-xl"
            style={{
              animation: "pulseGlowBg 3s ease-in-out infinite",
            }}
          />

          <div className="relative bg-white/60 backdrop-blur-md rounded-full px-8 py-6 border border-accent/30">
            <div className="text-center">
              <p className="font-serif text-4xl md:text-5xl text-accent font-light">{days}</p>
              <p className="font-sans text-sm text-rose-700 tracking-wider mt-2">Dias juntos</p>
            </div>
          </div>
        </div>

        {/* Indicador de scroll */}
        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          style={{
            animation: "bounce 2s infinite",
          }}
        >

        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Animación de brillo pulsante para el elemento central */
        @keyframes pulseGlow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }

        @keyframes pulseGlowBg {
          0%, 100% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.5;
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  )
}
