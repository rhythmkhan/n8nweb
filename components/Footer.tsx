import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Facebook, Moon, Sun } from 'lucide-react';
import BlurText from './BlurText';

interface FooterProps {
  isActive: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
}

const Footer: React.FC<FooterProps> = ({ isActive, isDark, onToggleTheme }) => {
  const logoUrl = new URL('../logo.png', import.meta.url).href;
  return (
    <div className="w-full relative flex flex-col justify-between px-4 sm:px-6 lg:px-20 py-10 md:py-12 lg:py-16 overflow-hidden">

      {/* Content */}
      <div className="flex flex-col lg:flex-row justify-between items-start z-10 gap-10 lg:gap-0">
        <div className="max-w-xs">
          <BlurText
            text="The N8N BD"
            tag="h3"
            className="font-bold text-xl mb-4 text-text-primary"
          />
          <BlurText
            text="Learn automation fast with project-based courses, downloadable assets, and guided labs."
            tag="p"
            className="text-text-secondary"
            mode="word"
          />
        </div>

        <div className="flex flex-wrap gap-10 lg:gap-20">
          <div>
            <h4 className="font-semibold mb-4">Courses</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <Link to="/course" className="hover:text-text-primary transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link to="/bundles" className="hover:text-text-primary transition-colors">
                  Bundles
                </Link>
              </li>
              <li>
                <Link to="/certification" className="hover:text-text-primary transition-colors">
                  Certification
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-text-primary transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <Link to="/about" className="hover:text-text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/instructors" className="hover:text-text-primary transition-colors">
                  Instructors
                </Link>
              </li>
              <li>
                <Link to="/affiliates" className="hover:text-text-primary transition-colors">
                  Affiliates
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <Link to="/help" className="hover:text-text-primary transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-text-primary transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link to="/n8n-automation-consultation" className="hover:text-text-primary transition-colors">
                  Consultation
                </Link>
              </li>
              <li>
                <Link to="/status" className="hover:text-text-primary transition-colors">
                  System Status
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <Link to="/faq" className="hover:text-text-primary transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/n8n-tutorial-bangla" className="hover:text-text-primary transition-colors">
                  Tutorials
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/n8n-hosting-bangladesh" className="hover:text-text-primary transition-colors">
                  Hosting
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <Link to="/privacy" className="hover:text-text-primary transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-text-primary transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-text-primary transition-colors">
                  Refunds
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse lg:flex-row justify-between items-start lg:items-end z-10 gap-6 lg:gap-0 mt-10 lg:mt-20">
        <div className="text-text-secondary text-sm">© 2026 The N8N BD.</div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer dark-hover">
            <Twitter size={18} className="text-text-primary" />
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer dark-hover">
            <Linkedin size={18} className="text-text-primary" />
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer dark-hover">
            <Facebook size={18} className="text-text-primary" />
          </div>
          <div className="h-6 w-px bg-border mx-1" />
          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-toggle w-10 h-10 rounded-full border border-border bg-white/80 flex items-center justify-center text-text-primary hover:bg-gray-50 transition-colors"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      {/* Big Blurred Background Text */}
      <motion.div
        className="absolute bottom-0 sm:bottom-[-16px] lg:bottom-[-60px] right-5 lg:right-10 pointer-events-none"
        style={{ filter: 'blur(8px)' }}
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img
          src={logoUrl}
          alt=""
          className="h-[120px] sm:h-[180px] lg:h-[260px] opacity-[0.4]"
        />
      </motion.div>
    </div>
  );
};

export default Footer;
