import React from 'react';
import { PawPrint, MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800"
    >
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-white text-2xl font-bold tracking-tight">
            <PawPrint className="text-emerald-400" size={32} />
            <span>PetShop Amigo</span>
          </div>
          <p className="text-gray-400 font-light text-sm">
            Cuidado e carinho para o seu melhor amigo. Oferecemos os melhores serviços e produtos para a saúde e felicidade do seu pet.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white mb-4">Links Rápidos</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-violet-400 transition-colors duration-200 text-sm">Início</a></li>
            <li><a href="/servicos" className="hover:text-violet-400 transition-colors duration-200 text-sm">Serviços</a></li>
            <li><a href="/produtos" className="hover:text-violet-400 transition-colors duration-200 text-sm">Produtos</a></li>
            <li><a href="/contato" className="hover:text-violet-400 transition-colors duration-200 text-sm">Contato</a></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white mb-4">Contato</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-3 text-sm">
              <MapPin className="text-violet-400" size={20} />
              <span>Rua dos Pets, 123, Cidade Alegre - SP</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Phone className="text-violet-400" size={20} />
              <span>(11) 98765-4321</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Mail className="text-violet-400" size={20} />
              <span>contato@petshopamigo.com.br</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="text-center mt-12 text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} PetShop Amigo. Todos os direitos reservados.
      </div>
    </motion.footer>
  );
}