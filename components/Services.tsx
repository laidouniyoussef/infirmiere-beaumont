'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  FiDroplet,
  FiLayers,
  FiActivity,
  FiScissors,
  FiDroplet as FiBlood,
  FiHeart,
  FiEye,
} from 'react-icons/fi'

interface Service {
  icon: React.ElementType
  title: string
  description: string
}

const services: Service[] = [
  {
    icon: FiDroplet,
    title: 'Injections',
    description: 'Injections intramusculaires, sous-cutanées (insuline) et intraveineuses réalisées sur prescription médicale.',
  },
  {
    icon: FiLayers,
    title: 'Pansements simples et complexes',
    description: 'Pansements simples ou complexes, soins de plaies aigües et chroniques, suivi de cicatrisation post-chirurgie.',
  },
  {
    icon: FiScissors,
    title: 'Soins post-opératoires',
    description: 'Ablation de points de suture ou agrafes, surveillance post-opératoire, gestion de la douleur.',
  },
  {
    icon: FiActivity,
    title: 'Perfusions à domicile',
    description: 'Pose et surveillance de perfusions à domicile (antibiotiques, nutrition, hydratation).',
  },
  {
    icon: FiBlood,
    title: 'Prises de sang et prélèvements',
    description: 'Prélèvements sanguins et autres analyses effectués au domicile, évitant un déplacement en laboratoire.',
  },
  {
    icon: FiLayers,
    title: 'Soins de plaies aiguës / chroniques',
    description: 'Soins spécialisés pour plaies aiguës et chroniques, suivi de cicatrisation et prévention des complications.',
  },
  {
    icon: FiHeart,
    title: 'Aide au nursing',
    description: 'Toilette, prévention d\'escarres, accompagnement dans les gestes de la vie quotidienne.',
  },
  {
    icon: FiEye,
    title: 'Surveillance des constantes',
    description: 'Surveillance de la tension artérielle (TA), suivi de la glycémie, monitoring des paramètres vitaux.',
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="section-container bg-beige-50" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <h2 className="section-title">Services</h2>
        <p className="section-subtitle">
          Soins infirmiers à domicile adaptés à vos besoins, réalisés avec professionnalisme et bienveillance.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mt-8 sm:mt-10 md:mt-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ 
                delay: index * 0.05, 
                duration: 0.5 
              }}
              className="card group w-full"
              whileHover={{ scale: 1.02 }}
            >
              <service.icon className="w-8 h-8 sm:w-10 sm:h-10 text-teal-500 mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-lg sm:text-xl font-heading font-semibold text-gray-800 mb-2 sm:mb-3">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
