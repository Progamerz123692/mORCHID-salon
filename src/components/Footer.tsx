import React from 'react';
import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, MessageCircle, Phone, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-black text-white py-20 relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold opacity-[0.03] rounded-full blur-[100px] -mr-64 -mb-64" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        <div className="space-y-6">
          <h2 className="text-3xl font-serif font-bold tracking-tighter">
            mORCHID <span className="text-gold italic">SALON</span>
          </h2>
          <p className="text-white/50 leading-relaxed text-sm">
            The ultimate destination for luxury beauty and wellness. 
            Experience the finest salon and spa services in Itanagar.
          </p>
          <div className="flex space-x-4">
            {[Instagram, Facebook, Twitter].map((Icon, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-8">Our Services</h4>
          <ul className="space-y-4 text-sm text-white/50">
            {['Hair Styling', 'Bridal Makeup', 'Spa Therapies', 'Skin Care', 'Nail Art', 'Grooming'].map(item => (
              <li key={item} className="hover:text-gold transition-colors cursor-pointer">• {item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-8">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/50">
            {['Home', 'About Us', 'Services', 'Gallery', 'Testimonials', 'Booking'].map(item => (
              <li key={item} className="hover:text-gold transition-colors cursor-pointer uppercase tracking-tighter font-medium">{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-8">Locations</h4>
          <div className="space-y-4 text-sm text-white/50">
            <p className="leading-relaxed">
              Near Welcome Gate, Opp Indian Oil Petrol Pump, Doimukh, Itanagar
            </p>
            <p className="font-bold text-white">+91 87980 47576</p>
            <p className="italic underline underline-offset-4 decoration-gold/30">salon@morchid.com</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-white/30">
        <p>© 2026 mORCHID Unisex Salon & Spa. All rights reserved.</p>
        <div className="flex space-x-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>

      {/* Floating Action Button */}
      <motion.div 
        className="fixed bottom-8 right-8 z-50 flex flex-col space-y-4 items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button 
          onClick={scrollToTop}
          className="w-12 h-12 glass-dark text-white rounded-full flex items-center justify-center hover:bg-gold transition-all shadow-2xl"
        >
          <ArrowUp size={20} />
        </button>
        <a 
          href="https://wa.me/918798047576"
          target="_blank"
          rel="noreferrer"
          className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-pulse"
        >
          <MessageCircle size={32} fill="currentColor" />
        </a>
      </motion.div>
    </footer>
  );
};

export default Footer;
