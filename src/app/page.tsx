'use client'

import Header from '@/components/Header'
import HeroBanner from '@/components/HeroBanner'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroBanner />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  )
}
