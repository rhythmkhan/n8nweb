import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import { Shield, Users, FileBarChart, BarChart3, Clock, TrendingUp, Target, PieChart } from 'lucide-react';
import BlurText from './BlurText';

interface BentoGridProps {
    isActive: boolean;
}

const BentoGrid: React.FC<BentoGridProps> = ({ isActive }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    show: { 
        y: 0, 
        opacity: 1, 
        scale: 1,
        transition: { type: "spring", stiffness: 50, damping: 15 } 
    }
  };

  // Stacked Card Animation State
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const managerCards = [
    { id: 0, color: '#F3C04A', icon: BarChart3, text: 'Track Performance in Real Time' },
    { id: 1, color: '#2CB8E8', icon: Clock, text: 'Access Real-Time Insights' },
    { id: 2, color: '#FF4D6D', icon: TrendingUp, text: 'Make Data-Driven Decisions' },
    { id: 3, color: '#8B5CF6', icon: Target, text: 'Set & Reach Quarterly Goals' },
    { id: 4, color: '#10B981', icon: PieChart, text: 'Visualize Budget Allocation' },
  ];

  useEffect(() => {
    // Only animate when the section is active (in view)
    if (!isActive) return;

    const interval = setInterval(() => {
        setActiveCardIndex((prev) => (prev + 1) % managerCards.length);
    }, 2000); 

    return () => clearInterval(interval);
  }, [isActive, managerCards.length]);

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 md:px-10 py-12 md:py-20 overflow-hidden">
      {/* Section Header with Blur Reveal Effect */}
      <div className="text-center mb-12 md:mb-16 max-w-2xl mx-auto">
        <BlurText 
          text="Built for every team"
          className="text-[32px] sm:text-[42px] md:text-[56px] font-extrabold text-text-primary mb-4 tracking-tight leading-[1.1] flex flex-wrap justify-center gap-x-3 gap-y-1"
        />
        
        <div className="mt-4">
            <BlurText 
            text="Whether you manage people, contracts, or code, we have a dedicated workspace designed for your specific needs."
            tag="p"
            className="text-base sm:text-lg text-text-secondary leading-relaxed"
            mode="word"
            />
        </div>
      </div>

      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-[1100px] auto-rows-fr"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        
        {/* Card 1: HR Professionals */}
        <motion.div 
            className="col-span-1 bg-white rounded-[32px] p-6 shadow-sm border border-border flex flex-col justify-between overflow-hidden group hover:shadow-md transition-shadow"
            variants={itemVariants}
        >
            <div className="h-[180px] w-full bg-[#F9F9F9] rounded-2xl mb-6 relative flex items-center justify-center p-4">
                <div className="bg-white rounded-xl shadow-sm p-4 w-[85%] transform transition-transform duration-500 group-hover:scale-105">
                    <div className="flex justify-between items-center mb-6">
                        <div className="text-[10px] font-semibold text-gray-400">Attendance Report</div>
                        <div className="text-[9px] text-gray-400 bg-gray-50 px-2 py-1 rounded-full border border-gray-100">Monthly</div>
                    </div>
                    <div className="flex items-end justify-between h-[50px] gap-2 px-1">
                        {[40, 65, 30, 85, 50].map((h, i) => (
                            <motion.div 
                                key={i} 
                                className={`flex-1 rounded-t-sm ${i % 2 === 0 ? 'bg-[#8B5CF6]' : 'bg-[#FF7E5F]'}`}
                                initial={{ height: 0 }}
                                whileInView={{ height: `${h}%` }}
                                transition={{ 
                                    duration: 0.6, 
                                    delay: 0.2 + (i * 0.1),
                                    type: "spring",
                                    stiffness: 100
                                }}
                                whileHover={{ scaleY: 1.1, originY: 1 }}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div>
                <h3 className="text-lg md:text-xl font-bold text-text-primary mb-2">For HR professionals</h3>
                <p className="text-sm text-text-secondary leading-relaxed">Use a single cloud system for your employees, candidates and HR processes info.</p>
            </div>
        </motion.div>

        {/* Card 2: Managers (Smooth Stacked Cards Animation) */}
        <motion.div 
            className="col-span-1 bg-white rounded-[32px] p-6 shadow-sm border border-border flex flex-col justify-between overflow-hidden group hover:shadow-md transition-shadow"
            variants={itemVariants}
        >
            <div className="h-[180px] w-full bg-[#F9F9F9] rounded-2xl mb-6 relative flex items-center justify-center overflow-visible">
                {/* Pulsing Circles Background */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-2xl">
                    {/* Animated Pulsing Rings */}
                    {[1, 2, 3].map((r, i) => (
                        <motion.div 
                            key={r} 
                            className="absolute border border-gray-300 rounded-full" 
                            initial={{ width: r * 50, height: r * 50, opacity: 0 }}
                            animate={{ 
                                width: [r * 50, r * 90], 
                                height: [r * 50, r * 90],
                                opacity: [0, 0.5, 0]
                            }}
                            transition={{ 
                                duration: 4, 
                                repeat: Infinity, 
                                delay: i * 0.8,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>

                {/* Animated Stack */}
                <div className="relative w-full h-full flex items-center justify-center pt-4">
                    {managerCards.map((card, index) => {
                        const len = managerCards.length;
                        // Calculate position relative to active index: 0, 1, 2, ..., len-1
                        const position = (index - activeCardIndex + len) % len;
                        
                        // We only want to show the top 3 cards visually, the rest are "hidden" in the back stack
                        const isVisible = position <= 2;
                        
                        // Z-Index: Front=30, Middle=20, Back=10, Others=5
                        const zIndex = isVisible ? 30 - (position * 10) : 5;
                        
                        // Scale: Front=1, Middle=0.92, Back=0.84, Hidden=0.8
                        const scale = isVisible ? 1 - (position * 0.08) : 0.8;
                        
                        // Y Offset: Front=0, Middle=-16px, Back=-32px, Hidden=-40px
                        const y = isVisible ? position * -16 : -40;
                        
                        // Opacity: Front=1, Middle=0.7, Back=0.4, Hidden=0
                        const opacity = position === 0 ? 1 : position === 1 ? 0.7 : position === 2 ? 0.4 : 0;

                        // Blur: Front=0, Middle=1px, Back=2px, Hidden=4px
                        const blur = isVisible ? position * 1 : 4;

                        return (
                            <motion.div 
                                key={card.id}
                                className="absolute w-auto max-w-[90%] bg-white rounded-xl shadow-soft border border-gray-100/80 py-3 px-4 flex items-center gap-3 origin-bottom will-change-transform"
                                animate={{
                                    y,
                                    scale,
                                    zIndex,
                                    opacity,
                                    filter: `blur(${blur}px)`
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 180,
                                    damping: 24,
                                    mass: 1
                                }}
                            >
                                <div 
                                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm shrink-0"
                                    style={{ backgroundColor: card.color }}
                                >
                                    <card.icon size={16} strokeWidth={2.5} />
                                </div>
                                <span className="text-xs font-bold text-text-primary pr-2 antialiased">
                                    {card.text}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
            <div className='relative z-40 bg-white pt-2'>
                <h3 className="text-lg md:text-xl font-bold text-text-primary mb-2">For managers & leaders</h3>
                <p className="text-sm text-text-secondary leading-relaxed">Get always up-to-date data and monitor performance of the company.</p>
            </div>
        </motion.div>

        {/* Card 3: Legal Teams */}
        <motion.div 
            className="col-span-1 bg-white rounded-[32px] p-6 shadow-sm border border-border flex flex-col justify-between overflow-hidden group hover:shadow-md transition-shadow"
            variants={itemVariants}
        >
            <div className="h-[180px] w-full bg-[#F9F9F9] rounded-2xl mb-6 relative flex items-center justify-center">
                 {/* Animation Container */}
                 <div className="relative flex items-center justify-center">
                    {/* Left Document */}
                    <motion.div 
                        className="absolute w-[70px] h-[85px] bg-white border border-gray-100 rounded-xl shadow-sm flex flex-col gap-2 p-3"
                        initial={{ x: 0, rotate: 0, scale: 0.8, opacity: 0 }}
                        animate={{ 
                            x: [0, -42, 0], 
                            rotate: [0, -12, 0],
                            scale: [0.8, 1, 0.8],
                            opacity: [0, 1, 0]
                        }}
                        transition={{ 
                            duration: 3, 
                            repeat: Infinity, 
                            ease: "easeInOut"
                        }}
                    >
                        <div className="w-8 h-2 bg-gray-100 rounded-full mb-1" />
                        <div className="w-full h-1 bg-gray-50 rounded-full" />
                        <div className="w-4/5 h-1 bg-gray-50 rounded-full" />
                        <div className="w-full h-1 bg-gray-50 rounded-full" />
                    </motion.div>

                    {/* Right Document */}
                    <motion.div 
                        className="absolute w-[70px] h-[85px] bg-white border border-gray-100 rounded-xl shadow-sm flex flex-col gap-2 p-3"
                         initial={{ x: 0, rotate: 0, scale: 0.8, opacity: 0 }}
                        animate={{ 
                            x: [0, 42, 0], 
                            rotate: [0, 12, 0],
                            scale: [0.8, 1, 0.8],
                            opacity: [0, 1, 0]
                        }}
                        transition={{ 
                            duration: 3, 
                            repeat: Infinity, 
                            ease: "easeInOut"
                        }}
                    >
                         <div className="w-8 h-2 bg-gray-100 rounded-full mb-1 ml-auto" />
                         <div className="w-full h-1 bg-gray-50 rounded-full" />
                         <div className="w-full h-1 bg-gray-50 rounded-full" />
                         <div className="w-3/4 h-1 bg-gray-50 rounded-full ml-auto" />
                    </motion.div>

                    {/* Central Shield */}
                    <motion.div 
                        className="relative z-10 w-20 h-20 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-2xl shadow-lg flex items-center justify-center text-white"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Shield size={32} fill="currentColor" className="opacity-90" />
                        
                        {/* Checkmark Badge */}
                        <div className="absolute -bottom-2 -right-2 bg-white p-[3px] rounded-full shadow-sm">
                            <div className="bg-[#10B981] rounded-full w-5 h-5 flex items-center justify-center">
                                <svg width="10" height="8" viewBox="0 0 10 8" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M1.5 4L3.5 6.5L8.5 1" />
                                </svg>
                            </div>
                        </div>
                    </motion.div>
                 </div>
            </div>
            <div>
                <h3 className="text-lg md:text-xl font-bold text-text-primary mb-2">For legal teams</h3>
                <p className="text-sm text-text-secondary leading-relaxed">CoreShift helps legal teams by streamlining compliance, managing contracts and policies.</p>
            </div>
        </motion.div>

        {/* Card 4: All Employee Data (Wide) */}
        <motion.div 
            className="col-span-1 lg:col-span-2 bg-white rounded-[32px] p-6 shadow-sm border border-border flex flex-col justify-between overflow-hidden group hover:shadow-md transition-shadow"
            variants={itemVariants}
        >
            <div className="h-full min-h-[200px] w-full bg-[#F9F9F9] rounded-2xl mb-6 relative flex overflow-hidden px-4 sm:px-8 py-6 gap-6">
                
                {/* Floating Icon */}
                <motion.div 
                    className="absolute top-4 right-4 hidden sm:flex w-10 h-10 bg-white border border-[#FF4D4D]/20 rounded-xl items-center justify-center shadow-sm z-10"
                    whileHover={{ rotate: 15, scale: 1.1 }}
                >
                    <FileBarChart size={20} className="text-[#FF4D4D]" />
                </motion.div>

                {/* Left Col: Employee List */}
                <div className="w-1/2 flex flex-col gap-3 pt-2">
                    <div className="flex justify-between items-center mb-1 pl-1">
                        <span className="text-xs font-bold text-gray-700">Employees</span>
                        <span className="text-[9px] text-gray-400">See all</span>
                    </div>
                    {[
                        {
                            name: "Willem Gray",
                            role: "Visual Director",
                            bg: "bg-blue-100",
                            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Willem&backgroundColor=e5e7eb"
                        },
                        {
                            name: "Dimitri Ryabell",
                            role: "PM/BA",
                            bg: "bg-green-100",
                            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dimitri&backgroundColor=e5e7eb"
                        },
                        {
                            name: "Olivia Klyver",
                            role: "PM/BA",
                            bg: "bg-orange-100",
                            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia&backgroundColor=e5e7eb"
                        }
                    ].map((user, i) => (
                        <motion.div 
                            key={i} 
                            className="bg-white rounded-xl p-2 shadow-sm border border-gray-100 flex items-center gap-3"
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.3 + (i * 0.1) }}
                            whileHover={{ x: 5 }}
                        >
                            <div className={`w-8 h-8 rounded-full ${user.bg} shrink-0 overflow-hidden`}>
                                <img src={user.avatar} alt={`${user.name} avatar`} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-[10px] font-bold text-gray-800 truncate">{user.name}</div>
                                <div className="text-[9px] text-gray-400 truncate">{user.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Right Col: Chart */}
                <div className="w-1/2 border-l border-dashed border-gray-200 pl-6 flex flex-col justify-end pb-2">
                    <div className="text-[10px] font-semibold text-gray-500 mb-3">Training Participation</div>
                    <div className="flex items-end gap-2 h-[100px] relative">
                         {/* Grid lines */}
                         <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-30">
                            <div className="w-full h-px bg-gray-300 border-t border-dashed" />
                            <div className="w-full h-px bg-gray-300 border-t border-dashed" />
                            <div className="w-full h-px bg-gray-300 border-t border-dashed" />
                         </div>

                        {[30, 50, 40, 80, 45].map((h, i) => (
                            <motion.div 
                                key={i} 
                                className={`flex-1 rounded-t-sm relative group-hover:opacity-100 transition-opacity ${i === 3 ? 'bg-gradient-to-t from-[#8B5CF6] to-[#A78BFA]' : 'bg-gray-200'}`} 
                                style={{ height: `${h}%` }}
                                initial={{ height: 0 }}
                                whileInView={{ height: `${h}%` }}
                                transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                                whileHover={{ scaleY: 1.05, originY: 1 }}
                            >
                                {i === 3 && (
                                    <motion.div 
                                        className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#0F0F10] text-white text-[9px] font-bold px-2 py-1 rounded-md shadow-md"
                                        initial={{ opacity: 0, y: 5 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1.2 }}
                                    >
                                        46%
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-lg">
                    <h3 className="text-lg md:text-xl font-bold text-text-primary mb-2">All employee data at once</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">Contact and personal information, paid and unpaid leave balances, career history, projects and more.</p>
                </div>
                <div className="shrink-0 hidden md:block">
                     <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400">
                        <Users size={18} />
                     </div>
                </div>
            </div>
        </motion.div>

        {/* Card 5: Teams & Employees (Circle) */}
        <motion.div 
            className="col-span-1 bg-white rounded-[32px] p-6 shadow-sm border border-border flex flex-col justify-between overflow-hidden group hover:shadow-md transition-shadow"
            variants={itemVariants}
        >
            <div className="h-[200px] w-full bg-[#F9F9F9] rounded-2xl mb-6 relative flex items-center justify-center overflow-hidden">
                <motion.div 
                    className="relative w-40 h-40 flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                    {/* Center Icon (Stationary relative to page) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white rounded-full shadow-soft flex items-center justify-center text-text-primary border border-gray-50">
                         <motion.div
                             animate={{ rotate: -360 }}
                             transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                         >
                            <Users size={24} className="text-gray-800" />
                         </motion.div>
                    </div>
                    
                    {/* Orbiting Avatars */}
                    {[...Array(8)].map((_, i) => {
                        const angle = (i * (360 / 8)) * (Math.PI / 180);
                        const radius = 65;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;
                        return (
                            <motion.div 
                                key={i}
                                className="absolute w-9 h-9 rounded-full ring-2 ring-white shadow-sm overflow-hidden bg-gray-100"
                                style={{ x, y }}
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.5 + (i * 0.05), type: "spring" }}
                            >
                                {/* Counter-rotate image to keep it upright */}
                                <motion.img 
                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}&backgroundColor=e5e7eb`} 
                                    alt="avatar"
                                    className="w-full h-full object-cover scale-[1.08]"
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                />
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
            <div>
                <h3 className="text-lg md:text-xl font-bold text-text-primary mb-2">For teams & employees</h3>
                <p className="text-sm text-text-secondary leading-relaxed">Get to know who is going to be out of office and be aware of upcoming events.</p>
            </div>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default BentoGrid;
