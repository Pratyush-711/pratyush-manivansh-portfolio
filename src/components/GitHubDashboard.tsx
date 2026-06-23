import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GitPullRequest, GitMerge, Star, Code, GitFork, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data';

export default function GitHubDashboard() {
  const { github } = portfolioData;
  const [hoveredCell, setHoveredCell] = useState<{ day: string; count: number } | null>(null);

  // Generate a mock grid representing 24 weeks of active timeline commits
  const weeks = 24;
  const daysPerWeek = 7;
  const totalCells = weeks * daysPerWeek;

  // Simple seed to generate nice realistic variations of commit shades
  const getShadeClass = (commits: number) => {
    if (commits === 0) return 'bg-gray-950 border-gray-950/20';
    if (commits < 3) return 'bg-emerald-950/50 border-emerald-950/20';
    if (commits < 6) return 'bg-emerald-800/60 border-emerald-800/40';
    if (commits < 9) return 'bg-emerald-600/70 border-emerald-600/40';
    return 'bg-emerald-400 border-emerald-400/30 shadow-[0_0_8px_rgba(52,211,153,0.3)]';
  };

  // Pre-calculate cells with random/patterned seeds for stable render
  const cellData = Array.from({ length: totalCells }).map((_, idx) => {
    // Generate dates working backwards
    const date = new Date();
    date.setDate(date.getDate() - (totalCells - idx));
    const dayStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    // Patterned but varying commit counts for a realistic looking graph
    let count = 0;
    const dayOfWeek = date.getDay();
    const cycle = (idx % 13) + (idx % 7);

    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      if (cycle % 3 === 0) count = Math.floor(Math.random() * 4);
      else if (cycle % 4 === 0) count = Math.floor(Math.random() * 7 + 2);
      else if (cycle % 5 === 0) count = Math.floor(Math.random() * 11 + 4);
      else count = 1;
    } else {
      if (Math.random() > 0.8) count = Math.floor(Math.random() * 3);
    }

    return { day: dayStr, count };
  });

  return (
    <section id="github" className="relative py-24 border-t border-gray-900/50 bg-[#030712]">
      {/* Background purple spot */}
      <div className="absolute right-1/4 top-1/2 w-80 h-80 rounded-full bg-purple-500/5 blur-[90px] pointer-events-none -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase mb-2"
          >
            Open Source Activity
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            GitHub{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">
              Contribution Console
            </span>
          </motion.h2>
          <div className="mt-3 w-12 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Heatmap & Numeric statistics */}
          <div className="lg:col-span-8 space-y-6">
            {/* Heatmap Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="p-5 sm:p-6 rounded-3xl border border-white/5 bg-gray-950/45 backdrop-blur-xl group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <h3 className="text-sm font-bold text-gray-200">
                    Live Git Contribution Tracker (24 Weeks)
                  </h3>
                </div>
                <div className="text-[10px] font-mono text-gray-500 flex items-center gap-1">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 bg-gray-950 rounded" />
                  <span className="w-2.5 h-2.5 bg-emerald-950/50 rounded" />
                  <span className="w-2.5 h-2.5 bg-emerald-800/60 rounded" />
                  <span className="w-2.5 h-2.5 bg-emerald-600/70 rounded" />
                  <span className="w-2.5 h-2.5 bg-emerald-400 rounded" />
                  <span>More</span>
                </div>
              </div>

              {/* Grid block wrapper */}
              <div className="relative overflow-x-auto pb-2 scrollbar-none">
                <div className="grid grid-rows-7 grid-flow-col gap-[3px] min-w-[500px] select-none">
                  {cellData.map((cell, idx) => (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredCell(cell)}
                      onMouseLeave={() => setHoveredCell(null)}
                      className={`aspect-square w-full rounded-[2.5px] border cursor-pointer transition-colors duration-150 ${getShadeClass(
                        cell.count
                      )}`}
                    />
                  ))}
                </div>

                {/* Standard floating details tooltip in matrix context */}
                <div className="h-6 mt-4 relative text-center">
                  <AnimatePresence>
                    {hoveredCell && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="inline-block text-[11px] font-mono bg-emerald-950/90 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/20"
                      >
                        {hoveredCell.count === 0 ? 'No contributions' : `${hoveredCell.count} commits`} on{' '}
                        {hoveredCell.day}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Standard Metrics Counter Block */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl border border-gray-900 bg-gray-950/20 text-center">
                <div className="font-extrabold text-2xl text-emerald-400">{github.totalCommits}</div>
                <div className="text-[10px] uppercase font-mono tracking-wider text-gray-500 mt-1">
                  Commit Logs
                </div>
              </div>
              <div className="p-4 rounded-2xl border border-gray-900 bg-gray-950/20 text-center">
                <div className="font-extrabold text-2xl text-blue-400">+{github.prCount}</div>
                <div className="text-[10px] uppercase font-mono tracking-wider text-gray-500 mt-1">
                  PRs Merged
                </div>
              </div>
              <div className="p-4 rounded-2xl border border-gray-900 bg-gray-950/20 text-center">
                <div className="font-extrabold text-2xl text-purple-400">{github.issuesClosed}</div>
                <div className="text-[10px] uppercase font-mono tracking-wider text-gray-500 mt-1">
                  Issues audit
                </div>
              </div>
              <div className="p-4 rounded-2xl border border-gray-900 bg-gray-950/20 text-center">
                <div className="font-extrabold text-2xl text-yellow-400">{github.starsGained} ★</div>
                <div className="text-[10px] uppercase font-mono tracking-wider text-gray-500 mt-1">
                  Stars Received
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Languages & Active Repository List */}
          <div className="lg:col-span-4 space-y-6">
            {/* Languages Distribution Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="p-5.5 rounded-3xl border border-white/5 bg-gray-950/45 backdrop-blur-xl"
            >
              <h3 className="text-sm font-bold text-gray-200 mb-4 flex items-center gap-2">
                <Code className="w-4 h-4 text-emerald-400" />
                Language Metrics
              </h3>

              {/* Segmented Progress Bar */}
              <div className="h-2.5 w-full bg-gray-900 rounded-full overflow-hidden flex mb-5">
                {github.languages.map((lang, idx) => (
                  <div
                    key={lang.name}
                    style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                    className={`h-full ${idx === 0 ? 'rounded-l-full' : ''} ${
                      idx === github.languages.length - 1 ? 'rounded-r-full' : ''
                    }`}
                  />
                ))}
              </div>

              {/* List grid values */}
              <div className="space-y-2.5">
                {github.languages.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                      <span className="text-gray-300">{lang.name}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-gray-500">{lang.percentage}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Leading Repositories Showcase List */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 px-1">
                Primary Repositories
              </div>

              {github.activeRepos.map((repo) => (
                <motion.a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 4 }}
                  className="p-4 rounded-2xl border border-gray-900 bg-gray-950/45 hover:border-emerald-500/10 hover:bg-gray-950 transition-all duration-200 flex items-start justify-between cursor-pointer group"
                >
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-gray-200 group-hover:text-emerald-400 transition-colors flex items-center gap-1.5 leading-normal">
                      PM-711/{repo.name}
                      <ArrowUpRight className="w-3 h-3 text-gray-600 group-hover:text-emerald-400 group-hover:translate-x-[1px] group-hover:translate-y-[-1px] transition-transform" />
                    </h4>
                    <p className="text-[11px] text-gray-500 leading-normal mt-1 line-clamp-2 pr-4">
                      {repo.description}
                    </p>

                    <div className="flex items-center gap-3.5 mt-3 text-[10px] font-mono text-gray-500">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#f1e05a]" />
                        {repo.language}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <Star className="w-3 h-3 text-yellow-600" />
                        {repo.stars}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <GitFork className="w-3 h-3 text-purple-600" />
                        {repo.forks}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
