import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FAQ from '@/components/FAQ'

export default function FAQPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-red-50 to-amber-50">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Questions <span className="text-gradient">Fréquentes</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Trouvez rapidement des réponses à vos questions sur les études et voyages en Chine
          </p>
        </div>
      </section>

      {/* FAQ Component */}
      <FAQ />

      <Footer />
    </main>
  )
} 