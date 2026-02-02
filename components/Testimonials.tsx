import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import BlurText from './BlurText';

interface TestimonialsProps {
  isActive: boolean;
}

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "HR Director @ Nexa",
    quote: "CoreShift has streamlined our HR processes, making tasks like onboarding and performance tracking more efficient. It helps us stay organized and saves our team time.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "David Chen",
    role: "CTO @ TechFlow",
    quote: "The integration capabilities are unmatched. We connected our entire dev stack in minutes, and the analytics dashboard gives us visibility we never had before.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Elena Rodriguez",
    role: "Founder @ Bloom",
    quote: "As a startup, we needed something scalable. The N8N BD grew with us from 10 to 100 employees without skipping a beat. Truly a lifesaver.",
    avatar: "https://images.unsplash.com/photo-1573496359-136d47552640?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Marcus Johnson",
    role: "VP of Operations @ Swift",
    quote: "The user experience is fantastic. Our team actually enjoys using the platform, which has drastically reduced our administrative overhead.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Priya Patel",
    role: "Head of People @ Orbit",
    quote: "Compliance was a nightmare before The N8N BD. Now, I sleep soundly knowing we are automatically up-to-date with local labor laws.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
  }
];

const Testimonials: React.FC<TestimonialsProps> = ({ isActive }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = React.useRef<number | null>(null);
  const touchLastX = React.useRef<number | null>(null);

  // Auto-play functionality
  useEffect(() => {
    if (!isActive || isHovered) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isActive, isHovered]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleTouchStart: React.TouchEventHandler<HTMLDivElement> = (event) => {
    const touchX = event.touches[0]?.clientX ?? null;
    touchStartX.current = touchX;
    touchLastX.current = touchX;
  };

  const handleTouchMove: React.TouchEventHandler<HTMLDivElement> = (event) => {
    touchLastX.current = event.touches[0]?.clientX ?? touchLastX.current;
  };

  const handleTouchEnd: React.TouchEventHandler<HTMLDivElement> = () => {
    if (touchStartX.current === null || touchLastX.current === null) return;
    const deltaX = touchLastX.current - touchStartX.current;
    const threshold = 40;
    if (Math.abs(deltaX) >= threshold) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchLastX.current = null;
  };

  const getCardStyle = (index: number) => {
    const total = testimonials.length;
    // Calculate shortest distance in circular array
    let offset = (index - activeIndex + total) % total;
    if (offset > total / 2) offset -= total;

    // Define styles based on offset
    if (offset === 0) {
      // Center
      return { 
        x: 0, 
        scale: 1, 
        opacity: 1, 
        zIndex: 20, 
        rotate: 0,
        filter: 'blur(0px)'
      };
    } else if (offset === 1) {
      // Right
      return { 
        x: 380, 
        scale: 0.9, 
        opacity: 0.5, 
        zIndex: 10, 
        rotate: 6,
        filter: 'blur(2px)'
      };
    } else if (offset === -1) {
      // Left
      return { 
        x: -380, 
        scale: 0.9, 
        opacity: 0.5, 
        zIndex: 10, 
        rotate: -6,
        filter: 'blur(2px)'
      };
    } else {
      // Hidden / Far away
      return { 
        x: offset > 0 ? 600 : -600, 
        scale: 0.8, 
        opacity: 0, 
        zIndex: 0, 
        rotate: offset > 0 ? 15 : -15,
        filter: 'blur(8px)'
      };
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center relative px-4 py-12 md:py-20 overflow-hidden">
      {/* Header */}
      <div className="text-center z-10 max-w-3xl mx-auto px-4 sm:px-6 mb-4 md:mb-2">
         <BlurText 
            text="Words of Appreciation"
            className="text-[36px] md:text-[56px] font-extrabold text-text-primary mb-6 tracking-tight"
        />
         <BlurText 
            text="Thousands of businesses, from startups to enterprises, use\nThe N8N BD to handle their people operations."
            tag="p"
            className="text-base md:text-lg text-text-secondary leading-relaxed"
            mode="word"
        />
      </div>

      {/* Carousel Container */}
      <motion.div 
        className="relative w-full max-w-[1200px] h-[320px] md:h-[380px] flex items-center justify-center perspective-1000 mt-0 md:-mt-2 touch-pan-y"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
          {/* Cards */}
          {testimonials.map((item, index) => {
             const style = getCardStyle(index);
             return (
               <motion.div
                 key={index}
                 className="absolute top-[14%] -translate-y-1/2 w-[300px] md:w-[380px] bg-white rounded-[32px] p-8 md:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-border flex flex-col items-center text-center origin-center"
                 initial={false}
                 animate={style}
                 transition={{
                   type: "spring",
                   stiffness: 150,
                   damping: 20,
                   mass: 1
                 }}
               >
                  {/* Avatar */}
                  <div className="w-20 h-20 rounded-[24px] overflow-hidden mb-6 shadow-lg border-4 border-white transform -translate-y-12 bg-white absolute top-0">
                       <img 
                          src={item.avatar} 
                          alt={item.name} 
                          className="w-full h-full object-cover" 
                      />
                  </div>
                  
                  <div className="mt-8 mb-6">
                      <h3 className="text-2xl font-bold text-text-primary mb-1">{item.name}</h3>
                      <p className="text-sm font-medium text-text-secondary uppercase tracking-wide">{item.role}</p>
                  </div>
  
                  <div className="flex gap-1 mb-6">
                      {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="#F3C04A" stroke="none" />)}
                  </div>
  
                  <div className="relative">
                    <Quote className="absolute -top-4 -left-2 w-6 h-6 text-gray-100 rotate-180" fill="currentColor" />
                    <p className="text-[16px] md:text-[18px] text-text-secondary leading-relaxed font-medium relative z-10">
                        "{item.quote}"
                    </p>
                  </div>
               </motion.div>
             );
          })}

          {/* Navigation Arrows (Absolute Center Flanking) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
             <div className="w-[350px] md:w-[520px] flex justify-between">
                <button 
                    onClick={handlePrev}
                    className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex items-center justify-center hover:bg-gray-50 text-text-primary transition-all hover:scale-105 active:scale-95 border border-gray-100 pointer-events-auto cursor-pointer"
                >
                    <ChevronLeft size={24} />
                </button>
                <button 
                    onClick={handleNext}
                    className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex items-center justify-center hover:bg-gray-50 text-text-primary transition-all hover:scale-105 active:scale-95 border border-gray-100 pointer-events-auto cursor-pointer"
                >
                    <ChevronRight size={24} />
                </button>
             </div>
          </div>
      </motion.div>
    </div>
  );
};

export default Testimonials;
