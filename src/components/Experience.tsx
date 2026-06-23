import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Building2, MapPin, Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data';

export default function Experience() {
  const { experiences } = portfolioData;

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="experience" className="relative py-24 border-t border-gray-900/50">
      {/* Aurora glow spot behind */}
      <div className="absolute right-1/4 top-1/4 w-80 h-80 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono font-bold tracking-widest text-[#3b82f6] uppercase mb-2"
          >
            Employment History
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Timeline
            </span>
          </motion.h2>
          <div className="mt-3 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Timeline Line & Node grid */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-0 sm:after:absolute sm:after:left-1/2 sm:after:top-0 sm:after:bottom-0 sm:after:w-[1px] sm:after:bg-gray-900">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={exp.id}
                className={`relative mb-12 sm:mb-16 sm:flex sm:justify-between items-start ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Visual Connector Dot on desktop */}
                <div className="absolute left-[-24px] sm:left-1/2 sm:translate-x-[-8px] top-6 w-4.5 h-4.5 rounded-full bg-gray-950 border-2 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] z-20" />

                {/* Left/Right Container Block */}
                <div className="w-full sm:w-[45%]">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    whileHover={{ y: -4 }}
                    className="p-6 rounded-3xl border border-white/5 bg-gray-950/45 hover:bg-gray-950/80 hover:border-blue-500/15 transition-all duration-300 shadow-xl group cursor-pointer relative"
                  >
                    {/* Glowing highlight ribbon */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full" />

                    {/* Metadata Header line */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                      {/* Company Tag */}
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-blue-400 bg-blue-500/5 border border-blue-500/10 px-2.5 py-1 rounded-full">
                        <Building2 className="w-3 h-3" />
                        {exp.company}
                      </span>

                      {/* Period calendar stamp */}
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-gray-500">
                        <Calendar className="w-3 h-3 text-purple-400" />
                        {exp.period}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-100 group-hover:text-white mb-1 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-xs text-gray-500 mb-4 flex items-center gap-1 font-sans">
                      <MapPin className="w-3 h-3 text-gray-600" />
                      {exp.location}
                    </div>

                    {/* Short Paragraph Summary */}
                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 font-sans">
                      {exp.summary}
                    </p>

                    {/* Bullet Achievements List */}
                    <ul className="space-y-2 mb-6 border-l border-gray-900 pl-4">
                      {exp.bullets.map((bullet, bulletIdx) => (
                        <li
                          key={bulletIdx}
                          className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors leading-relaxed list-none relative before:absolute before:left-[-12px] before:top-2 before:w-1 before:h-1 before:rounded-full before:bg-blue-500/50"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {/* Skill Tags Acquired */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-900">
                      {exp.skillsAcquired.map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] bg-gray-900/55 text-gray-400 border border-gray-800/60 px-2.5 py-0.5 rounded-md font-mono"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Secure Reference Verification Trigger */}
                    {exp.certificateUrl && (
                      <div className="mt-4 pt-3 border-t border-gray-900/40 flex justify-end">
                        <a
                          href="#contact"
                          onClick={handleScrollToContact}
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-purple-400 group-hover:text-purple-300 hover:underline cursor-pointer"
                        >
                          <span>Verify Internship Credential</span>
                          <ExternalLink className="w-3 h-3 text-purple-500" />
                        </a>
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Empty Spacer Column for balancing desktop grid layout */}
                <div className="hidden sm:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
