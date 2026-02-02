import React, { useMemo } from 'react';
import { motion, Variants } from 'framer-motion';

interface BlurTextProps {
  text: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  mode?: 'char' | 'word';
  trigger?: 'viewport' | 'mount';
}

const BlurText: React.FC<BlurTextProps> = ({ 
  text, 
  className = "", 
  tag = 'h2', 
  mode = 'char',
  trigger = 'viewport'
}) => {
  
  const supportsIntersectionObserver = useMemo(
    () => typeof window !== 'undefined' && 'IntersectionObserver' in window,
    []
  );
  const normalizedText = useMemo(() => text.replace(/\\n/g, '\n'), [text]);

  const containerVariants: Variants = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: mode === 'char' ? 0.03 : 0.015,
        delayChildren: 0.1,
      }
    }
  }), [mode]);

  const itemVariants: Variants = useMemo(() => ({
    hidden: { 
        opacity: 0, 
        filter: 'blur(10px)', 
        y: 20,
        scale: 1.05
    },
    visible: { 
        opacity: 1, 
        filter: 'blur(0px)', 
        y: 0, 
        scale: 1,
        transition: { 
            duration: 0.6, 
            ease: [0.2, 0.65, 0.3, 0.9]
        } 
    }
  }), []);

  const lines = normalizedText.split('\n');
  const segmenter = useMemo(() => {
    const Segmenter = (Intl as any)?.Segmenter;
    if (!Segmenter) return null;
    return new Segmenter(undefined, { granularity: 'grapheme' });
  }, []);
  
  // Use stable reference to the motion component.
  // Accessing properties on the motion object (e.g. motion.h1) returns a stable component,
  // whereas calling motion('h1') inside render creates a new component type every time,
  // causing remounts and animation resets when parent state changes.
  const MotionTag = (motion as any)[tag] || motion.div;
  const triggerProps = useMemo(() => {
    if (trigger === 'mount') return { animate: 'visible' };
    if (trigger === 'viewport') {
      if (supportsIntersectionObserver) {
        return { whileInView: 'visible', viewport: { once: true, amount: 0.3 } };
      }
      return { animate: 'visible' };
    }
    return { animate: 'visible' };
  }, [trigger, supportsIntersectionObserver]);

  return (
    <MotionTag 
        className={className}
        initial="hidden"
        {...triggerProps}
        variants={containerVariants}
    >
       {lines.map((line, lineIndex) => (
        <React.Fragment key={lineIndex}>
           {lineIndex > 0 && <br />}
           {line.split(" ").map((word, wordIndex) => {
               const content = mode === 'word' ? (
                   <motion.span className="inline-block" variants={itemVariants}>
                       {word}
                   </motion.span>
               ) : (
                   (segmenter ? Array.from(segmenter.segment(word), (s: any) => s.segment) : Array.from(word)).map(
                       (char, charIndex) => (
                           <motion.span key={charIndex} className="inline-block" variants={itemVariants}>
                               {char}
                           </motion.span>
                       )
                   )
               );
               
               return (
                   <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.25em]">
                       {content}
                   </span>
               );
           })}
        </React.Fragment>
      ))}
    </MotionTag>
  );
};

export default BlurText;
