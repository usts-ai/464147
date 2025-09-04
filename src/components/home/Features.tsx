import React from 'react';
import { motion } from 'framer-motion';
import { FaTruck, FaMoneyBillWave, FaShieldAlt, FaHeadset } from 'react-icons/fa';

const Features: React.FC = () => {
  const features = [
    {
      icon: <FaTruck className="text-3xl" />,
      title: "Livraison rapide",
      description: "Recevez vos commandes en moins de 2 heures dans votre zone de livraison.",
      color: "#4CAF50"
    },
    {
      icon: <FaMoneyBillWave className="text-3xl" />,
      title: "Prix compétitifs",
      description: "Des prix justes et des promotions régulières sur tous nos produits.",
      color: "#FF9800"
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: "Paiement sécurisé",
      description: "Vos paiements sont 100% sécurisés avec nos partenaires de confiance.",
      color: "#2196F3"
    },
    {
      icon: <FaHeadset className="text-3xl" />,
      title: "Service client 7j/7",
      description: "Notre équipe est disponible tous les jours pour répondre à vos questions.",
      color: "#E91E63"
    }
  ];

  // Animation des cartes
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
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

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Pourquoi nous choisir?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nous nous engageons à vous offrir la meilleure expérience de courses en ligne avec des services de qualité.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              variants={cardVariants}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto"
                style={{ backgroundColor: `${feature.color}10` }}
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                transition={{ 
                  scale: { type: "spring", stiffness: 300, damping: 15, delay: index * 0.1 },
                  rotate: { duration: 1, delay: 0.5 + index * 0.1 }
                }}
              >
                <span style={{ color: feature.color }}>{feature.icon}</span>
              </motion.div>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">{feature.title}</h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
