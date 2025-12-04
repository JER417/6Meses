"use client"

import { useEffect, useState } from "react"
import HeroSection from "@/components/hero-section"
import TimelineSection from "@/components/timeline-section"
import LoveLetterSection from "@/components/love-letter-section"
import Preloader from "@/components/preloader"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simular tiempo de carga para mostrar la animación del preloader
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Preloader />
  }

  return (
    <main className="w-full overflow-hidden">
      {/* SECCIÓN 1: Hero/Principal */}
      <HeroSection />

      {/* SECCIÓN 2: Línea del Tiempo */}
      <TimelineSection />

      {/* SECCIÓN 3: Mensaje Personal */}
      <LoveLetterSection />
    </main>
  )
}
