
import React from 'react';
// Fix: Bypassing environment-specific Framer Motion type resolution issues by casting to any
import { motion as motionBase } from 'framer-motion';
const motion = motionBase as any;
import { ChevronDown, ArrowRight, Award, MapPin, Star } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden pt-20">
      {/* Background with Parallax effect */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
        
        {/* Soft Gold Glows */}
        <div className="absolute top-[20%] left-[10%] w-[40rem] h-[40rem] bg-[#D4AF37]/5 rounded-full blur-[120px] z-10 pointer-events-none" />
        <div className="absolute bottom-[10%] right-[0%] w-[30rem] h-[30rem] bg-[#D4AF37]/5 rounded-full blur-[100px] z-10 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-20 h-full py-12">
        {/* Left Side: Copy */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center space-y-10"
        >
          <motion.div variants={itemVariants} className="flex items-center space-x-4">
            <span className="w-12 h-[1px] bg-[#D4AF37]" />
            <span className="text-xs uppercase tracking-[0.5em] text-[#D4AF37] font-bold">10+ Years of Excellence</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-display leading-[1.1] text-gradient font-bold drop-shadow-2xl">
            Designing <br /> 
            <span className="italic font-light">Spaces</span> That <br />
            Define Luxury
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg text-white/60 max-w-lg leading-relaxed font-light">
            Luxury interior, exterior & construction solutions crafted for Lucknow's finest. Transforming architectural visions into timeless masterpieces since 2014.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-[#D4AF37] text-black font-bold uppercase tracking-widest flex items-center space-x-3 group shadow-xl shadow-gold/20"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, borderColor: '#D4AF37', color: '#D4AF37' }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 border border-white/20 text-white font-bold uppercase tracking-widest transition-all"
            >
              View Our Projects
            </motion.button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center space-x-12 pt-8 border-t border-white/10">
            <div className="flex flex-col">
              <span className="text-2xl font-display font-bold text-white">Lucknow</span>
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Headquarters</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-display font-bold text-white">500+</span>
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Projects Delivered</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-2xl font-display font-bold text-white">Top Rated</span>
              <span className="flex space-x-1">
                {[1,2,3,4,5].map(i => <Star key={i} size={10} className="fill-[#D4AF37] text-[#D4AF37]" />)}
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Visuals */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
          className="hidden lg:flex flex-col justify-center items-center relative"
        >
          {/* Main Visual Card */}
          <div className="relative w-full aspect-[4/5] glass rounded-sm overflow-hidden p-3 group shadow-2xl">
            <div className="absolute inset-0 opacity-10 group-hover:opacity-5 transition-opacity duration-700 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            <motion.div 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="w-full h-full overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                alt="Luxury Interior Design" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s] grayscale-[20%] group-hover:grayscale-0"
              />
            </motion.div>

            {/* Experience Badge Floating */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 w-32 h-32 glass border-[#D4AF37]/30 border-2 rounded-full flex flex-col items-center justify-center z-30 shadow-2xl"
            >
              <Award className="text-[#D4AF37] mb-1" size={24} />
              <span className="text-xl font-display font-bold text-white">10+</span>
              <span className="text-[8px] uppercase tracking-tighter text-white/50 font-bold">Years Exp.</span>
            </motion.div>

            {/* Service Tags */}
            <div className="absolute bottom-10 left-10 space-y-2 z-30">
              {['EXTERIOR', 'INTERIOR', 'CONSTRUCTION'].map((tag, i) => (
                <motion.div 
                  key={tag}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + (i * 0.1) }}
                  className="px-4 py-1.5 bg-black/60 backdrop-blur-md border border-white/10 text-[10px] tracking-[0.3em] font-bold text-white"
                >
                  {tag}
                </motion.div>
              ))}
            </div>
            
            {/* Location Label */}
            <div className="absolute bottom-10 right-10 flex items-center space-x-2 z-30 bg-[#D4AF37] px-3 py-1 text-black">
              <MapPin size={12} />
              <span className="text-[10px] font-bold tracking-widest">LUCKNOW, UP</span>
            </div>
          </div>

          {/* Decorative geometric elements */}
          <div className="absolute -z-10 -bottom-10 -left-10 w-full h-full border border-white/5 pointer-events-none" />
          <div className="absolute -z-10 top-20 -right-20 w-40 h-40 border-r border-t border-[#D4AF37]/20 pointer-events-none" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center space-y-2"
      >
        <span className="text-[9px] uppercase tracking-[0.5em] text-white/30 font-bold">Explore Our World</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-[#D4AF37]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
