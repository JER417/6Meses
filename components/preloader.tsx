"use client"

import { useEffect, useState } from "react"

export default function Preloader() {
  const [isAnimating, setIsAnimating] = useState(true)

  useEffect(() => {
    setIsAnimating(true)
  }, [])

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-cream via-pink-50 to-rose-100 flex items-center justify-center z-50">
      {/* ANIMACIÓN DEL PRELOADER: Dos corazones que se unen */}
      <div className="relative w-32 h-32">
        {/* Corazón izquierdo - se mueve hacia la derecha */}
        <div
          className="absolute left-0 top-1/2 transform -translate-y-1/2 animate-heartBeatLeft"
          style={{
            animation: "heartBeatLeft 2s ease-in-out infinite",
          }}
        >
          <svg className="w-12 h-12 text-accent" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </div>

        {/* Corazón derecho - se mueve hacia la izquierda */}
        <div
          className="absolute right-0 top-1/2 transform -translate-y-1/2"
          style={{
            animation: "heartBeatRight 2s ease-in-out infinite",
          }}
        >
          <svg className="w-12 h-12 text-accent" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </div>
      </div>

      {/* Texto que se revela lentamente */}
      <div className="absolute bottom-20 text-center animate-fadeInSlow">
        <p className="font-serif text-2xl text-rose-900 tracking-wide">Our 6 Months ♡</p>
      </div>

      <style jsx>{`
        @keyframes heartBeatLeft {
          0% {
            transform: translateY(-50%) translateX(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-50%) translateX(20px);
            opacity: 0;
          }
        }

        @keyframes heartBeatRight {
          0% {
            transform: translateY(-50%) translateX(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-50%) translateX(-20px);
            opacity: 0;
          }
        }

        @keyframes fadeInSlow {
          0% {
            opacity: 0;
          }
          60% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}
