import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  // Animations pour les textes
  const textVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.01, -0.05, 0.95]
      }
    }
  };

  // Animation pour le bouton
  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.2)",
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 10
      }
    },
    tap: { scale: 0.95 }
  };

  // Animation pour les images de produits flottants
  const floatingProductsVariants = {
    initial: { y: 0, opacity: 0 },
    animate: (custom: number) => ({
      y: [0, -15, 0],
      opacity: 1,
      transition: {
        y: {
          repeat: Infinity,
          duration: 3,
          ease: [0.43, 0.13, 0.23, 0.96],
          delay: custom * 0.3
        },
        opacity: {
          duration: 0.8,
          delay: custom * 0.2
        }
      }
    })
  };

  const products = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1457296795659-6f458be7a874?w=150&h=150&auto=format&fit=crop",
      left: "10%",
      top: "60%"
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=150&h=150&auto=format&fit=crop",
      left: "75%",
      top: "20%"
    },
    {
      id: 3,
      img: "https://images.unsplash.com/photo-1609606972003-0d424e5c498a?w=150&h=150&auto=format&fit=crop",
      left: "80%",
      top: "70%"
    },
    {
      id: 4,
      img: "https://images.unsplash.com/photo-1515077678510-ce3bdf418862?w=150&h=150&auto=format&fit=crop",
      left: "5%",
      top: "25%"
    }
  ];

  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-r from-[#feeefe] via-[#fff5f5] to-[#fff7ee] pt-16">
      <div className="container mx-auto px-4 py-16 md:py-20 flex flex-col lg:flex-row items-center z-10">
        <div className="w-full lg:w-1/2 mb-12 lg:mb-0 text-center lg:text-left">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-800"
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            Vos courses fraîches <br/>
            <span className="text-[#E60023]">livrées chez vous</span>
          </motion.h1>
          
          <motion.p
            className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0"
            initial="hidden"
            animate="visible"
            variants={textVariants}
            transition={{ delay: 0.2 }}
          >
            Découvrez notre sélection de produits frais et de qualité, livrés à domicile en moins de 2 heures.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            initial="hidden"
            animate="visible"
            variants={textVariants}
            transition={{ delay: 0.4 }}
          >
            <motion.button
              className="px-8 py-3 bg-[#E60023] text-white rounded-full text-lg font-medium"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Commencer mes courses
            </motion.button>
            
            <motion.button
              className="px-8 py-3 bg-transparent border-2 border-gray-800 text-gray-800 rounded-full text-lg font-medium"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Voir nos promotions
            </motion.button>
          </motion.div>
          
          <motion.div 
            className="flex items-center justify-center lg:justify-start mt-10 text-sm text-gray-700 space-x-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex items-center">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span>Livraison rapide</span>
            </div>
            
            <div className="flex items-center">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span>Paiement sécurisé</span>
            </div>
            
            <div className="hidden md:flex items-center">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-yellow-100 mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <span>Produits frais</span>
            </div>
          </motion.div>
        </div>
        
        <div className="w-full lg:w-1/2 relative min-h-[400px]">
          <motion.div
            className="relative w-full h-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop" 
              alt="Fresh groceries" 
              className="w-4/5 mx-auto rounded-2xl shadow-2xl"
              style={{ zIndex: 1 }}
              whileHover={{ rotate: -2, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
            
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className="absolute w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden shadow-lg"
                style={{
                  left: product.left,
                  top: product.top,
                  zIndex: 2
                }}
                custom={index}
                initial="initial"
                animate="animate"
                variants={floatingProductsVariants}
              >
                <img 
                  src={product.img} 
                  alt={`Product ${product.id}`} 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Forme décorative */}
      <motion.div
        className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-[#E60023]/10"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{
          repeat: Infinity,
          duration: 8
        }}
      />
      
      <motion.div
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#4CAF50]/10"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          repeat: Infinity,
          duration: 10
        }}
      />
    </div>
  );
};

export default Hero;
