'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Facebook, MessageCircle } from 'lucide-react'
import Link from 'next/link'

const Footer = () => {
  const quickLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Étudier en Chine', href: '/etudier' },
    { name: 'FAQ', href: '/faq' },
    { name: 'À propos', href: '/a-propos' },
    { name: 'Contact', href: '/contact' }
  ]

  const services = [
    { name: 'Bourses d\'études', href: '/etudier' },
    { name: 'Admissions universitaires', href: '/etudier' },
    { name: 'Programmes d\'excellence', href: '/etudier' },
    { name: 'Assistance visa', href: '/contact' }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo et Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-16 h-16 rounded-lg overflow-hidden">
                <img 
                  src="/images/icon.png" 
                  alt="Mandarin Global" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold">Mandarin Global</h3>
                <p className="text-gray-400 text-sm">Travel & Education</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Votre partenaire de confiance pour réaliser vos rêves d'études en Chine. 
              Nous vous accompagnons dans toutes vos démarches avec professionnalisme et expertise.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Liens Rapides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-6">Liens Rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-chinese-gold transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-6">Nos Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-chinese-gold transition-colors duration-300"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-chinese-gold mt-1 flex-shrink-0" />
                <p className="text-gray-400">
                  Guinée-Conakry
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-chinese-gold flex-shrink-0" />
                <p className="text-gray-400">+224 611276552</p>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h5 className="text-md font-semibold mb-4">Newsletter</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-chinese-gold text-white"
                />
                <button className="bg-chinese-red hover:bg-red-700 px-4 py-2 rounded-r-lg transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Mandarin Global Travel & Education. Tous droits réservés.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-gray-400 hover:text-chinese-gold text-sm transition-colors duration-300">
                Mentions légales
              </Link>
              <Link href="#" className="text-gray-400 hover:text-chinese-gold text-sm transition-colors duration-300">
                Politique de confidentialité
              </Link>
              <Link href="#" className="text-gray-400 hover:text-chinese-gold text-sm transition-colors duration-300">
                Conditions d'utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 