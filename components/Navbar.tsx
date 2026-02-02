import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from './AuthContext';
import { Menu, X } from 'lucide-react';
import { useScrollContext } from './ScrollContext';
const logoUrl = new URL('../logo.png', import.meta.url).href;

const Navbar: React.FC = () => {
  const { user, loading, signOut } = useAuth();
  const location = useLocation();
  const { scrollContainerRef } = useScrollContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showMobileCta, setShowMobileCta] = useState(() => location.pathname !== '/');
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);
  const navItems = user
    ? [
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'Pricing', to: '/pricing' },
        { label: 'Community', to: '/community' },
      ]
    : [
        { label: 'Overview', to: '/overview' },
        { label: 'Modules', to: '/modules' },
        { label: 'Pricing', to: '/pricing' },
        { label: 'Templates', to: '/n8n-workflow-templates' },
      ];

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (location.pathname !== '/') {
      setHeroCtaVisible(false);
      return;
    }
    const target = document.getElementById('hero-cta-primary');
    if (!target) {
      setHeroCtaVisible(false);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setHeroCtaVisible(entry?.isIntersecting ?? false);
      },
      {
        root: scrollContainerRef?.current ?? null,
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px',
      }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [location.pathname, scrollContainerRef]);

  useEffect(() => {
    // Show the floating CTA only after the hero CTA leaves view (on home) or immediately on other routes.
    if (location.pathname !== '/') {
      setShowMobileCta(true);
    } else {
      setShowMobileCta(!heroCtaVisible);
    }
  }, [location.pathname, heroCtaVisible]);

  return (
    <>
      <div className="absolute top-3 sm:top-4 md:top-8 left-0 right-0 z-50 flex justify-center w-full pointer-events-none px-4 md:px-6">
        <div
          className="w-full max-w-[980px] h-[56px] sm:h-[64px] bg-white/90 backdrop-blur-sm rounded-[32px] border border-[#ECEAE6] shadow-sm flex items-center justify-between px-4 sm:px-5 md:px-6 pointer-events-auto"
        >
          {/* Left: Brand */}
          <Link to="/" className="flex items-center gap-2 md:gap-3 shrink-0">
            <div className="w-8 h-8 flex items-center justify-center shrink-0">
              <img src={logoUrl} alt="The N8N BD logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-sans font-bold text-sm sm:text-base md:text-lg text-text-primary tracking-tight whitespace-nowrap">The N8N BD</span>
          </Link>

          {/* Middle: Links - Hidden on Mobile */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-[14px] font-medium text-text-secondary hover:text-accent-violet transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            {!loading && user ? (
              <div className="hidden md:flex items-center gap-3">
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center gap-2 rounded-full bg-accent-violet px-4 py-2 text-[13px] font-medium text-white shadow-sm transition hover:shadow-glow"
                  aria-label="Sign out"
                >
                  <span className="max-w-[160px] truncate">
                    {user.user_metadata?.full_name ?? user.email ?? 'Signed in'}
                  </span>
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path
                      d="M5 4h8a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path d="M14 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M17 9l3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/sign-in"
                  className="hidden md:block text-[14px] font-medium text-text-primary px-4 py-2 rounded-full hover:bg-gray-50 transition-colors dark-hover"
                >
                  Sign in
                </Link>
                <Link
                  to="/book-demo"
                  className="hidden sm:inline-flex h-[40px] px-4 md:px-5 bg-accent-violet text-white text-[13px] md:text-[14px] font-medium rounded-[18px] hover:shadow-glow transition-all hover:scale-105 active:scale-95 whitespace-nowrap items-center justify-center"
                >
                  Book a demo
                </Link>
              </>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-text-primary shadow-sm transition hover:bg-gray-50"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden pointer-events-auto">
            <button
              type="button"
              className="absolute inset-0"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            />
            <div className="absolute left-4 right-4 top-4 rounded-[28px] border border-border bg-white/95 p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-text-primary">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white text-text-primary"
                  aria-label="Close menu"
                >
                  <X size={16} />
                </button>
              </div>
              <nav className="mt-4 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-text-primary transition hover:bg-gray-50"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 flex flex-col gap-2">
                {!loading && user ? (
                  <button
                    type="button"
                    onClick={() => {
                      signOut();
                      setMobileOpen(false);
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-border px-4 py-2 text-sm font-semibold text-text-primary"
                  >
                    Sign out
                  </button>
                ) : (
                  <Link
                    to="/sign-in"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center rounded-full border border-border px-4 py-2 text-sm font-semibold text-text-primary"
                  >
                    Sign in
                  </Link>
                )}
                <Link
                  to="/book-demo"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-full bg-accent-violet px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:shadow-glow"
                >
                  Book a demo
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {showMobileCta && (
          <motion.div
            initial={{ y: 72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 72, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed bottom-4 left-0 right-0 z-[60] px-4 sm:hidden"
          >
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-white/95 p-3 shadow-soft backdrop-blur">
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-border bg-white">
                  <img src={logoUrl} alt="The N8N BD" className="h-full w-full object-contain" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-text-primary">Book a demo</div>
                  <div className="truncate text-xs text-text-secondary">See workflows in 30 minutes</div>
                </div>
              </div>
              <Link
                to="/book-demo"
                className="animate-gentle-bounce inline-flex shrink-0 items-center justify-center rounded-full bg-accent-violet px-4 py-2 text-xs font-semibold text-white shadow-sm"
              >
                Book
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
