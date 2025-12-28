
import React, { useState, useEffect } from 'react';
// Fix: Bypassing environment-specific Framer Motion type resolution issues by casting to any
import { motion as motionBase, AnimatePresence } from 'framer-motion';
const motion = motionBase as any;
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  text: string;
  author: string;
  role: string;
  rating: number;
}

const testimonialData: Testimonial[] = [
  {
    id: 1,
    text: "A2Z Engineering Solutions transformed our home beautifully. The design quality and execution were truly impressive. Every detail was handled with extreme precision.",
    author: "Rahul Sharma",
    role: "Residential Interior Client",
    rating: 5,
  },
  {
    id: 2,
    text: "Professional team, transparent pricing, and timely delivery. Highly recommended for complex construction work in Lucknow. They know exactly how to manage large-scale projects.",
    author: "Vikram Malhotra",
    role: "Commercial Project Client",
    rating: 5,
  },
  {
    id: 3,
    text: "Excellent exterior design and finishing. The final result exceeded our expectations. Our building now stands out as a landmark in the neighborhood.",
    author: "Anita Verma",
    role: "Exterior Design Client",
    rating: 5,
  },
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonialData.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonialData.length) % testimonialData.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 8000);
    return () => clearInterval(timer);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section className="relative py-24 md:py-40 bg-[#080808] overflow-hidden border-t border-white/5">
      {/* Decorative Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-4 mb-6"
          >
            <span className="w-12 h-[1px] bg-[#D4AF37]" />
            <span className="text-xs uppercase tracking-[0.5em] text-[#D4AF37] font-bold">Success Stories</span>
            <span className="w-12 h-[1px] bg-[#D4AF37]" />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            What Our Clients Say
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-sm uppercase tracking-[0.3em] font-light"
          >
            Trusted by Homeowners & Businesses Across Lucknow
          </motion.p>
        </div>

        {/* Testimonial Slider */}
        <div className="relative h-[450px] md:h-[380px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.5 },
              }}
              className="absolute w-full"
            >
              <div className="glass p-10 md:p-16 relative group">
                {/* Large Quote Icon Decor */}
                <div className="absolute -top-6 left-10 md:left-16 text-[#D4AF37]">
                  <div className="bg-[#D4AF37] p-4 text-black">
                    <Quote size={28} />
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-8">
                  {/* Rating */}
                  <div className="flex space-x-1">
                    {[...Array(testimonialData[currentIndex].rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-xl md:text-2xl font-display text-white leading-relaxed font-light italic">
                    "{testimonialData[currentIndex].text}"
                  </p>

                  {/* Author Info */}
                  <div className="space-y-1">
                    <h4 className="text-white font-bold tracking-widest uppercase text-sm">{testimonialData[currentIndex].author}</h4>
                    <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-bold">{testimonialData[currentIndex].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none px-4 md:-mx-12 lg:-mx-24">
            <button 
              onClick={prevTestimonial}
              className="pointer-events-auto w-12 h-12 rounded-full border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all flex items-center justify-center bg-black/50 backdrop-blur-sm shadow-2xl"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextTestimonial}
              className="pointer-events-auto w-12 h-12 rounded-full border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all flex items-center justify-center bg-black/50 backdrop-blur-sm shadow-2xl"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center space-x-4 mt-12 md:mt-16">
          {testimonialData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-[2px] transition-all duration-500 ${
                idx === currentIndex ? 'w-12 bg-[#D4AF37]' : 'w-6 bg-white/10 hover:bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Side Visual Accent */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 rotate-180 pointer-events-none opacity-[0.02] select-none">
        <span className="text-[20rem] font-display font-bold whitespace-nowrap leading-none tracking-tighter">TRUST</span>
      </div>
    </section>
  );
};
