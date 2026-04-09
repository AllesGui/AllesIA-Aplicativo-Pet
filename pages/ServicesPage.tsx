import React from 'react';
import { motion } from 'framer-motion';
import { ServiceCard } from '../components/ServiceCard';
import { services } from '../lib/data';

export default function ServicesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-950 text-gray-100 py-20 pt-32"
    >
      <div className="container mx-auto px-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl font-extrabold tracking-tight text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400"
        >
          Nossos Serviços
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-300 font-light text-center max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          Oferecemos uma ampla gama de serviços para cuidar do seu pet com o máximo de carinho e profissionalismo.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: services.length * 0.1 }}
          className="text-center mt-20"
        >
          <h2 className="text-4xl font-bold tracking-tight text-white mb-6">
            Não encontrou o que procura?
          </h2>
          <p className="text-lg text-gray-300 font-light max-w-2xl mx-auto mb-8">
            Entre em contato conosco para discutir as necessidades específicas do seu pet. Estamos aqui para ajudar!
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(16, 185, 129, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-full shadow-lg text-lg transform hover:brightness-110 transition-all duration-300"
          >
            Fale Conosco
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}