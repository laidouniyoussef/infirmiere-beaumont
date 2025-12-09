'use client'

import { FiPhone, FiMapPin } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h3 className="text-white font-heading font-semibold text-base sm:text-lg mb-3 sm:mb-4">
              Contact
            </h3>
            <div className="space-y-2 sm:space-y-3">
              <a
                href="tel:+33675027150"
                className="flex items-center justify-center md:justify-start space-x-2 sm:space-x-3 hover:text-teal-400 transition-colors text-sm sm:text-base"
              >
                <FiPhone className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>06 75 02 71 50</span>
              </a>
              <div className="flex items-center justify-center md:justify-start space-x-2 sm:space-x-3 text-sm sm:text-base">
                <FiMapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                <div>
                  <p>40 Rue du Montant</p>
                  <p>63110 Beaumont</p>
                </div>
              </div>
              <div className="text-xs sm:text-sm text-gray-400 pt-1 sm:pt-2">
                <p>Horaires : 6h - 22h (tous les jours)</p>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div className="text-center md:text-left">
            <h3 className="text-white font-heading font-semibold text-base sm:text-lg mb-3 sm:mb-4">
              Mentions légales
            </h3>
            <div className="space-y-2 text-xs sm:text-sm">
              <a
                href="#mentions-legales"
                className="block hover:text-teal-400 transition-colors"
              >
                Mentions légales
              </a>
              <a
                href="#confidentialite"
                className="block hover:text-teal-400 transition-colors"
              >
                Politique de confidentialité (RGPD)
              </a>
              <p className="mt-3 sm:mt-4 text-[10px] sm:text-xs text-gray-500 italic">
                Ce site ne s'agit pas de publicité mais d'un site d'information 
                conforme aux règles professionnelles (article R.4312-37 CSP).
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 sm:pt-8 text-center text-xs sm:text-sm">
          <p className="px-2">
            © {currentYear} Mélanie, Infirmière Libérale à Domicile - 40 Rue du Montant, 63110 Beaumont
          </p>
        </div>
      </div>
    </footer>
  )
}
