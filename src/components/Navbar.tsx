import { useState, useEffect } from 'react';
import { Menu, X, LayoutTemplate, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navItems = [
  { id: 'hero', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'skills', name: 'Skills' },
  { id: 'experience', name: 'Experience' },
  { id: 'projects', name: 'Projects' },
  { id: 'github', name: 'GitHub' },
  { id: 'certifications', name: 'Certifications' },
  { id: 'contact', name: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSegment, setActiveSegment] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active element intersection
      const segments = navItems.map((item) => {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Find which section takes up the screen center
          return {
            id: item.id,
            top: rect.top,
            bottom: rect.bottom,
            visibleHeight: Math.max(0, Math.min(window.innerHeight, rect.bottom) - Math.max(0, rect.top))
          };
        }
        return { id: item.id, top: 0, bottom: 0, visibleHeight: 0 };
      });

      const primary = segments.reduce((max, curr) => (curr.visibleHeight > max.visibleHeight ? curr : max), { id: 'hero', visibleHeight: -1 });
      if (primary && primary.visibleHeight > 0) {
        setActiveSegment(primary.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.header
      id="main-nav"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-gray-950/70 backdrop-blur-xl border-b border-gray-900/50 shadow-lg shadow-black/40'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Branding */}
          <div
            onClick={() => scrollTo('hero')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="relative w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden bg-gradient-to-tr from-blue-600 to-purple-600 transition-transform duration-300 group-hover:scale-105">
              <span className="font-bold text-white text-md select-none">PM</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div>
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-300 text-lg tracking-tight">
                Pratyush
              </span>
              <span className="hidden sm:inline font-light text-gray-500 text-xs ml-1.5 uppercase tracking-widest">
                Portfoli.io
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 bg-gray-900/35 border border-white/5 rounded-full px-2 py-1 backdrop-blur-sm">
            {navItems.map((item) => {
              const active = activeSegment === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    active ? 'text-white' : 'text-gray-400 hover:text-white/80'
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {active && (
                    <motion.div
                      layoutId="activeTabGlow"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/25 to-purple-600/25 border border-blue-500/30 -z-0 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Hire Me Desktop Action */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => scrollTo('contact')}
              className="relative px-5 py-2 overflow-hidden rounded-full group cursor-pointer border border-blue-500/40 bg-gradient-to-r from-blue-950/20 to-purple-950/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              <div className="absolute -inset-px bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 blur transition-all duration-500 -z-10 group-hover:duration-200" />
              <span className="relative flex items-center gap-1.5 text-xs font-semibold text-blue-100 uppercase tracking-widest">
                Hire Me
                <Coffee className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-900 border border-transparent hover:border-gray-800 transition-all cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-950/95 backdrop-blur-2xl border-b border-gray-900 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium tracking-wide transition-all ${
                    activeSegment === item.id
                      ? 'text-white bg-blue-500/10 border-l-2 border-blue-500 pl-6'
                      : 'text-gray-400 hover:text-white hover:bg-gray-900'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-4 px-4">
                <button
                  onClick={() => scrollTo('contact')}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-center text-xs font-bold text-white uppercase tracking-widest shadow-lg shadow-blue-500/20"
                >
                  Get In Touch
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
