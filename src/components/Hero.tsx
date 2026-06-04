import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Star, Phone, Calendar } from 'lucide-react';

const Hero = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section 
      id="home" 
      ref={targetRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img 
          src="/src/assets/images/hero_salon_luxury_1780579746428.png" 
          alt="Luxury Salon Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center space-x-2 mb-6"
        >
          <div className="flex text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} />
            ))}
          </div>
          <span className="text-sm font-medium tracking-widest uppercase">
            4.8 Rating | 473 Reviews
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-[1.1]"
        >
          Luxury Beauty, <br />
          <span className="gold-text italic">Wellness & Spa</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 mb-12"
        >
          Transform Your Look & Relax Your Mind at mORCHID Unisex Salon & Spa. 
          The ultimate sanctuary for pampering and rejuvenation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#contact" 
            className="w-full sm:w-auto bg-gold text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-luxury-black transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-gold"
          >
            <Calendar size={20} />
            <span>Book Appointment</span>
          </a>
          <a 
            href="tel:+918798047576" 
            className="w-full sm:w-auto glass-dark text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-luxury-black transition-all flex items-center justify-center space-x-2"
          >
            <Phone size={20} />
            <span>Call Now</span>
          </a>
        </motion.div>
      </div>

      {/* Floating Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-gold rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
