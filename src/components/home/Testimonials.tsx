import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

interface Testimonial {
  id: number;
  name: string;
  position: string;
  quote: string;
  rating: number;
  image: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Marie Dupont",
      position: "Cliente fidèle depuis 2 ans",
      quote: "FraisMart a complètement transformé ma façon de faire les courses. Les produits sont toujours frais et la livraison est très rapide. Je ne peux plus m'en passer !",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Thomas Laurent",
      position: "Client régulier",
      quote: "La qualité des produits est vraiment exceptionnelle. J'apprécie particulièrement leur sélection de produits bio et locaux. Le service client est également très réactif.",
      rating: 4,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Sophie Martin",
      position: "Nouvelle cliente",
      quote: "Dès ma première commande, j'ai été impressionnée par la fraîcheur des produits et la facilité d'utilisation du site. Les prix sont aussi très compétitifs !",
      rating: 5,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&auto=format&fit=crop"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Fonction pour passer au témoignage suivant
  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  // Fonction pour passer au témoignage précédent
  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1);
  };

  // Rotation automatique des témoignages
  useEffect(() => {
    const timer = setTimeout(() => {
      nextTestimonial();
    }, 8000);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Animations pour les témoignages
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  // Animation pour les étoiles
  const starsVariants = {
    initial: { scale: 0 },
    animate: (i: number) => ({
      scale: 1,
      transition: { delay: 0.3 + i * 0.1, type: "spring", stiffness: 400, damping: 10 }
    })
  };

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Ce que disent nos clients</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les témoignages de nos clients satisfaits qui nous font confiance pour leurs courses quotidiennes.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={testimonials[currentIndex].id}
              className="bg-white rounded-2xl p-8 md:p-10 shadow-lg text-center mx-4"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 }
              }}
            >
              <div className="mx-auto w-20 h-20 rounded-full overflow-hidden mb-5 shadow-md">
                <img 
                  src={testimonials[currentIndex].image} 
                  alt={testimonials[currentIndex].name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={starsVariants}
                    initial="initial"
                    animate="animate"
                  >
                    <FaStar 
                      className={`mx-1 ${i < testimonials[currentIndex].rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                      size={24} 
                    />
                  </motion.div>
                ))}
              </div>

              <FaQuoteLeft className="text-[#E60023]/20 text-5xl mb-6 mx-auto" />

              <p className="text-gray-700 text-lg md:text-xl mb-6 italic">
                "{testimonials[currentIndex].quote}"
              </p>

              <h4 className="text-xl font-semibold text-gray-800">{testimonials[currentIndex].name}</h4>
              <p className="text-gray-600">{testimonials[currentIndex].position}</p>
            </motion.div>
          </AnimatePresence>

          {/* Boutons de navigation */}
          <motion.button
            className="absolute top-1/2 -left-5 md:-left-10 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-md flex items-center justify-center text-gray-700 z-10"
            onClick={prevTestimonial}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>

          <motion.button
            className="absolute top-1/2 -right-5 md:-right-10 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-md flex items-center justify-center text-gray-700 z-10"
            onClick={nextTestimonial}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>

          {/* Indicateurs */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full ${currentIndex === index ? 'bg-[#E60023]' : 'bg-gray-300'}`}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                transition={{ duration: 0.2 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
