import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Sparkles, Terminal } from 'lucide-react';

// Sub-components imports
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import GitHubDashboard from './components/GitHubDashboard';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // Cursor coordinate tracker state for fluid backlight trail
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHoveringClickables, setIsHoveringClickables] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Tracks if user hovers on items they can click to toggle magnifying sizes of light
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isClickable = 
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        (typeof target.closest === 'function' && (
          target.closest('button') ||
          target.closest('a') ||
          target.closest('.cursor-pointer')
        )) ||
        (target.classList && typeof target.classList.contains === 'function' && target.classList.contains('cursor-pointer'));

      setIsHoveringClickables(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Top progress scroll indicator linking
  const { scrollYProgress } = useScroll();
  const scaleXSpring = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen text-gray-100 bg-[#030712] selection:bg-blue-600/30 selection:text-white">
      {/* 1. Star / Aurora Ambient Flow Backgound */}
      <ParticleBackground />

      {/* 2. Responsive Mouse Ambient Glow Spot (Desktop only) */}
      <div
        className="hidden md:block fixed pointer-events-none -z-40 transition-all duration-300 rounded-full"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
          width: isHoveringClickables ? '180px' : '100px',
          height: isHoveringClickables ? '180px' : '100px',
          background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(139,92,246,0.02) 60%, transparent 100%)',
          filter: 'blur(10px)',
          willChange: 'transform'
        }}
      />

      {/* 3. Top Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 origin-left z-[100]"
        style={{ scaleX: scaleXSpring }}
      />

      {/* 4. Layout Architecture */}
      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <GitHubDashboard />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
