import React from 'react';
import { motion } from 'motion/react';
import { STATS } from '../data';

const Counter = ({ value, suffix }: { value: number, suffix: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-serif font-bold text-luxury-black mb-2">
        {value}{suffix}
      </div>
    </motion.div>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1200" 
                alt="Salon Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 glass p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-luxury-black/70 italic leading-relaxed">
                "Experience the art of beauty in our premium sanctuary."
              </p>
              <div className="mt-4 font-serif font-bold text-gold">mORCHID TEAM</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-gold font-medium tracking-widest uppercase mb-4">Our Story</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-black mb-8 leading-tight">
              A Premium Destination for <span className="gold-text italic">Beauty & Wellness</span>
            </h2>
            <p className="text-lg text-luxury-black/70 mb-12 leading-relaxed">
              mORCHID Unisex Salon & Spa is a premium beauty and wellness destination offering expert hair care, 
              skincare, spa therapies, makeup services, nail care and bridal beauty solutions. 
              Our experienced professionals ensure every client receives personalized attention and luxurious services.
            </p>

            <div className="grid grid-cols-2 gap-8 py-8 border-y border-luxury-black/5">
              {STATS.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-3xl font-serif font-bold text-gold">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-luxury-black/50 font-bold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-12 bg-luxury-black text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-gold transition-all"
            >
              Explore Our History
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
