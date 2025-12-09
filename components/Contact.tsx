'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiPhone, FiClock } from 'react-icons/fi'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="section-container bg-white" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <h2 className="section-title">Contactez-moi</h2>
        <p className="section-subtitle">
          Les rendez-vous se prennent <strong>uniquement par téléphone</strong>. 
          N'hésitez pas à m'appeler pour toute question ou pour planifier une intervention à domicile.
        </p>

        <div className="max-w-2xl mx-auto mt-8 sm:mt-10 md:mt-12">
          <div className="card text-center space-y-6 sm:space-y-8">
            {/* Phone Number */}
            <div>
              <div className="flex justify-center mb-4 sm:mb-6">
                <div className="bg-teal-100 p-3 sm:p-4 rounded-full">
                  <FiPhone className="w-10 h-10 sm:w-12 sm:h-12 text-teal-500" />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-semibold text-gray-800 mb-3 sm:mb-4">
                Appelez-moi
              </h3>
              <a
                href="tel:+33675027150"
                className="btn-primary inline-flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4"
                style={{ fontSize: 'clamp(0.875rem, 2vw, 1.25rem)' }}
              >
                <FiPhone className="w-5 h-5 sm:w-6 sm:h-6" />
                <span>06 75 02 71 50</span>
              </a>
              <p className="text-sm sm:text-base text-gray-600 mt-3 sm:mt-4">
                Cliquez sur le numéro ou composez-le directement
              </p>
            </div>

            {/* Hours */}
            <div className="border-t border-gray-200 pt-6 sm:pt-8">
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-3 mb-3 sm:mb-4">
                <FiClock className="w-5 h-5 sm:w-6 sm:h-6 text-teal-500" />
                <h3 className="text-lg sm:text-xl font-heading font-semibold text-gray-800">
                  Horaires d'appel
                </h3>
              </div>
              <p className="text-base sm:text-lg text-gray-700">
                Cabinet ouvert <strong>tous les jours</strong>
              </p>
              <p className="text-xl sm:text-2xl font-bold text-teal-600 mt-2">
                De 6h à 22h
              </p>
              <p className="text-xs sm:text-sm text-gray-600 mt-2">
                Pour les appels téléphoniques et la prise de rendez-vous
              </p>
            </div>

            {/* Important Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 sm:p-6 mt-6 sm:mt-8">
              <p className="text-xs sm:text-sm text-gray-700">
                <strong>⚠️ Important :</strong> Les rendez-vous se prennent <strong>uniquement par téléphone</strong>. 
                Je ne prends pas les rendez-vous par email.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}