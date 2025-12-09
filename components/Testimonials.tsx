'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi'

interface Testimonial {
  text: string
  author: string
  age?: string
}

const testimonials: Testimonial[] = [
  {
    text: 'Infirmière très douce et professionnelle, elle a su me rassurer après mon opération. Les soins sont effectués avec beaucoup de soin et d\'attention. Je recommande vivement.',
    author: 'Marie D.',
    age: '68 ans',
  },
  {
    text: 'Mélanie est une infirmière à l\'écoute et très compétente. Elle prend le temps d\'expliquer chaque geste et s\'assure que tout se passe bien. Intervention toujours ponctuelle.',
    author: 'Jean-Pierre M.',
    age: '72 ans',
  },
  {
    text: 'Excellent service ! Les soins sont réalisés dans les règles de l\'art, avec beaucoup de professionnalisme. Mélanie est très rassurante et discrète. Parfait pour les soins à domicile.',
    author: 'Sylvie L.',
    age: '55 ans',
  },
  {
    text: 'Une infirmière remarquable, à la fois compétente et humaine. Elle a su créer un lien de confiance dès la première visite. Les soins post-opératoires ont été parfaitement suivis.',
    author: 'Robert T.',
    age: '65 ans',
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="temoignages" className="section-container bg-teal-50" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <h2 className="section-title">Ils m'ont fait confiance</h2>
        <p className="section-subtitle">
          Témoignages de patients satisfaits de mes services
        </p>

        <div className="relative max-w-4xl mx-auto mt-8 sm:mt-10 md:mt-12 px-4 sm:px-0">
          <div className="relative h-auto min-h-[280px] sm:min-h-[320px] md:h-80">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="card text-center absolute inset-0 flex flex-col justify-center p-4 sm:p-6"
              >
                <div className="flex justify-center mb-3 sm:mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-base sm:text-lg md:text-xl text-gray-700 italic mb-4 sm:mb-6 leading-relaxed px-2">
                  "{testimonials[currentIndex].text}"
                </p>
                <div>
                  <p className="text-sm sm:text-base font-semibold text-gray-800">
                    {testimonials[currentIndex].author}
                  </p>
                  {testimonials[currentIndex].age && (
                    <p className="text-xs sm:text-sm text-gray-600">
                      {testimonials[currentIndex].age}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 md:-translate-x-12 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:bg-teal-50 transition-colors z-10"
            aria-label="Témoignage précédent"
          >
            <FiChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-teal-500" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 md:translate-x-12 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:bg-teal-50 transition-colors z-10"
            aria-label="Témoignage suivant"
          >
            <FiChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-teal-500" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-teal-500 w-8'
                    : 'bg-teal-300 hover:bg-teal-400'
                }`}
                aria-label={`Aller au témoignage ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
