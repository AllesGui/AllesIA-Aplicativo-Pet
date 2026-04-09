import React from 'react';
import { motion } from 'framer-motion';
import { type Service } from '../lib/data';

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon; // Componente do ícone
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03, boxShadow: "0 20px 25px -5px rgba(139, 92, 246, 0.25), 0 10px 10px -5px rgba(139, 92, 246, 0.1)" }}
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-xl border border-gray-700 overflow-hidden flex flex-col items-center text-center group"
    >
      <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden shadow-lg border border-gray-600">
        <img
          src={service.image.url}
          alt={service.image.alt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent"></div>
        <div className="absolute top-4 right-4 p-3 bg-violet-600/80 backdrop-blur-sm rounded-full shadow-lg">
          <Icon className="text-white" size={28} />
        </div>
      </div>
      <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-emerald-400 transition-colors">
        {service.name}
      </h3>
      <p className="text-gray-300 font-light text-base leading-relaxed">
        {service.description}
      </p>
      <button className="mt-6 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-full shadow-lg hover:from-emerald-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 active:scale-95">
        Saiba Mais
      </button>
    </motion.div>
  );
}