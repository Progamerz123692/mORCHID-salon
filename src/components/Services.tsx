import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { SERVICES } from '../data';

const Categories = Array.from(new Set(SERVICES.map(s => s.category)));

const ServiceCard = ({ service, index }: { service: any, index: number }) => {
  // @ts-ignore
  const IconComponent = Icons[service.icon] || Icons.Sparkles;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -10 }}
      className="glass p-8 rounded-3xl hover:shadow-gold transition-all group border-b-4 border-transparent hover:border-gold"
    >
      <div className="w-14 h-14 bg-soft-pink rounded-2xl flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
        <IconComponent size={28} />
      </div>
      <h4 className="text-xl font-serif font-bold mb-3 group-hover:text-gold transition-colors">{service.name}</h4>
      <p className="text-luxury-black/60 text-sm leading-relaxed">
        Premium {service.name.toLowerCase()} service tailored to your unique style and rejuvenation needs.
      </p>
    </motion.div>
  );
};

const Services = () => {
  const [activeCategory, setActiveCategory] = useState(Categories[0]);

  const filteredServices = SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-gold-light/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-medium tracking-widest uppercase mb-4"
          >
            Exclusive Services
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-luxury-black"
          >
            Our Handpicked <span className="gold-text italic">Treatments</span>
          </motion.h2>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto no-scrollbar space-x-4 mb-16 pb-4 justify-start md:justify-center">
          {Categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-8 py-3 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                ? 'bg-gold text-white shadow-lg' 
                : 'bg-white text-luxury-black hover:bg-soft-pink border border-gold/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
