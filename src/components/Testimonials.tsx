'use client'

import { motion } from 'framer-motion'
import { Star, Quote, MessageCircle } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Marie Dubois',
      role: 'Étudiante en Master',
      university: 'Université de Pékin',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      content: 'Mandarin Global m\'a accompagnée dans toute ma démarche d\'admission. L\'équipe est professionnelle et attentionnée. J\'ai obtenu une bourse complète !',
      rating: 5,
      type: 'student'
    },
    {
      name: 'Thomas Martin',
      role: 'Touriste',
      destination: 'Circuit Pékin-Shanghai',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      content: 'Un voyage exceptionnel organisé par Mandarin Global. Les guides étaient excellents et l\'organisation parfaite. Je recommande vivement !',
      rating: 5,
      type: 'tourist'
    },
    {
      name: 'Sophie Chen',
      role: 'Étudiante en Licence',
      university: 'Université de Shanghai',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      content: 'Grâce à Mandarin Global, j\'ai pu réaliser mon rêve d\'étudier en Chine. L\'assistance visa et l\'accompagnement sur place sont excellents.',
      rating: 5,
      type: 'student'
    },
    {
      name: 'Pierre Durand',
      role: 'Touriste',
      destination: 'Découverte de la Grande Muraille',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      content: 'Une expérience inoubliable ! Mandarin Global a organisé un séjour sur mesure qui correspondait parfaitement à mes attentes.',
      rating: 5,
      type: 'tourist'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ce que disent nos <span className="text-gradient">clients</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez les témoignages de nos étudiants et touristes satisfaits
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-gray-50 rounded-2xl p-6 h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Quote Icon */}
                <div className="flex justify-end mb-4">
                  <Quote className="w-8 h-8 text-chinese-red opacity-60" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-chinese-gold fill-current" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    {testimonial.type === 'student' ? (
                      <p className="text-xs text-chinese-red font-medium">{testimonial.university}</p>
                    ) : (
                      <p className="text-xs text-amber-600 font-medium">{testimonial.destination}</p>
                    )}
                  </div>
                </div>

                {/* Type Badge */}
                <div className="mt-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    testimonial.type === 'student' 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-amber-100 text-amber-700'
                  }`}>
                    {testimonial.type === 'student' ? 'Étudiant' : 'Touriste'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">
            Rejoignez nos clients satisfaits et réalisez vos rêves en Chine
          </p>
          <a 
            href="https://wa.me/224611276552?text=Bonjour%20je%20suis%20intéressé(e)%20par%20vos%20programmes%20d'études%20en%20Chine"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Nous contacter maintenant</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials 