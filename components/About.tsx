'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { FiAward, FiHeart, FiShield } from 'react-icons/fi'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const competences = [
    {
      icon: FiAward,
      title: 'Soins techniques',
      description: 'Expertise dans tous les soins infirmiers à domicile',
    },
    {
      icon: FiHeart,
      title: 'Écoute attentive',
      description: 'Accompagnement bienveillant et personnalisé',
    },
    {
      icon: FiShield,
      title: 'Discrétion et confidentialité',
      description: 'Respect strict de la déontologie professionnelle',
    },
  ]

  return (
    <section id="a-propos" className="section-container bg-white" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <h2 className="section-title">À propos de moi</h2>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center mt-8 sm:mt-10 md:mt-12">
          {/* Text Content */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6 order-2 md:order-1">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Je suis Mélanie, infirmière à domicile à Beaumont. Mon métier, c'est bien plus qu'une profession pour moi : 
              c'est une véritable vocation. Chaque jour, je me rends au domicile de mes patients pour leur apporter les soins 
              dont ils ont besoin, dans le confort et l'intimité de leur foyer.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Ce qui me passionne dans ce métier, c'est la relation humaine. J'aime prendre le temps d'écouter, de comprendre 
              les besoins de chacun, et d'adapter mes soins en fonction de la personne. Pour moi, chaque patient est unique, 
              et je m'efforce toujours de créer un lien de confiance et de bienveillance.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Mon approche est simple : professionnalisme, écoute et respect. Je crois fermement que les soins à domicile 
              permettent de préserver l'autonomie et la dignité des personnes, tout en leur offrant un accompagnement de qualité. 
              C'est cette philosophie qui guide mon travail au quotidien.
            </p>
          </div>

          {/* Photo */}
          <div className="relative order-1 md:order-2 mb-6 md:mb-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative rounded-full overflow-hidden shadow-2xl aspect-square max-w-[280px] sm:max-w-sm md:max-w-md mx-auto"
            >
              <Image
                src="/melanie.jpeg"
                alt="Mélanie - Infirmière à domicile à Beaumont"
                width={500}
                height={500}
                className="w-full h-full object-cover"
                priority
              />
            </motion.div>
          </div>
        </div>

        {/* Compétences */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mt-10 sm:mt-12 md:mt-16">
          {competences.map((competence, index) => (
            <motion.div
              key={competence.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              className="card text-center"
            >
              <competence.icon className="w-10 h-10 sm:w-12 sm:h-12 text-teal-500 mx-auto mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-heading font-semibold text-gray-800 mb-2">
                {competence.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600">{competence.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
