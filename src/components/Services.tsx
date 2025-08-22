'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, MapPin, BookOpen } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: <GraduationCap className="w-12 h-12 text-chinese-red" />,
      title: "Bourses d'études",
      description: "Accédez aux meilleures bourses partielles et totales pour étudier en Chine",
      link: "/etudier"
    },
    {
      icon: <BookOpen className="w-12 h-12 text-chinese-red" />,
      title: "Admissions universitaires",
      description: "Inscription dans les universités chinoises prestigieuses pour tous les niveaux",
      link: "/etudier"
    },
    {
      icon: <Award className="w-12 h-12 text-chinese-red" />,
      title: "Programmes d'excellence",
      description: "Licence, Master et Doctorat dans les meilleures universités chinoises",
      link: "/etudier"
    },
    {
      icon: <MapPin className="w-12 h-12 text-chinese-red" />,
      title: "Assistance visa",
      description: "Accompagnement complet pour toutes vos démarches administratives",
      link: "/contact"
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nos <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mandarin Global vous accompagne dans votre projet d'études en Chine avec des services personnalisés et professionnels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <a
                href={service.link}
                className="inline-flex items-center text-chinese-red font-semibold hover:text-chinese-gold transition-colors duration-300"
              >
                En savoir plus
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="/etudier"
            className="btn-primary inline-block"
          >
            Découvrir tous nos programmes
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Services 