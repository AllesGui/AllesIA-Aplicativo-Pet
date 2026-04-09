import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { type Product } from '../lib/data';

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03, boxShadow: "0 20px 25px -5px rgba(16, 185, 129, 0.25), 0 10px 10px -5px rgba(16, 185, 129, 0.1)" }}
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-xl border border-gray-700 overflow-hidden flex flex-col group"
    >
      <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden shadow-lg border border-gray-600">
        <img
          src={product.image.url}
          alt={product.image.alt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent"></div>
        <div className="absolute top-4 right-4 p-3 bg-emerald-600/80 backdrop-blur-sm rounded-full shadow-lg">
          <ShoppingBag className="text-white" size={24} />
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-2 tracking-tight group-hover:text-violet-400 transition-colors">
        {product.name}
      </h3>
      <p className="text-gray-300 font-light text-sm flex-grow mb-4">
        {product.description}
      </p>
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-700/50">
        <span className="text-2xl font-bold text-emerald-400">
          R$ {product.price.toFixed(2).replace('.', ',')}
        </span>
        <button className="px-5 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm">
          Comprar
        </button>
      </div>
    </motion.div>
  );
}