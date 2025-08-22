'use client'

import { motion } from 'framer-motion'
import { ChevronDown, MapPin, GraduationCap } from 'lucide-react'

const HeroBanner = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background avec votre image chine_back.jpg */}
      <div className="absolute inset-0 z-0">
        {/* Image de fond locale */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/chine_back1.png')"
          }}
        />
        
        {/* Overlay pour améliorer la lisibilité */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-chinese-gold">Étudier</span> en Chine
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Découvrez nos services exclusifs pour réaliser vos rêves d'études en Chine. 
            Bourses, admissions universitaires et accompagnement personnalisé.
          </p>

          {/* Services Icons */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex flex-col items-center space-y-2"
            >
              <GraduationCap className="w-12 h-12 text-chinese-gold" />
              <span className="text-sm font-medium">Études</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col items-center space-y-2"
            >
              <MapPin className="w-12 h-12 text-chinese-gold" />
              <span className="text-sm font-medium">Assistance</span>
            </motion.div>
          </div>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="btn-primary text-lg px-8 py-4 text-xl"
          >
            Découvrir nos offres
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white text-center"
        >
          <ChevronDown className="w-8 h-8 mx-auto mb-2" />
          <span className="text-sm">Découvrir plus</span>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroBanner 