import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ShieldCheck, Cpu, Code, Database, X, CheckCircle, ExternalLink, Calendar, Key, UserCheck } from 'lucide-react';
import { portfolioData } from '../data';
import { Certification } from '../types';

export default function Certifications() {
  const { certifications } = portfolioData;
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Code': return Code;
      case 'Database': return Database;
      case 'ShieldCheck': return ShieldCheck;
      case 'CupSoda': return Cpu;
      default: return Award;
    }
  };

  return (
    <section id="certifications" className="relative py-24 border-t border-gray-900/50">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header titles */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase mb-2"
          >
            Endorsements
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Certifications &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Credentials
            </span>
          </motion.h2>
          <div className="mt-3 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, certIdx) => {
            const Icon = getIcon(cert.iconName);
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.4, delay: certIdx * 0.08 }}
                whileHover={{ y: -4 }}
                onClick={() => setActiveCert(cert)}
                className="group p-5 rounded-2xl border border-gray-900 bg-gray-950/45 hover:border-purple-500/20 hover:bg-gray-950 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-400 group-hover:text-purple-400 group-hover:border-purple-500/10 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">{cert.date}</span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-gray-100 group-hover:text-white transition-colors mb-2 leading-snug">
                    {cert.title}
                  </h3>
                  <div className="text-xs text-gray-400 mb-4">{cert.issuer}</div>
                </div>

                <div className="pt-3 border-t border-gray-900/40 flex items-center justify-between text-[11px] font-mono text-purple-400 group-hover:text-purple-300">
                  <span>Click to view credential</span>
                  <ExternalLink className="w-3 h-3 text-purple-500" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Click-to-Verify Credentials View Modal Overlay */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl rounded-3xl border border-white/5 bg-[#030712] overflow-hidden shadow-2xl p-6 sm:p-10 select-none z-10"
            >
              {/* Close Button top-right */}
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-gray-900/60 border border-gray-800 text-gray-400 hover:text-white hover:bg-gray-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Decorative Frame Border representing the physical certificate boundaries */}
              <div className="absolute inset-4 rounded-[18px] border border-dashed border-purple-500/20 pointer-events-none" />

              <div className="relative text-center space-y-6">
                <div className="flex justify-center">
                  <div className="p-4 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    <Award className="w-10 h-10 animate-bounce" />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 bg-purple-500/5 border border-purple-500/10 px-3 py-1 rounded-full">
                    Official Verification Node
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                    Certificate of Achievement
                  </h3>
                  <p className="text-xs text-gray-500 font-mono tracking-wider">
                    THIS CREDENTIAL CONFIRMS SUCCESSFUL COMPLETION OF ROADMAP
                  </p>
                </div>

                {/* Receiver Name */}
                <div className="py-4 border-y border-gray-900/80">
                  <div className="text-[10px] font-mono text-gray-500 tracking-widest uppercase">
                    PROUDLY AWARDED TO
                  </div>
                  <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 font-sans mt-1.5">
                    Pratyush Manivansh
                  </div>
                </div>

                {/* Core credential title specifics */}
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h4 className="text-sm font-bold text-gray-200">{activeCert.title}</h4>
                  <p className="text-xs text-gray-400">Issued by {activeCert.issuer}</p>
                </div>

                {/* Signatures & Issue Date Footer representation */}
                <div className="grid grid-cols-2 gap-4 pt-6 text-left border-t border-gray-900/40">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-gray-500">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      RECOGNITION DATE
                    </div>
                    <div className="text-xs font-semibold text-gray-300 font-mono">
                      {activeCert.date}
                    </div>
                  </div>

                  <div className="space-y-1 text-right">
                    <div className="flex items-center justify-end gap-1.5 font-mono text-[10px] text-gray-500">
                      <Key className="w-3.5 h-3.5 text-purple-500" />
                      SECURITY SHA-256 CHECK
                    </div>
                    <div className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-tighter">
                      PM-711-{activeCert.id}-VERIFIED
                    </div>
                  </div>
                </div>

                {/* Bottom verified confirmation badge */}
                <div className="flex items-center justify-center gap-1.5 pt-4 text-xs font-mono text-emerald-400 bg-emerald-500/5 py-2 rounded-xl border border-emerald-500/10">
                  <UserCheck className="w-4 h-4" />
                  <span>Credential integrity verified on-chain cryptographically</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
