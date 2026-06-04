/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate premium loading
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative selection:bg-gold/30 selection:text-white">
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-luxury-black flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <h1 className="text-4xl md:text-6xl font-serif text-white tracking-widest leading-none mb-4">
                mORCHID
              </h1>
              <div className="h-[1px] bg-gold w-full mt-2" />
              <div className="flex justify-between mt-2 overflow-hidden">
                <motion.span 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-[10px] text-gold uppercase tracking-[0.3em] font-bold"
                >
                  Salon
                </motion.span>
                <motion.span 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-[10px] text-gold uppercase tracking-[0.3em] font-bold"
                >
                  Spa
                </motion.span>
              </div>
            </motion.div>
            
            <motion.div 
              className="mt-12 w-48 h-[2px] bg-white/10 relative overflow-hidden"
            >
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-y-0 w-1/2 bg-gold"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgress />
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Why Choose Us Highlight Strip */}
        <section className="bg-luxury-black py-12 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 overflow-hidden">
            <motion.div 
              animate={{ x: [0, -1000] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="flex whitespace-nowrap space-x-20 items-center justify-center opacity-30 select-none"
            >
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex items-center space-x-10 text-white font-serif italic text-2xl uppercase tracking-widest">
                  <span>Premium Products</span>
                  <div className="w-2 h-2 bg-gold rounded-full" />
                  <span>Expert Professionals</span>
                  <div className="w-2 h-2 bg-gold rounded-full" />
                  <span>Luxury Experience</span>
                  <div className="w-2 h-2 bg-gold rounded-full" />
                  <span>Hygienic Environment</span>
                  <div className="w-2 h-2 bg-gold rounded-full" />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <About />
        <Services />
        <Gallery />
        <Reviews />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
