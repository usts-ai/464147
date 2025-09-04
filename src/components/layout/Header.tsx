import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaSearch, FaUser } from 'react-icons/fa';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  
  // Animation pour le header qui change lors du défilement
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Simuler un panier avec des éléments
    const timer = setTimeout(() => {
      setCartCount(Math.floor(Math.random() * 5) + 1);
    }, 2000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <motion.span className="text-2xl md:text-3xl font-bold text-[#E60023] mr-2">
              FraisMart
            </motion.span>
            <motion.span 
              className={`hidden md:inline-block font-light ${isScrolled ? 'text-gray-700' : 'text-gray-800'}`}
            >
              Supermarché en ligne
            </motion.span>
          </motion.div>

          {/* Navigation principale */}
          <nav className="hidden md:block">
            <ul className="flex space-x-6">
              {['Accueil', 'Produits', 'Promotions', 'À propos', 'Contact'].map((item) => (
                <motion.li 
                  key={item}
                  whileHover={{ scale: 1.1, color: '#E60023' }}
                  className={`font-medium cursor-pointer ${isScrolled ? 'text-gray-700' : 'text-gray-800'}`}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Actions utilisateur */}
          <div className="flex items-center space-x-4">
            <motion.div 
              className="relative cursor-pointer"
              whileHover={{ scale: 1.1 }}
            >
              <FaSearch className={`text-xl ${isScrolled ? 'text-gray-700' : 'text-gray-800'}`} />
            </motion.div>
            
            <motion.div 
              className="relative cursor-pointer"
              whileHover={{ scale: 1.1 }}
            >
              <FaUser className={`text-xl ${isScrolled ? 'text-gray-700' : 'text-gray-800'}`} />
            </motion.div>
            
            <motion.div 
              className="relative cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaShoppingCart className={`text-xl ${isScrolled ? 'text-gray-700' : 'text-gray-800'}`} />
              {cartCount > 0 && (
                <motion.div 
                  className="absolute -top-2 -right-2 bg-[#E60023] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                >
                  {cartCount}
                </motion.div>
              )}
            </motion.div>
            
            {/* Menu hamburger pour mobile */}
            <motion.div 
              className="md:hidden cursor-pointer"
              whileTap={{ scale: 0.9 }}
            >
              <div className="w-6 h-0.5 bg-gray-800 mb-1"></div>
              <div className="w-6 h-0.5 bg-gray-800 mb-1"></div>
              <div className="w-6 h-0.5 bg-gray-800"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
