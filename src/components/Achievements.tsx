import { motion } from 'motion/react';
import { Award, Zap, Server, BarChart3, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data';

export default function Achievements() {
  const { achievements } = portfolioData;

  const getIcon = (name: string) => {
    switch (name) {
      case 'GraduationCap': return GraduationCap;
      case 'Server': return Server;
      default: return Zap;
    }
  };

  return (
    <section id="achievements" className="relative py-24 border-t border-gray-900/50 bg-[#030712]">
      {/* Background soft blurs */}
      <div className="absolute right-1/4 top-1/2 w-80 h-80 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono font-bold tracking-widest text-[#3b82f6] uppercase mb-2"
          >
            Milestones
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
              Achievements
            </span>
          </motion.h2>
          <div className="mt-3 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Milestone boxes grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, idx) => {
            const Icon = getIcon(ach.iconName);
            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="group p-6 rounded-3xl border border-white/5 bg-gray-950/45 hover:border-blue-500/10 hover:bg-gray-950 transition-all duration-300 shadow-xl text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/5 text-blue-400 border border-blue-500/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">{ach.date}</span>
                  </div>

                  <h3 className="text-base font-bold text-gray-100 group-hover:text-white transition-colors mb-2 leading-snug">
                    {ach.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-6 font-sans">
                    {ach.description}
                  </p>
                </div>

                {ach.metric && (
                  <div className="pt-4 border-t border-gray-900/40 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                      Key metric
                    </span>
                    <span className="text-xs font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                      {ach.metric}
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
