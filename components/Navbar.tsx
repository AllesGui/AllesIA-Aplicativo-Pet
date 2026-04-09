import React from 'react';
import { Link } from 'react-router-dom';
import { PawPrint } from 'lucide-react';
import { motion } from 'framer-motion';

export function Navbar() {
  const navItems = [
    { name: 'Início', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Produtos', path: '/produtos' },
    { name: 'Contato', path: '/contato' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      className="bg-gradient-to-r from-violet-800 to-indigo-800 backdrop-blur-xl bg-opacity-80 p-4 shadow-lg fixed w-full z-50"
    >
      <div className="container mx-auto flex justify-between items-center px-4">
        <Link to="/" className="flex items-center gap-2 text-white text-2xl font-bold tracking-tight">
          <PawPrint className="text-emerald-300" size={32} />
          <span>PetShop Amigo</span>
        </Link>
        <ul className="flex space-x-6">
          {navItems.map((item) => (
            <motion.li
              key={item.name}
              whileHover={{ scale: 1.05, color: '#a78bfa' }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to={item.path}
                className="text-gray-100 hover:text-violet-300 transition-colors duration-200 font-medium text-lg"
              >
                {item.name}
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}