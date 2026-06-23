import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Calendar, Award, Building2, MapPin } from 'lucide-react';
import { portfolioData } from '../data';

export default function About() {
  const { aboutStory, strengths, weakness, objective } = portfolioData.personalInfo;
  const { education } = portfolioData;

  const highlights = [
    { title: 'Computer Science Graduate', description: 'Completed B.E. in CSE from GCT Namakkal (2022-2026)', icon: GraduationCap },
    { title: 'Full Stack Developer', description: 'Experienced in MERN stacks & custom API builds', icon: BookOpen },
    { title: 'Java Developer', description: 'Architecting RESTful Spring Boot enterprise APIs', icon: Award },
    { title: 'Cloud & DevOps Learner', description: 'Configuring Docker containers & GitHub Actions', icon: Building2 },
  ];

  return (
    <section id="about" className="relative py-24 border-t border-gray-900/50">
      {/* Glow Effect Ambient Light */}
      <div className="absolute right-10 top-1/3 w-80 h-80 rounded-full bg-blue-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono font-bold tracking-widest text-blue-500 uppercase mb-2"
          >
            About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            The Engineer Behind{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              The Code
            </span>
          </motion.h2>
          <div className="mt-3 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Focus Badges and Short Story */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-3xl border border-white/5 bg-gray-950/45 backdrop-blur-xl"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping" />
                Professional Narrative
              </h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed whitespace-pre-line mb-6">
                {aboutStory}
              </p>

              {/* Download Resume Block inside narrations */}
              <div className="pt-4 border-t border-gray-900 flex flex-wrap gap-4 items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">
                    Current Location
                  </div>
                  <div className="text-sm font-semibold text-gray-300 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-500" />
                    {portfolioData.personalInfo.address}
                  </div>
                </div>

                <a
                  href="#contact"
                  className="px-5 py-2 rounded-xl text-xs font-mono font-bold tracking-widest text-[#030712] bg-gradient-to-l from-white via-gray-100 to-gray-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5"
                >
                  Download CV 📄
                </a>
              </div>
            </motion.div>

            {/* Core Domain Highlight Quadrant Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((high, idx) => {
                const Icon = high.icon;
                return (
                  <motion.div
                    key={high.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="p-5 rounded-2xl border border-gray-900 bg-gray-950/20 hover:border-blue-500/10 hover:bg-gray-950/60 transition-all shadow-md group border-l-2 border-l-blue-500/20 hover:border-l-blue-500"
                  >
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-500/5 text-blue-400 mb-3.5 group-hover:bg-blue-500/10 group-hover:text-blue-300 transition-all">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="text-sm font-bold text-gray-200 mb-1 group-hover:text-white">
                      {high.title}
                    </div>
                    <div className="text-xs text-gray-500 group-hover:text-gray-400 leading-normal">
                      {high.description}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Education Timeline Pathway */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-3xl border border-white/5 bg-gray-950/45 backdrop-blur-xl"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-purple-400" />
                Academic Milestones
              </h3>

              <div className="relative border-l border-gray-900 pl-6 space-y-8 ml-3">
                {/* 1. College Degree */}
                <div className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-blue-500 border-2 border-gray-950 shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className="text-xs font-mono font-medium text-blue-400 bg-blue-500/5 border border-blue-500/10 px-2.5 py-0.5 rounded-full">
                      {education.period}
                    </span>
                    <span className="text-xs font-mono text-purple-400 bg-purple-500/5 border border-purple-500/10 px-2.5 py-0.5 rounded-full font-bold">
                      {education.score}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-gray-200">
                    {education.degree} in {education.major}
                  </h4>
                  <div className="text-xs text-gray-400 mt-0.5 flex flex-col sm:flex-row sm:items-center sm:gap-2">
                    <span>{education.institution}</span>
                    <span className="hidden sm:inline text-gray-600">•</span>
                    <span className="text-gray-500">{education.location}</span>
                  </div>
                </div>

                {/* 2. Higher Secondary */}
                <div className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-purple-500 border-2 border-gray-950" />
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className="text-xs font-mono text-gray-500">
                      {education.highSchool.period}
                    </span>
                    <span className="text-xs font-mono text-gray-400 font-bold">
                      {education.highSchool.score}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-200">
                    Higher Secondary School Certificate (HSC)
                  </h4>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {education.highSchool.name}
                  </div>
                </div>

                {/* 3. Secondary School */}
                <div className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-gray-700 border-2 border-gray-950" />
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className="text-xs font-mono text-gray-500">
                      {education.school.period}
                    </span>
                    <span className="text-xs font-mono text-gray-400 font-bold">
                      {education.school.score}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-200">
                    Secondary School Leaving Certificate (SSLC)
                  </h4>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {education.school.name}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Professional DNA & Strengths/Objective Showcase */}
        {objective && strengths && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 p-6 sm:p-10 rounded-3xl border border-white/5 bg-gradient-to-br from-gray-950/50 via-gray-950/25 to-blue-950/5 backdrop-blur-xl space-y-8"
          >
            {/* Top Level Career Objective Badge */}
            <div className="space-y-3">
              <div className="text-[10px] font-mono tracking-widest text-blue-400 uppercase font-bold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Career Target & Vision
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-300 tracking-tight leading-relaxed">
                "{objective}"
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-gray-900/60">
              {/* Highlight Strengths */}
              <div className="md:col-span-7 space-y-4">
                <div className="text-[10px] font-mono tracking-widest text-purple-400 uppercase font-bold">
                  Core Professional Competencies
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {strengths.map((str: any) => (
                    <div
                      key={str.name}
                      className="p-4 rounded-xl border border-gray-900/60 bg-gray-950/30 hover:border-gray-800 transition-colors"
                    >
                      <div className="text-xs font-mono text-gray-200 font-bold mb-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        {str.name}
                      </div>
                      <p className="text-[11px] text-gray-500 leading-relaxed">
                        {str.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Meticulous Quality catalyst (Weakness Integration) */}
              <div className="md:col-span-5 space-y-4">
                <div className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase font-bold">
                  Mindset & Quality Metrics
                </div>
                <div className="p-5 rounded-2xl border border-dashed border-gray-800 bg-gray-950/10 space-y-3">
                  <div className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
                    <span className="inline-flex w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                    {weakness.title}
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    {weakness.desc}
                  </p>
                  <div className="pt-2 text-[10px] font-mono text-indigo-400 italic">
                    "Striving for modular perfection with agile execution workflows."
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
