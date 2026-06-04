import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-gold font-medium tracking-widest uppercase mb-4">Contact Us</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-black mb-8">
              Book Your <span className="gold-text italic">Luxury Experience</span>
            </h2>
            <p className="text-luxury-black/60 mb-12 max-w-md leading-relaxed">
              Step into a world of elegance. Reach out to us for appointments, 
              gift vouchers, or beauty consultations.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Call Us</h4>
                  <a href="tel:+918798047576" className="text-luxury-black/60 hover:text-gold transition-colors">+91 87980 47576</a>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Location</h4>
                  <p className="text-luxury-black/60 max-w-xs">
                    Near Welcome Gate, Opp Indian Oil Petrol Pump, Doimukh, Itanagar, Arunachal Pradesh 791112
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold shrink-0">
                  <Clock size={24} />
                </div>
                <div className="w-full">
                  <h4 className="font-bold text-lg mb-4">Opening Hours</h4>
                  <div className="glass p-6 rounded-2xl space-y-3">
                    {[
                      { days: 'Thu - Wed', time: '10 AM – 9 PM' },
                      { days: 'Sunday', time: '10 AM – 8 PM' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="font-medium text-luxury-black">{item.days}</span>
                        <span className="text-gold font-bold">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[40px] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full -mr-10 -mt-10" />
            
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-luxury-black/50 ml-1">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-white border border-luxury-black/5 px-6 py-4 rounded-2xl focus:border-gold outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-luxury-black/50 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+91" 
                    className="w-full bg-white border border-luxury-black/5 px-6 py-4 rounded-2xl focus:border-gold outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-luxury-black/50 ml-1">Service Type</label>
                <select className="w-full bg-white border border-luxury-black/5 px-6 py-4 rounded-2xl focus:border-gold outline-none transition-all appearance-none cursor-pointer">
                  <option>Hair Styling</option>
                  <option>Bridal Makeup</option>
                  <option>Spa & Massage</option>
                  <option>Skin Care</option>
                  <option>Nail Art</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-luxury-black/50 ml-1">Preferences / Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell us about your requirements..." 
                  className="w-full bg-white border border-luxury-black/5 px-6 py-4 rounded-2xl focus:border-gold outline-none transition-all"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-gold text-white py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-luxury-black transition-all shadow-lg hover:shadow-gold"
              >
                <Send size={20} />
                <span>Confirm Appointment</span>
              </button>
            </form>

            <div className="mt-10 pt-10 border-t border-luxury-black/5 flex flex-col md:flex-row items-center justify-between gap-6">
              <a 
                href="https://wa.me/918798047576" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center space-x-3 text-green-600 font-bold hover:scale-105 transition-transform"
              >
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                  <MessageCircle size={20} />
                </div>
                <span>Chat on WhatsApp</span>
              </a>
              <div className="flex space-x-4">
                {/* Visual Map Icon/Button */}
                <button className="flex items-center space-x-2 text-luxury-black/50 hover:text-gold transition-colors text-sm font-bold uppercase">
                  <span>View Map</span>
                  <MapPin size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Map Embed Placeholder */}
      <div className="mt-24 w-full h-[400px] grayscale hover:grayscale-0 transition-all duration-700 opacity-50 hover:opacity-100">
        <iframe 
          title="mORCHID Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113429.62645859187!2d93.6766440263672!3d27.135017299999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x374419f8f2b7f3bb%3A0xe9f7e8a964a237f3!2smORCHID%20Unisex%20Salon%20%26%20Spa!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default Contact;
