import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { REVIEWS } from '../data';

const Reviews = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % REVIEWS.length);
  const prev = () => setCurrent((c) => (c - 1 + REVIEWS.length) % REVIEWS.length);

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h3 className="text-gold font-medium tracking-widest uppercase mb-4">Testimonials</h3>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-black mb-6">
            Loved by <span className="gold-text italic">Thousands</span>
          </h2>
          <div className="flex items-center justify-center space-x-2 text-luxury-black">
            <span className="text-2xl font-bold italic">⭐ 4.8</span>
            <span className="text-luxury-black/40">/</span>
            <span className="text-sm font-medium uppercase tracking-tighter">473 Total Reviews</span>
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-gold/10 pointer-events-none">
            <Quote size={200} />
          </div>

          <div className="relative glass p-10 md:p-16 rounded-[40px] shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={REVIEWS[current].id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="text-center"
              >
                <div className="flex justify-center space-x-1 text-gold mb-8">
                  {[...Array(REVIEWS[current].rating)].map((_, i) => (
                    <Star key={i} size={24} fill="currentColor" />
                  ))}
                </div>
                <p className="text-2xl md:text-3xl font-serif italic text-luxury-black/80 leading-relaxed mb-10">
                  "{REVIEWS[current].text}"
                </p>
                <div>
                  <h4 className="text-xl font-bold text-luxury-black">{REVIEWS[current].name}</h4>
                  <p className="text-gold font-medium text-sm mt-1">{REVIEWS[current].date}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center space-x-6 mt-12">
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all transform hover:scale-110 active:scale-95"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex space-x-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${current === i ? 'w-8 bg-gold' : 'w-2 bg-gold/30'}`}
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all transform hover:scale-110 active:scale-95"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
