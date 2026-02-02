import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CyclingTextProps {
    phrases: string[];
    interval?: number;
    className?: string;
}

const CyclingText: React.FC<CyclingTextProps> = ({
    phrases,
    interval = 3000,
    className = ""
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % phrases.length);
        }, interval);

        return () => clearInterval(timer);
    }, [phrases.length, interval]);

    return (
        <div className={`relative ${className}`}>
            <AnimatePresence mode="wait">
                <motion.span
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                    transition={{
                        duration: 0.5,
                        ease: "easeInOut"
                    }}
                    className="inline-block bg-gradient-to-r from-accent-violet to-accent-cyan bg-clip-text text-transparent"
                >
                    {phrases[currentIndex]}
                </motion.span>
            </AnimatePresence>
        </div>
    );
};

export default CyclingText;
