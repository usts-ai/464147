import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { products, categories, Product } from '../../data/products';
import { FaShoppingCart, FaHeart, FaStar } from 'react-icons/fa';

const FeaturedProducts: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  // Filtrer les produits par catégorie
  const filteredProducts = selectedCategory === 'Tous' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  // Animation pour les catégories
  const categoryVariants = {
    hover: {
      scale: 1.05,
      backgroundColor: "#E60023",
      color: "#FFFFFF",
      transition: { type: "tween" as const, duration: 0.2 }
    }
  };

  // Animation pour l'apparition des produits
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const productVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15
      }
    }
  };

  // Animation pour la carte de produit
  const cardVariants = {
    hover: {
      y: -10,
      boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 20
      }
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nos Produits Frais</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de produits frais de qualité, soigneusement choisis pour vous offrir le meilleur.
          </p>
        </motion.div>

        {/* Filtres de catégories */}
        <div className="mb-10 flex justify-center flex-wrap gap-2">
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category 
                  ? 'bg-[#E60023] text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
              onClick={() => setSelectedCategory(category)}
              variants={categoryVariants}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Grille de produits */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-lg overflow-hidden"
              variants={productVariants}
              whileHover="hover"
              custom={cardVariants}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="relative overflow-hidden h-56">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                
                {(product.discount || 0) > 0 && (
                  <motion.div
                    className="absolute top-2 left-2 bg-[#E60023] text-white text-xs font-bold py-1 px-2 rounded"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    -{product.discount}€
                  </motion.div>
                )}

                {/* Actions du produit (visibles au survol) */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 p-3 flex justify-center space-x-2"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ 
                    y: hoveredProduct === product.id ? 0 : 100,
                    opacity: hoveredProduct === product.id ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.button
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-800 hover:bg-[#E60023] hover:text-white transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaShoppingCart />
                  </motion.button>
                  
                  <motion.button
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-800 hover:bg-[#E60023] hover:text-white transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaHeart />
                  </motion.button>
                </motion.div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-800 text-lg truncate">{product.name}</h3>
                  
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    {(product.discount || 0) > 0 ? (
                      <>
                        <span className="text-lg font-bold text-[#E60023]">
                          {(product.price - (product.discount || 0)).toFixed(2)}€
                        </span>
                        <span className="text-sm text-gray-400 line-through ml-2">
                          {product.price.toFixed(2)}€
                        </span>
                      </>
                    ) : (
                      <span className="text-lg font-bold text-gray-800">{product.price.toFixed(2)}€</span>
                    )}
                  </div>
                  
                  <motion.button
                    className="bg-[#E60023] text-white py-1 px-3 rounded-full text-sm font-medium flex items-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Ajouter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
