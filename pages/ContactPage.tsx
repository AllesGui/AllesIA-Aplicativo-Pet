import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-950 text-gray-100 py-20 pt-32"
    >
      <div className="container mx-auto px-8 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl font-extrabold tracking-tight text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400"
        >
          Fale Conosco
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-300 font-light text-center max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          Adoraríamos ouvir você! Entre em contato para dúvidas, agendamentos ou para nos enviar um feedback.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-xl border border-gray-700 space-y-6"
          >
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Nosso Endereço</h2>
            <div className="flex items-center gap-4 text-gray-300">
              <MapPin className="text-violet-400" size={28} />
              <p className="text-lg font-light">Rua dos Pets, 123<br />Cidade Alegre - SP, 12345-678</p>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Nosso Contato</h2>
            <div className="flex items-center gap-4 text-gray-300">
              <Phone className="text-emerald-400" size={28} />
              <p className="text-lg font-light">(11) 98765-4321</p>
            </div>
            <div className="flex items-center gap-4 text-gray-300">
              <Mail className="text-cyan-400" size={28} />
              <p className="text-lg font-light">contato@petshopamigo.com.br</p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-xl border border-gray-700 space-y-6"
          >
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Envie-nos uma Mensagem</h2>
            <div>
              <label htmlFor="name" className="block text-gray-300 text-sm font-medium mb-2">Nome</label>
              <input
                type="text"
                id="name"
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-300 text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                id="email"
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
                placeholder="seu.email@exemplo.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-300 text-sm font-medium mb-2">Mensagem</label>
              <textarea
                id="message"
                rows={5}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
                placeholder="Sua mensagem..."
              ></textarea>
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 transform"
            >
              Enviar Mensagem
            </motion.button>
          </motion.form>
        </div>
      </div>
    </motion.div>
  );
}