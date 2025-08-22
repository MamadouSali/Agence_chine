'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Phone, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulation d'envoi
    setTimeout(() => {
      setIsSubmitted(true)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      })
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Téléphone',
      value: '+224 611276552',
      description: 'Lun-Ven: 9h-18h'
    },
    {
      icon: MapPin,
      title: 'Adresse',
      value: 'Conakry Guinée',
      description: 'Notre bureau principal'
    },
    {
      icon: Clock,
      title: 'Horaires',
      value: 'Lundi - Vendredi',
      description: '9h00 - 18h00'
    }
  ]

  const services = [
    'Études en Chine',
    'Voyages et circuits',
    'Bourses d\'études',
    'Assistance visa',
    'Cours de mandarin',
    'Autre'
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-red-50 to-amber-50">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">Contactez</span>-nous
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Prêt à commencer votre aventure en Chine ? Notre équipe d'experts est là pour vous accompagner 
            dans tous vos projets d'études et de voyages.
          </p>
        </div>
      </section>

      {/* Informations de contact */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div key={info.title} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-chinese-red to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                <div className="text-chinese-red font-semibold mb-1">{info.value}</div>
                <div className="text-gray-600 text-sm">{info.description}</div>
              </div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <div className="text-center">
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <MessageCircle className="w-8 h-8 text-green-600" />
                <h3 className="text-2xl font-bold text-green-800">Contact WhatsApp Direct</h3>
              </div>
              <p className="text-green-700 mb-6">
                Pour une réponse immédiate, contactez-nous directement sur WhatsApp
              </p>
              <a 
                href="https://wa.me/224611276552?text=Bonjour%20je%20suis%20intéressé(e)%20par%20vos%20programmes%20d'études%20en%20Chine"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-300 flex items-center space-x-2 mx-auto inline-block"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Ouvrir WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire de contact */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Formulaire */}
            <div>
              <h2 className="text-3xl font-bold mb-8">
                Envoyez-nous un <span className="text-gradient">message</span>
              </h2>
              
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-green-800 mb-2">Message envoyé !</h3>
                  <p className="text-green-700 mb-6">
                    Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-full transition-colors duration-300"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-chinese-red focus:border-transparent transition-all duration-300"
                        placeholder="Votre prénom"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Nom *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-chinese-red focus:border-transparent transition-all duration-300"
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-chinese-red focus:border-transparent transition-all duration-300"
                        placeholder="votre@email.com"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-chinese-red focus:border-transparent transition-all duration-300"
                        placeholder="Votre numéro"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Service d'intérêt *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-chinese-red focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Sélectionnez un service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-chinese-red focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Décrivez votre projet ou posez votre question..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Envoyer le message</span>
                  </button>
                </form>
              )}
            </div>

            {/* Informations complémentaires */}
            <div>
              <h2 className="text-3xl font-bold mb-8">
                Pourquoi nous <span className="text-gradient">contacter</span> ?
              </h2>
              
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Consultation gratuite</h3>
                  <p className="text-gray-600 mb-4">
                    Bénéficiez d'une consultation personnalisée avec nos experts pour évaluer 
                    votre projet et vous orienter vers les meilleures solutions.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-chinese-red rounded-full mr-3"></div>
                      Évaluation de votre profil
                    </li>
                    <li className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-chinese-red rounded-full mr-3"></div>
                      Conseils personnalisés
                    </li>
                    <li className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-chinese-red rounded-full mr-3"></div>
                      Plan d'action détaillé
                    </li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Accompagnement complet</h3>
                  <p className="text-gray-600 mb-4">
                    De la première consultation jusqu'à votre arrivée en Chine, 
                    nous vous accompagnons à chaque étape de votre projet.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                      Préparation du dossier
                    </li>
                    <li className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                      Suivi administratif
                    </li>
                    <li className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                      Préparation au départ
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-chinese-red to-red-700 p-6 rounded-2xl text-white">
                  <h3 className="text-xl font-bold mb-3">Urgence ?</h3>
                  <p className="mb-4 text-red-100">
                    Pour les demandes urgentes, contactez-nous directement par téléphone 
                    ou WhatsApp pour une réponse immédiate.
                  </p>
                  <div className="flex space-x-4">
                    <a 
                      href="tel:+224611276552"
                      className="bg-white text-chinese-red font-semibold py-2 px-4 rounded-full hover:bg-gray-100 transition-colors duration-300 text-sm inline-block"
                    >
                      Appeler maintenant
                    </a>
                    <a 
                      href="https://wa.me/224611276552?text=Bonjour%20je%20suis%20intéressé(e)%20par%20vos%20programmes%20d'études%20en%20Chine"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-2 border-white text-white font-semibold py-2 px-4 rounded-full hover:bg-white hover:text-chinese-red transition-all duration-300 text-sm inline-block"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ rapide */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Questions <span className="text-gradient">fréquentes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trouvez rapidement des réponses aux questions les plus courantes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Combien de temps pour obtenir une réponse ?</h3>
              <p className="text-gray-600">
                Nous répondons généralement dans les 24h ouvrables. Pour les demandes urgentes, 
                utilisez notre numéro de téléphone ou WhatsApp.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">La consultation est-elle vraiment gratuite ?</h3>
              <p className="text-gray-600">
                Oui, la première consultation est entièrement gratuite. Nous évaluons votre projet 
                sans engagement de votre part.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Puis-je vous rencontrer en personne ?</h3>
              <p className="text-gray-600">
                Absolument ! Nous proposons des rendez-vous en personne dans nos bureaux de Conakry, 
                ou par visioconférence si vous préférez.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Quels documents préparer ?</h3>
              <p className="text-gray-600">
                Pour la première consultation, aucun document n'est nécessaire. Nous vous dirons 
                exactement ce qu'il faut selon votre projet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
} 