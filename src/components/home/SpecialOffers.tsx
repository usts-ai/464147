import React from 'react';
import { motion } from 'framer-motion';

const SpecialOffers: React.FC = () => {
  const offers = [
    {
      id: 1,
      title: "Livraison gratuite",
      description: "Pour toute commande supérieure à 50€",
      background: "bg-gradient-to-r from-purple-500 to-indigo-600",
      image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=300&h=300&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "-20% sur les fruits frais",
      description: "Offre valable ce week-end uniquement",
      background: "bg-gradient-to-r from-green-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?w=300&h=300&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "3 produits achetés = 1 offert",
      description: "Sur toute notre gamme de produits bio",
      background: "bg-gradient-to-r from-orange-500 to-red-500",
      image: "https://images.unsplash.com/photo-1611071548559-84c7ef3b31a5?w=300&h=300&auto=format&fit=crop"
    }
  ];

  // Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const offerVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Offres Spéciales</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ne manquez pas nos offres et promotions exclusives pour économiser sur vos courses.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {offers.map((offer) => (
            <motion.div
              key={offer.id}
              className={`rounded-xl overflow-hidden shadow-lg ${offer.background} text-white relative h-[200px] md:h-[250px]`}
              variants={cardVariants}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.2)" }}
            >
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-30"></div>
                <img 
                  src={offer.image} 
                  alt={offer.title} 
                  className="w-full h-full object-cover opacity-60"
                />
              </div>
              
              <div className="relative h-full p-6 flex flex-col justify-between z-10">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                  <p className="text-white/80">{offer.description}</p>
                </div>
                
                <motion.button 
                  className="self-start mt-4 bg-white text-gray-900 px-6 py-2 rounded-full font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  En profiter
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SpecialOffers;
