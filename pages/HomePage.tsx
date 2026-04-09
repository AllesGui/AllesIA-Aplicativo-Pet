import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PawPrint, Stethoscope, Scissors } from 'lucide-react';
import { ServiceCard } from '../components/ServiceCard';
import { services } from '../lib/data';

export default function HomePage() {
  const heroImage = { url: "https://images.pexels.com/photos/6235111/pexels-photo-6235111.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Adorável Pomeranian dog enjoying a checkup at the veterinary clinic with stethoscope nearby." };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-950 text-gray-100"
    >
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-center overflow-hidden">
        <img
          src={heroImage.url}
          alt={heroImage.alt}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative z-10 p-8 max-w-3xl space-y-6"
        >
          <h1 className="text-6xl font-extrabold tracking-tight text-white leading-tight">
            Seu Pet Merece o Melhor Cuidado
          </h1>
          <p className="text-xl text-gray-200 font-light max-w-2xl mx-auto">
            No PetShop Amigo, combinamos paixão por animais com serviços de excelência para garantir a saúde, felicidade e bem-estar do seu companheiro.
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <Link to="/servicos">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(139, 92, 246, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-full shadow-lg text-lg transform hover:brightness-110 transition-all duration-300"
              >
                Nossos Serviços
              </motion.button>
            </Link>
            <Link to="/produtos">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(16, 185, 129, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-full shadow-lg text-lg transform hover:brightness-110 transition-all duration-300"
              >
                Nossos Produtos
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-gray-900 px-8">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-extrabold tracking-tight text-white mb-6"
          >
            Quem Somos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-300 font-light max-w-3xl mx-auto leading-relaxed"
          >
            No PetShop Amigo, somos mais do que um pet shop; somos uma família dedicada ao bem-estar animal. Com uma equipe de profissionais apaixonados e experientes, oferecemos um ambiente seguro, acolhedor e cheio de amor para o seu pet. Nossa missão é proporcionar a melhor experiência, desde um banho relaxante até cuidados veterinários especializados.
          </motion.p>
          <div className="flex justify-center gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col items-center p-6 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 w-64"
            >
              <PawPrint className="text-emerald-400 mb-4" size={48} />
              <h3 className="text-xl font-bold text-white mb-2">Amor Incondicional</h3>
              <p className="text-gray-400 text-center text-sm">Tratamos cada pet como se fosse nosso, com carinho e dedicação.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-col items-center p-6 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 w-64"
            >
              <Stethoscope className="text-violet-400 mb-4" size={48} />
              <h3 className="text-xl font-bold text-white mb-2">Cuidado Profissional</h3>
              <p className="text-gray-400 text-center text-sm">Equipe qualificada e experiente em saúde e bem-estar animal.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex flex-col items-center p-6 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 w-64"
            >
              <Scissors className="text-cyan-400 mb-4" size={48} />
              <h3 className="text-xl font-bold text-white mb-2">Serviços Completos</h3>
              <p className="text-gray-400 text-center text-sm">Do banho à consulta, tudo que seu pet precisa em um só lugar.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-20 bg-gray-950 px-8">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-extrabold tracking-tight text-white text-center mb-12"
          >
            Nossos Serviços Mais Populares
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service, index) => ( // Mostra os 3 primeiros serviços
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link to="/servicos">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(139, 92, 246, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-full shadow-lg text-lg transform hover:brightness-110 transition-all duration-300"
              >
                Ver Todos os Serviços
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-700 to-cyan-700 px-8">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-extrabold tracking-tight text-white mb-6"
          >
            Agende um Horário para Seu Pet!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-emerald-100 font-light max-w-3xl mx-auto leading-relaxed mb-10"
          >
            Seja para um banho relaxante, uma tosa estilosa ou uma consulta veterinária, seu pet estará em boas mãos.
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(255, 255, 255, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-white text-emerald-700 font-bold rounded-full shadow-2xl text-xl transform hover:brightness-90 transition-all duration-300"
          >
            Entrar em Contato Agora
          </motion.button>
        </div>
      </section>
    </motion.div>
  );
}