import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mandarin Global Travel & Education - Agence de voyage et études en Chine',
  description: 'Découvrez nos services de voyage et d\'études en Chine. Bourses, admissions universitaires, circuits touristiques et assistance complète.',
  keywords: 'Chine, études, voyage, bourses, université, tourisme, Mandarin Global, Guinée',
  icons: {
    icon: './icon.png',
    shortcut: './icon.png',
    apple: './apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
