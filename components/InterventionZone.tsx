'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiMapPin } from 'react-icons/fi'

export default function InterventionZone() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="zone" className="section-container bg-white" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <h2 className="section-title">Zone d'intervention</h2>
        <p className="section-subtitle">
          Intervention rapide et de qualité pour les habitants de Beaumont
        </p>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-12 items-center mt-8 sm:mt-10 md:mt-12">
          {/* Text Content */}
          <div className="space-y-4 sm:space-y-6 w-full text-center md:text-left order-2 md:order-1">
            <div className="flex flex-col md:flex-row md:items-start md:space-x-4 space-y-4 md:space-y-0">
              <div className="flex justify-center md:justify-start">
                <FiMapPin className="w-6 h-6 sm:w-8 sm:h-8 text-teal-500 flex-shrink-0" />
              </div>
              <div className="w-full">
                <h3 className="text-xl sm:text-2xl font-heading font-semibold text-gray-800 mb-3 sm:mb-4">
                  Beaumont (63110)
                </h3>
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
                  Mon cabinet infirmier à domicile couvre <strong>uniquement la commune de Beaumont</strong>. 
                  Ainsi, je peux garantir une intervention rapide et de qualité pour les habitants de Beaumont.
                </p>
                <div className="bg-teal-50 p-3 sm:p-4 rounded-lg mt-4">
                  <p className="text-sm sm:text-base text-gray-700">
                    <strong className="text-teal-600">Adresse :</strong><br />
                    40 Rue du Montant<br />
                    63110 Beaumont
                  </p>
                </div>
                <p className="text-sm sm:text-base text-gray-600 mt-4">
                  Je me déplace dans toute la commune de Beaumont pour vous apporter les soins nécessaires à votre domicile.
                </p>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="relative rounded-xl overflow-hidden shadow-lg h-64 sm:h-80 md:h-96 w-full order-1 md:order-2">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.5!2d3.0833!3d45.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDXCsDQ1JzAwLjAiTiAzwrAwNCc1OS44IkU!5e0!3m2!1sfr!2sfr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Carte de Beaumont (63110) - 40 Rue du Montant - Zone d'intervention"
              className="absolute inset-0"
            />
            <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 bg-white/95 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg shadow-md">
              <p className="text-xs sm:text-sm font-semibold text-gray-800">40 Rue du Montant</p>
              <p className="text-[10px] sm:text-xs text-gray-600">63110 Beaumont</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
