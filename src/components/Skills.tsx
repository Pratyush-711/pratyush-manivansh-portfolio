import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout, Cpu, Database, Infinity, Layers, CheckCircle2, Brain } from 'lucide-react';
import { portfolioData } from '../data';

export default function Skills() {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', title: 'All Technologies', icon: Layers },
    ...skills.map((category) => {
      let icon = Layout;
      if (category.id === 'backend') icon = Cpu;
      if (category.id === 'database') icon = Database;
      if (category.id === 'devops') icon = Infinity;
      if (category.id === 'ai_analytics') icon = Brain;
      return { id: category.id, title: category.title, icon };
    }),
  ];

  // Filter skills based on user state
  const displayedSkills = activeCategory === 'all'
    ? skills.flatMap((c) => c.skills.map((s) => ({ ...s, categoryId: c.id })))
    : skills.find((c) => c.id === activeCategory)?.skills.map((s) => ({ ...s, categoryId: activeCategory })) || [];

  return (
    <section id="skills" className="relative py-24 border-t border-gray-900/50">
      {/* Background neon blurs */}
      <div className="absolute left-1/4 top-1/2 w-80 h-80 rounded-full bg-purple-500/5 blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono font-bold tracking-widest text-[#8b5cf6] uppercase mb-2"
          >
            Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Stack Architecture
            </span>
          </motion.h2>
          <div className="mt-3 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Filter Navigation Rails */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer ${
                  active
                    ? 'border-blue-500/30 bg-gradient-to-r from-blue-950/40 to-purple-950/40 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)] scale-[1.02]'
                    : 'border-gray-900 bg-gray-950/20 text-gray-400 hover:text-white hover:border-gray-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-blue-400' : 'text-gray-500'}`} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Modular Skills Grid with animated entrance */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {displayedSkills.map((skill, index) => {
              // Custom neon borders based on categorization
              let strokeColor = 'group-hover:border-blue-500/30';
              let badgeBg = 'bg-blue-500/5 text-blue-400 border-blue-500/10';
              let barColor = 'from-blue-600 to-blue-400';

              if (skill.categoryId === 'backend') {
                strokeColor = 'group-hover:border-purple-500/30';
                badgeBg = 'bg-purple-500/5 text-purple-400 border-purple-500/10';
                barColor = 'from-purple-600 to-purple-400';
              } else if (skill.categoryId === 'database') {
                strokeColor = 'group-hover:border-emerald-500/30';
                badgeBg = 'bg-emerald-500/5 text-emerald-400 border-emerald-500/10';
                barColor = 'from-emerald-600 to-emerald-400';
              } else if (skill.categoryId === 'devops') {
                strokeColor = 'group-hover:border-coral-500/30';
                badgeBg = 'bg-orange-500/5 text-orange-400 border-orange-500/10';
                barColor = 'from-orange-600 to-orange-400';
              }

              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: Math.min(10, index) * 0.05 }}
                  className={`group p-5 rounded-2xl border border-gray-900 bg-gray-950/45 hover:bg-gray-950/80 transition-all duration-300 ${strokeColor} shadow-md overflow-hidden relative`}
                >
                  {/* Subtle hover gradient inside individual bento card */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/[0.01] pointer-events-none" />

                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`p-1 rounded-md ${badgeBg} border`}>
                        <CheckCircle2 className="w-3.5 h-3.5 currentColor" />
                      </div>
                      <h4 className="text-sm font-bold text-gray-200 group-hover:text-white transition-colors">
                        {skill.name}
                      </h4>
                    </div>

                    <span className="text-xs font-mono font-bold text-gray-500 group-hover:text-gray-300">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progressive Meter Slider */}
                  <div className="h-1.5 w-full bg-gray-900 rounded-full overflow-hidden mb-3.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full rounded-full bg-gradient-to-r ${barColor}`}
                    />
                  </div>

                  {/* Informational Subtext */}
                  {skill.info && (
                    <p className="text-[11px] font-mono leading-relaxed text-gray-500 group-hover:text-gray-400 transition-colors">
                      {skill.info}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
