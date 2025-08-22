import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { GraduationCap, FileText, Globe, Users, BookOpen } from 'lucide-react'

export default function EtudierPage() {
  const programs = [
    {
      title: 'Licence (Bachelor)',
      duration: '4 ans'
    },
    {
      title: 'Master',
      duration: '2-3 ans'
    },
    {
      title: 'Doctorat',
      duration: '3-4 ans'
    },
    {
      title: 'Formation de langue chinoise',
      duration: '1-2 ans'
    }
  ]



  const steps = [
    'Frais de candidature',
    'Documents scolaires',
    'Passport',
    'Photo d\'identité',
    'Examen médical'
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-red-50 to-amber-50">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">Étudier</span> en Chine
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Réalisez votre rêve d'études en Chine avec notre accompagnement complet. 
            Bourses, admissions universitaires et assistance personnalisée.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Consultation gratuite
            </button>
            <button className="btn-secondary">
              Découvrir nos programmes
            </button>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-chinese-red">500+</div>
              <div className="text-gray-600">Étudiants accompagnés</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-chinese-red">50+</div>
              <div className="text-gray-600">Universités partenaires</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-chinese-red">95%</div>
              <div className="text-gray-600">Taux de réussite</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-chinese-red">10+</div>
              <div className="text-gray-600">Années d'expérience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes d'études */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Nos <span className="text-gradient">Programmes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos programmes d'études adaptés à tous les niveaux
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <div key={program.title} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-chinese-red to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{program.title}</h3>
                  <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                    {program.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Processus d'admission */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Notre <span className="text-gradient">Processus</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un accompagnement étape par étape pour garantir votre réussite
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-chinese-red to-red-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-chinese-red to-red-700">
        <div className="container-custom text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à commencer votre aventure académique en Chine ?
          </h2>
          <p className="text-xl mb-8 text-red-100 max-w-3xl mx-auto">
            Rejoignez nos centaines d'étudiants satisfaits et réalisez votre rêve d'études en Chine
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-chinese-red font-semibold py-4 px-8 rounded-full hover:bg-gray-100 transition-colors duration-300">
              Consultation gratuite
            </button>
            <button className="border-2 border-white text-white font-semibold py-4 px-8 rounded-full hover:bg-white hover:text-chinese-red transition-all duration-300">
              Télécharger notre guide
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
} 