'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiPhone } from 'react-icons/fi'

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-texture"
    >
      {/* Background Gradient with texture */}
      <div className="absolute inset-0 z-0 hero-gradient" />

      {/* Watermark Logo */}
      <div className="absolute bottom-5 right-5 z-10 watermark-mobile-hidden pointer-events-none">
        <Image
          src="/logo.png"
          alt=""
          width={200}
          height={200}
          className="w-[180px] sm:w-[200px] md:w-[220px] h-auto object-contain"
          style={{
            opacity: 0.1,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-3 sm:px-4 md:px-6 lg:px-8 max-w-4xl mx-auto pt-20 pb-12 sm:pb-16 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-heading font-bold text-white mb-4 sm:mb-6 leading-tight whitespace-normal break-keep"
            style={{ 
              fontWeight: 700,
              fontSize: 'clamp(1.625rem, 5vw, 3.5rem)',
              lineHeight: '1.2',
              maxWidth: '100%',
              wordBreak: 'keep-all',
              overflowWrap: 'normal',
              whiteSpace: 'normal'
            }}
          >
            Infirmière à domicile à Beaumont
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white mb-6 sm:mb-8 md:mb-10 leading-relaxed"
            style={{ 
              opacity: 0.9,
              fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
              maxWidth: '85%',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            Des soins professionnels chez vous, en toute confiance
          </motion.p>
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="btn-primary inline-flex items-center space-x-2 sm:space-x-3"
            style={{ fontSize: 'clamp(0.875rem, 2vw, 1.125rem)' }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            <FiPhone className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Appelez Mélanie</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}