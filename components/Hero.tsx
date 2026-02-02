import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Shield, MessageCircle, ListTodo, Sparkles, Bell } from 'lucide-react';
import BlurText from './BlurText';
import CyclingText from './CyclingText';

interface HeroProps {
  isActive: boolean;
}

const Hero: React.FC<HeroProps> = ({ isActive }) => {
  const icons = [
    { Icon: Calendar, color: '#6A46FF', x: -220, y: -150 },
    { Icon: Shield, color: '#2CB8E8', x: 220, y: -150 },
    { Icon: MessageCircle, color: '#FF4D6D', x: -260, y: 20 },
    { Icon: ListTodo, color: '#F3C04A', x: 260, y: -30 },
    { Icon: Sparkles, color: '#6A46FF', x: -80, y: 210 },
    { Icon: Bell, color: '#FF4D6D', x: 80, y: 210 },
  ];

  return (
    <div className="w-full h-full flex flex-col lg:flex-row items-center justify-start lg:justify-between px-4 sm:px-6 lg:px-[100px] xl:px-[140px] relative gap- md:gap-4 lg:gap-0 overflow-hidden">
      {/* Left Column */}
      <div className="order-2 lg:order-1 w-full lg:w-1/2 flex flex-col items-center lg:items-start z-10 text-center lg:text-left mt-0 lg:mt-0">
        <BlurText
          text="Automate workflows, Scale your team"
          tag="h1"
          className="text-[30px] sm:text-[42px] lg:text-[56px] leading-[1.25] font-extrabold text-text-primary mb-5 tracking-tight"
        />

        <motion.p
          className="text-[15px] sm:text-[17px] text-text-secondary mb-8 lg:mb-10 max-w-md leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Streamline people ops, automate workflows, and get real-time insights—all in one unified workspace designed for modern teams.
        </motion.p>
        <motion.button
          id="hero-cta-primary"
          className="px-8 py-4 bg-gradient-to-r from-accent-violet to-[#8B6EFF] text-white font-semibold rounded-full shadow-lg text-lg relative overflow-hidden group w-full sm:w-auto whitespace-nowrap"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <span className="relative z-10">Start free trial</span>
          <motion.div
            className="absolute inset-0 bg-white opacity-20 transform -skew-x-12"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ repeat: Infinity, duration: 3, repeatDelay: 1, ease: "easeInOut" }}
          />
        </motion.button>
      </div>

      {/* Right Column: Floating Hub */}
      <div className="order-1 lg:order-2 w-full lg:w-1/2 flex items-center justify-center relative h-[400px] lg:h-[600px] mt-0 sm:mt-0 lg:mt-0 mb-6 sm:mb-10 lg:mb-0">
        {/* Scaling Wrapper: Mobile 0.6, Tablet 0.8, Desktop 1.0 */}
        <div className="scale-[0.55] sm:scale-[0.8] lg:scale-100 origin-center relative w-[400px] h-[400px] flex items-center justify-center overflow-visible">
          {/* Central Hub Card */}
          <motion.div
            className="w-[360px] h-[260px] bg-white rounded-[36px] shadow-soft border border-border z-20 flex flex-col p-6 relative"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            {/* Fake Dashboard UI */}
            <div className="flex justify-between items-center mb-6">
              <div className="h-3 w-24 bg-gray-100 rounded-full"></div>
              <div className="h-8 w-8 bg-gray-50 rounded-full"></div>
            </div>
            <div className="flex gap-3 mb-4">
              <div className="flex-1 h-24 bg-blue-50/50 rounded-2xl flex items-end p-3 gap-1">
                {[40, 70, 50, 90, 60].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 bg-accent-cyan rounded-t-sm opacity-60"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + (i * 0.1) }}
                  />
                ))}
              </div>
              <div className="w-1/3 h-24 bg-violet-50/50 rounded-2xl"></div>
            </div>
            <div className="space-y-3">
              <div className="h-3 w-full bg-gray-50 rounded-full"></div>
              <div className="h-3 w-3/4 bg-gray-50 rounded-full"></div>
            </div>
          </motion.div>

          {/* Floating Icons & Connectors */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible">
            {icons.map((item, index) => (
              <React.Fragment key={index}>
                {/* Connector Line */}
                <svg className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 overflow-visible z-0">
                  <motion.line
                    x1="400"
                    y1="400"
                    x2={400 + item.x}
                    y2={400 + item.y}
                    stroke="#E2E0DC"
                    strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  />
                  <motion.circle
                    cx={400 + item.x * 0.5}
                    cy={400 + item.y * 0.5}
                    r="3"
                    fill="#FF4D6D"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  />
                </svg>

                {/* Icon Tile */}
                <motion.div
                  className="absolute w-24 h-24 bg-white rounded-[24px] shadow-sm border border-border flex items-center justify-center z-10"
                  style={{ x: item.x, y: item.y }}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1, y: item.y + (index % 2 === 0 ? 5 : -5) }}
                  viewport={{ once: true }}
                  transition={{
                    scale: { duration: 0.5, delay: 0.8 + index * 0.1 },
                    y: { duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: index * 0.3 }
                  }}
                >
                  <item.Icon size={32} color={item.color} strokeWidth={1.5} />
                </motion.div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
