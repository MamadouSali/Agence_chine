'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    )
  }

  const faqItems = [
    {
      question: 'Quels documents sont nécessaires pour étudier en Chine ?',
      answer: 'Vous aurez besoin de votre diplôme de fin d\'études secondaires, relevés de notes, lettre de motivation, certificat de langue chinoise (HSK) ou anglaise (IELTS/TOEFL), passeport valide, photos d\'identité, et formulaire de demande de visa étudiant.'
    },
    {
      question: 'Comment obtenir une bourse pour étudier en Chine ?',
      answer: 'La Chine propose plusieurs types de bourses : bourse gouvernementale chinoise (CSC) qui couvre les frais de scolarité, logement et une allocation mensuelle, bourses d\'excellence pour les étudiants brillants, et bourses d\'échange culturel.'
    },
    {
      question: 'Combien coûte un voyage en Chine ?',
      answer: 'Les coûts varient selon la durée et le niveau de confort souhaité. Un circuit de 10-15 jours coûte entre 1500€ et 3000€ par personne, incluant vols, hôtels, guides et transferts.'
    },
    {
      question: 'Quelles sont les meilleures universités chinoises ?',
      answer: 'Les meilleures universités incluent l\'Université de Pékin, l\'Université Tsinghua, l\'Université Fudan, et l\'Université de Shanghai. Nous vous aidons à choisir selon votre domaine d\'études.'
    },
    {
      question: 'Comment se déroule le processus d\'admission ?',
      answer: 'Notre processus comprend : consultation initiale, choix de l\'université, préparation du dossier, demande d\'admission, demande de bourse, et assistance visa. Nous vous accompagnons à chaque étape.'
    },
    {
      question: 'Quels sont les délais pour obtenir un visa étudiant ?',
      answer: 'Le processus de visa prend généralement 6-8 semaines. Il faut d\'abord obtenir l\'admission universitaire et le formulaire JW201/JW202, puis préparer le dossier de visa avec tous les documents requis.'
    },
    {
      question: 'Puis-je voyager en Chine sans parler mandarin ?',
      answer: 'Oui, absolument ! Nos circuits incluent des guides francophones et nous organisons tout pour que vous puissiez profiter pleinement de votre séjour sans barrière linguistique.'
    },
    {
      question: 'La Chine est-elle sûre pour les touristes ?',
      answer: 'La Chine est un pays très sûr pour les touristes et étudiants. Les grandes villes ont une excellente infrastructure et la police est très présente. Nous vous donnons tous les conseils de sécurité avant votre départ.'
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Questions <span className="text-gradient">Fréquentes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cliquez sur une question pour voir la réponse
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                {/* Question cliquable */}
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-chinese-red focus:ring-inset"
                >
                  <h3 className="text-xl font-bold text-gray-900 pr-4">
                    {item.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openItems.includes(index) ? (
                      <ChevronUp className="w-6 h-6 text-chinese-red" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>

                {/* Réponse animée */}
                <AnimatePresence>
                  {openItems.includes(index) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t border-gray-100">
                        <p className="text-gray-600 leading-relaxed pt-4">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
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
            Vous ne trouvez pas la réponse à votre question ?
          </p>
          <button className="btn-primary">
            Contactez notre équipe
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ 