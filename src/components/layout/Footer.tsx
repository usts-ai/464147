import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterest, FaYoutube } from 'react-icons/fa';

const Footer: React.FC = () => {
  const socialIcons = [
    { Icon: FaFacebookF, color: '#1877F2' },
    { Icon: FaTwitter, color: '#1DA1F2' },
    { Icon: FaInstagram, color: '#E4405F' },
    { Icon: FaPinterest, color: '#E60023' },
    { Icon: FaYoutube, color: '#FF0000' }
  ];

  // Animations pour les éléments du footer
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const childVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <footer className="bg-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Section À propos */}
          <motion.div variants={childVariants}>
            <h3 className="text-xl font-bold mb-4 text-gray-800">FraisMart</h3>
            <p className="text-gray-600 mb-4">
              Votre supermarché en ligne proposant des produits frais et de qualité, 
              livrés directement chez vous avec un service client exceptionnel.
            </p>
            <div className="flex space-x-3">
              {socialIcons.map(({ Icon, color }, index) => (
                <motion.div 
                  key={index}
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm"
                  whileHover={{ scale: 1.2, boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)' }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon style={{ color }} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Liens Utiles */}
          <motion.div variants={childVariants}>
            <h3 className="text-xl font-bold mb-4 text-gray-800">Liens Utiles</h3>
            <ul className="space-y-2">
              {['Accueil', 'Nos Produits', 'Promotions', 'Comment ça marche', 'FAQ'].map(item => (
                <motion.li 
                  key={item}
                  className="text-gray-600 hover:text-[#E60023] cursor-pointer"
                  whileHover={{ x: 5 }}
                  transition={{ type: "tween" }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Informations */}
          <motion.div variants={childVariants}>
            <h3 className="text-xl font-bold mb-4 text-gray-800">Informations</h3>
            <ul className="space-y-2">
              {['À Propos', 'Conditions Générales', 'Politique de Confidentialité', 'Livraison', 'Contactez-nous'].map(item => (
                <motion.li 
                  key={item}
                  className="text-gray-600 hover:text-[#E60023] cursor-pointer"
                  whileHover={{ x: 5 }}
                  transition={{ type: "tween" }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={childVariants}>
            <h3 className="text-xl font-bold mb-4 text-gray-800">Newsletter</h3>
            <p className="text-gray-600 mb-4">
              Abonnez-vous à notre newsletter pour recevoir nos offres exclusives.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="rounded-l-md py-2 px-3 w-full focus:outline-none border border-gray-300"
              />
              <motion.button 
                className="bg-[#E60023] text-white rounded-r-md px-4"
                whileHover={{ backgroundColor: "#D50020" }}
                whileTap={{ scale: 0.95 }}
              >
                OK
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Barre de bas de page */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} FraisMart. Tous droits réservés.
            </p>
            <div className="flex items-center space-x-4">
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=50&h=30&auto=format&fit=crop" alt="Visa" className="h-6" />
              <img src="https://images.unsplash.com/photo-1542370285-b8eb8317691c?w=50&h=30&auto=format&fit=crop" alt="Mastercard" className="h-6" />
              <img src="https://images.unsplash.com/photo-1580500825015-e7b85937a18d?w=50&h=30&auto=format&fit=crop" alt="PayPal" className="h-6" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
