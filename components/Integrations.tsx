import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings } from 'lucide-react';
import BlurText from './BlurText';

interface IntegrationsProps {
  isActive: boolean;
}

// Brand Icons Components
const GmailIcon = () => (
  <svg viewBox="0 0 24 24" className="w-12 h-12 md:w-16 md:h-16">
    <path d="M2 5L12 13L22 5V19C22 20.1 21.1 21 20 21H16V14L12 17L8 14V21H4C2.9 21 2 20.1 2 19V5Z" fill="#EA4335" />
    <path d="M2 5L12 13L22 5H2Z" fill="#C5221F" opacity="0.8"/>
  </svg>
);

const TeamsIcon = () => (
  <svg viewBox="0 0 24 24" className="w-12 h-12 md:w-16 md:h-16" fill="none">
    <rect x="2" y="4" width="20" height="16" rx="2" fill="#5B5FC7"/>
    <path d="M7 8H17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 8V16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="16" cy="15" r="3" fill="#404396"/>
  </svg>
);

const LoomIcon = () => (
  <svg viewBox="0 0 24 24" className="w-12 h-12 md:w-16 md:h-16" fill="none">
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#625DF5"/>
    <circle cx="12" cy="12" r="3" fill="white"/>
  </svg>
);

const MeetIcon = () => (
  <svg viewBox="0 0 24 24" className="w-12 h-12 md:w-16 md:h-16" fill="none">
    <rect x="2" y="4" width="14" height="16" rx="3" fill="#00AC47"/>
    <path d="M16 10L22 6V18L16 14" fill="#008336"/>
    <circle cx="9" cy="12" r="3" fill="white" opacity="0.9"/>
  </svg>
);

const OutlookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-12 h-12 md:w-16 md:h-16" fill="none">
    <rect x="2" y="4" width="20" height="16" rx="2" fill="#0078D4"/>
    <path d="M2 6L12 13L22 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="17" cy="16" r="3" fill="white" opacity="0.2"/>
  </svg>
);

const Integrations: React.FC<IntegrationsProps> = ({ isActive }) => {
  const [focusedIndex, setFocusedIndex] = useState(2); // Start with Loom (index 2)

  const tools = [
    { name: "Microsoft Teams", desc: "Team collaboration & chat", Icon: TeamsIcon },
    { name: "Gmail", desc: "Secure, smart, and easy to use email", Icon: GmailIcon },
    { name: "Loom", desc: "Video feedback & communication", Icon: LoomIcon },
    { name: "Google Meet", desc: "Premium video meetings", Icon: MeetIcon },
    { name: "Outlook", desc: "Email and calendar, together in one place", Icon: OutlookIcon },
  ];

  // Auto rotate focus
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
        setFocusedIndex(prev => (prev + 1) % tools.length); 
    }, 2500);
    return () => clearInterval(interval);
  }, [isActive, tools.length]);

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 py-12 md:py-20 overflow-hidden relative">
      {/* Floating Gear Icon at Top */}
      <motion.div 
        className="mb-8 w-14 h-14 bg-white rounded-2xl shadow-soft flex items-center justify-center border border-gray-100"
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ rotate: 90 }}
      >
        <Settings className="text-[#FF5733]" size={28} />
      </motion.div>

      {/* Heading */}
      <div className="text-center max-w-2xl mb-16 relative z-20">
        <BlurText 
            text="Integrate with your existing\ntools in seconds"
            className="text-[32px] md:text-[48px] font-extrabold text-text-primary tracking-tight leading-[1.1]"
        />
      </div>

      {/* Fan Cards Container */}
      <div className="relative w-full max-w-[1000px] h-[300px] flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center scale-[0.6] sm:scale-[0.8] md:scale-100 origin-center">
            {tools.map((tool, index) => {
                const total = tools.length;
                let offset = (index - focusedIndex + total) % total;
                // Normalize offset to range -2 to 2 centered around 0
                if (offset > total / 2) offset -= total;

                // Fan Configuration
                const isActive = offset === 0;
                
                // Position logic
                const x = offset * 180; // Horizontal spacing
                const y = Math.abs(offset) * 40; // Vertical drop (arch effect)
                const rotate = offset * 12; // Rotation
                const scale = isActive ? 1.15 : 1 - Math.abs(offset) * 0.1;
                const opacity = isActive ? 1 : 0.6 - Math.abs(offset) * 0.15;
                const zIndex = 50 - Math.abs(offset);
                const blur = isActive ? 0 : Math.abs(offset) * 2;

                return (
                    <motion.div
                        key={tool.name}
                        className="absolute top-10 w-[160px] h-[160px] bg-white rounded-[40px] shadow-soft flex items-center justify-center border border-gray-100 will-change-transform"
                        initial={false}
                        animate={{ 
                            x,
                            y,
                            rotate,
                            scale,
                            opacity,
                            zIndex,
                            filter: `blur(${blur}px)`
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 120,
                            damping: 20,
                            mass: 1
                        }}
                    >
                        <tool.Icon />
                    </motion.div>
                );
            })}
        </div>
      </div>

      {/* Dynamic Description Text */}
      <div className="h-24 mt-4 flex flex-col items-center justify-center text-center z-20">
          <AnimatePresence mode='wait'>
            <motion.div
                key={focusedIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center"
            >
                <h3 className="text-xl md:text-2xl font-bold text-text-primary mb-2">
                    {tools[focusedIndex].name}
                </h3>
                <p className="text-text-secondary font-medium">
                    {tools[focusedIndex].desc}
                </p>
            </motion.div>
          </AnimatePresence>
      </div>

    </div>
  );
};

export default Integrations;
