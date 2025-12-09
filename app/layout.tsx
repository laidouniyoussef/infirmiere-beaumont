import type { Metadata } from 'next'
import { Roboto, Montserrat } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
})

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-montserrat',
})

export const metadata: Metadata = {
  title: 'Infirmière à Domicile – Mélanie | Soins infirmiers à Beaumont (63110)',
  description: 'Infirmière Diplômée d\'État à domicile à Beaumont - 40 Rue du Montant. Injections, pansements, perfusions, soins post-opératoires et prises de sang. Intervention rapide et professionnelle. Rendez-vous par téléphone uniquement : 06 75 02 71 50.',
  keywords: 'infirmière Beaumont, infirmière à domicile Beaumont, soins infirmiers à domicile Beaumont, 40 Rue du Montant, infirmière à domicile 63110, injections à domicile, pansements Beaumont, perfusions domicile, soins infirmiers Clermont-Ferrand',
  authors: [{ name: 'Mélanie' }],
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Infirmière à Domicile – Mélanie | Beaumont (63110)',
    description: 'Infirmière Diplômée d\'État à domicile à Beaumont - 40 Rue du Montant. Soins professionnels et bienveillants. Rendez-vous par téléphone : 06 75 02 71 50.',
    type: 'website',
    locale: 'fr_FR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
      </head>
      <body className={`${roboto.variable} ${montserrat.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
