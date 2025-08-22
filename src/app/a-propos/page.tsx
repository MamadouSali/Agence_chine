import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function AProposPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-red-50 to-amber-50">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            À <span className="text-gradient">propos</span> de nous
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Mandarin Global est une agence guinéenne qui aide des jeunes à aller en Chine pour les études.
          </p>
        </div>
      </section>

      {/* Description simple */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">
              Notre <span className="text-gradient">Mission</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Mandarin Global est une agence guinéenne spécialisée dans l'accompagnement des jeunes étudiants 
              qui souhaitent poursuivre leurs études en Chine. Notre mission est de faciliter l'accès à 
              l'éducation chinoise en offrant un accompagnement complet et personnalisé.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Nous aidons les jeunes Guinéens à réaliser leur rêve d'étudier en Chine en les guidant 
              à travers toutes les étapes du processus : conseils, inscriptions, visas, et préparation 
              au départ.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Notre équipe expérimentée comprend les défis et les opportunités que représente 
              l'étude en Chine, et nous nous engageons à offrir un soutien de qualité pour 
              assurer la réussite de chaque étudiant.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
} 