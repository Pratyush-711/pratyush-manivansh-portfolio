import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal, ArrowRight, Download, Send, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const { name, titles, subheading, statistics } = portfolioData.personalInfo;

  // Auto-rotate the roles every 3000ms
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [titles.length]);

  const handleScrollToSegment = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const offsetPos = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPos, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Dynamic Aurora Ambient Background Blurs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-[100px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none -z-10 animate-pulse" />

      {/* Grid Overlay Line Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none -z-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Main Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left z-10">
            {/* Soft Glow Hello Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex self-center lg:self-start items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-6 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-spin" />
              <span>Available for Opportunities</span>
            </motion.div>

            {/* Static Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none mb-4"
            >
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                {name}
              </span>
            </motion.h1>

            {/* Animated Roles Selector Carousel */}
            <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={roleIndex}
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -15, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="flex items-center gap-2.5 text-xl sm:text-2xl font-bold font-mono tracking-tight text-purple-400"
                >
                  <Terminal className="w-5 h-5 text-blue-500" />
                  <span>{titles[roleIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Detailed Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8"
            >
              {subheading}
            </motion.p>

            {/* Call to Action Buttons Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <button
                onClick={() => handleScrollToSegment('projects')}
                className="group relative px-6 py-3 cursor-pointer overflow-hidden rounded-full font-bold text-xs uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-md shadow-blue-500/15 hover:shadow-blue-500/30 transition-shadow duration-300"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center justify-center gap-2">
                  View Projects
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>

              <button
                onClick={() => handleScrollToSegment('contact')}
                className="group px-6 py-3 cursor-pointer rounded-full font-bold text-xs uppercase tracking-widest text-gray-300 hover:text-white border border-gray-800 hover:border-gray-700 bg-gray-950/40 hover:bg-gray-950/80 transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  Hire Me
                  <Send className="w-3.5 h-3.5 text-purple-400 group-hover:translate-y-[-1px] group-hover:translate-x-[1px] transition-transform" />
                </span>
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  // Trigger direct scrolling to Resume spot or show resume modal/info
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group px-6 py-3 cursor-pointer rounded-full font-bold text-xs uppercase tracking-widest text-blue-400 hover:text-blue-300 border border-blue-500/20 hover:border-blue-500/40 bg-blue-950/10 hover:bg-blue-950/20 transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  Download Resume
                  <Download className="w-3.5 h-3.5 text-blue-500 animate-bounce" />
                </span>
              </a>
            </motion.div>

            {/* Quick Stat Counter Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {statistics.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="p-4 rounded-2xl border border-gray-900 bg-gray-950/45 hover:bg-gray-950/80 hover:border-blue-500/10 transition-all shadow-md group text-center lg:text-left"
                >
                  <div className="font-extrabold text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 mb-1 group-hover:scale-[1.03] transition-transform origin-left">
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-gray-500 group-hover:text-gray-400 transition-colors">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Interactive 3D Hover Profile Card / Right Panel */}
          <div className="lg:col-span-5 flex items-center justify-center relative z-10 w-full max-w-sm mx-auto lg:max-w-none">
            {/* Behind Glowing Backlight Rings */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 opacity-20 blur-2xl animate-pulse" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              whileHover={{ rotateY: 5, rotateX: -5 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-full aspect-square rounded-[32px] p-2 border border-white/5 bg-gray-950/70 backdrop-blur-2xl shadow-2xl overflow-hidden group cursor-pointer"
            >
              {/* Internal subtle geometric lines overlay */}
              <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60 pointer-events-none z-10" />

              {/* Glowing halo outline that spins slowly */}
              <div className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_20%,#3b82f6_40%,#8b5cf6_60%,transparent_80%)] opacity-30 animate-[spin_8s_linear_infinite]" />

              <div className="absolute inset-1.5 rounded-[26px] bg-gray-950 overflow-hidden">
                {/* Simulated High-Tech Canvas/Grid background inside card */}
                <div className="absolute inset-0 bg-[radial-gradient(#1f2937_1px,transparent_1px)] bg-[size:16px_16px] opacity-40 z-0" />

                {/* Profile Photo - With high quality absolute representation */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-10">
                  <div className="relative w-44 h-44 rounded-full p-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 shadow-xl overflow-hidden group-hover:scale-105 transition-transform duration-500 mb-5">
                    <div className="w-full h-full rounded-full bg-gray-950 overflow-hidden relative flex items-center justify-center">
                      {/* High-tech custom digital logo backing with animated glow rings */}
                      <div className="absolute inset-0 bg-radial-gradient from-blue-500/10 via-transparent to-transparent animate-pulse" />
                      <div className="relative z-10 flex items-center justify-center bg-gray-950 text-white flex-col">
                        <span className="font-extrabold text-white text-4xl font-display tracking-tighter bg-clip-text bg-gradient-to-tr from-blue-400 via-indigo-200 to-purple-400">
                          PM
                        </span>
                        <div className="text-[8px] font-mono tracking-widest text-blue-400 mt-1.5 uppercase bg-blue-500/5 px-2 py-0.5 rounded border border-blue-500/10">
                          Full Stack Developer
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="font-sans font-bold text-xl text-white mb-1 shadow-sm">
                      Pratyush Manivansh
                    </div>
                    <div className="text-xs font-mono text-gray-500 tracking-wider mb-4 uppercase">
                      Codebase Architect
                    </div>

                    {/* Miniature floating microservice representation boxes */}
                    <div className="flex gap-2 justify-center">
                      <span className="text-[10px] bg-blue-950/60 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-md font-mono">
                        Spring Boot
                      </span>
                      <span className="text-[10px] bg-indigo-950/60 text-indigo-400 border border-indigo-500/20 px-2.5 py-1 rounded-md font-mono">
                        React.js
                      </span>
                      <span className="text-[10px] bg-purple-950/60 text-purple-400 border border-purple-500/20 px-2.5 py-1 rounded-md font-mono">
                        DevOps
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Orbiting Tech Node Icons */}
              <div className="absolute top-1/4 right-6 bg-gray-900/90 border border-blue-500/30 p-2.5 rounded-2xl shadow-xl backdrop-blur-md animate-bounce pointer-events-none text-blue-400 select-none hidden sm:block z-20">
                <span className="text-sm font-bold font-mono">☕ Java</span>
              </div>
              <div className="absolute bottom-1/4 left-6 bg-gray-900/90 border border-purple-500/30 p-2.5 rounded-2xl shadow-xl backdrop-blur-md animate-bounce pointer-events-none text-purple-400 select-none hidden sm:block delay-1000 z-20">
                <span className="text-sm font-bold font-mono">⚡ Spring</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
