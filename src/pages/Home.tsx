import React from 'react';
import Header from '../components/layout/Header';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import FeaturedProducts from '../components/home/FeaturedProducts';
import SpecialOffers from '../components/home/SpecialOffers';
import Testimonials from '../components/home/Testimonials';
import Footer from '../components/layout/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

const Home: React.FC = () => {
  // Indicateur de progression de défilement
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Barre de progression du défilement */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#E60023] origin-left z-50"
        style={{ scaleX }}
      />
      
      <Header />
      <Hero />
      <Features />
      <FeaturedProducts />
      <SpecialOffers />
      <Testimonials />
      
      {/* Section CTA */}
      <section className="py-16 bg-gradient-to-r from-[#E60023] to-[#FF6B6B] text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prêt à commencer vos courses en ligne?
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Rejoignez des milliers de clients satisfaits et profitez d'une expérience de courses 100% pratique.
            </p>
            <motion.button
              className="bg-white text-[#E60023] text-lg font-medium px-8 py-3 rounded-full"
              whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.2)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Créer un compte gratuitement
            </motion.button>
            <p className="mt-4 text-sm opacity-80">
              Livraison gratuite sur votre première commande !
            </p>
          </motion.div>
        </div>
      </section>
      
      <Footer />
      
      {/* Bouton de retour en haut */}
      <motion.button
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#E60023] text-white flex items-center justify-center shadow-lg z-40"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: scrollYProgress.get() > 0.1 ? 1 : 0,
          scale: scrollYProgress.get() > 0.1 ? 1 : 0
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </div>
  );
};

export default Home;
