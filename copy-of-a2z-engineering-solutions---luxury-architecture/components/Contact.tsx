
import React from 'react';
// Fix: Bypassing environment-specific Framer Motion type resolution issues by casting to any
import { motion as motionBase } from 'framer-motion';
const motion = motionBase as any;
import { Phone, MapPin, Clock, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 md:py-40 bg-[#050505] overflow-hidden">
      {/* Background Decorative Gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D4AF37]/[0.03] to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Side: Content & Info */}
          <div className="lg:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-4 mb-6">
                <span className="w-12 h-[1px] bg-[#D4AF37]" />
                <span className="text-xs uppercase tracking-[0.5em] text-[#D4AF37] font-bold">Get In Touch</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
                Let’s Build <br /> Something <br />
                <span className="text-gradient italic font-light">Beautiful Together</span>
              </h2>
              <p className="text-white/40 text-lg leading-relaxed font-light">
                Get in touch with our experts for your interior or construction project. We are ready to transform your vision into reality.
              </p>
            </motion.div>

            {/* Info Blocks */}
            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start space-x-6 group"
              >
                <div className="w-12 h-12 glass border border-white/5 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold mb-1">Call Us</h4>
                  <p className="text-xl font-display text-white">+91 94544 52770</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start space-x-6 group"
              >
                <div className="w-12 h-12 glass border border-white/5 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold mb-1">Our Studio</h4>
                  <p className="text-white/50 font-light leading-relaxed">R2X4+JQC, Lucknow, <br />Uttar Pradesh, India</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start space-x-6 group"
              >
                <div className="w-12 h-12 glass border border-white/5 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold mb-1">Working Hours</h4>
                  <p className="text-white/50 font-light">Mon – Sat | 9 AM – 7 PM</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass p-8 md:p-12 border-white/10 relative overflow-hidden shadow-2xl"
            >
              {/* Form Decorative Element */}
              <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-[#D4AF37]/20 pointer-events-none" />
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/[0.03] border border-white/10 px-6 py-4 outline-none focus:border-[#D4AF37] transition-colors text-white font-light text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-white/[0.03] border border-white/10 px-6 py-4 outline-none focus:border-[#D4AF37] transition-colors text-white font-light text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold ml-1">Your Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your dream project..."
                    className="w-full bg-white/[0.03] border border-white/10 px-6 py-4 outline-none focus:border-[#D4AF37] transition-colors text-white font-light text-sm resize-none"
                  ></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-[#D4AF37] text-black font-bold uppercase tracking-[0.4em] text-xs flex items-center justify-center space-x-4 shadow-xl"
                >
                  <span>Request Free Consultation</span>
                  <Send size={14} />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Final Background Word */}
      <div className="absolute bottom-0 right-10 translate-y-1/2 pointer-events-none opacity-[0.02] select-none">
        <h2 className="text-[25rem] font-display font-bold leading-none tracking-tighter">CONTACT</h2>
      </div>
    </section>
  );
};
