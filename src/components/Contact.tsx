import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle2, AlertCircle } from 'lucide-react';
import { portfolioData } from '../data';

export default function Contact() {
  const { phone, email, linkedin, github } = portfolioData.personalInfo;

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate reliable microservice submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1800);
  };

  return (
    <section id="contact" className="relative py-24 border-t border-gray-900/50">
      {/* Aurora visual accent blurs */}
      <div className="absolute left-1/3 bottom-10 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none -z-10 animate-pulse" />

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
            Connection Hub
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Inquire &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Collab
            </span>
          </motion.h2>
          <div className="mt-3 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: Structural contact coordinates */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-3xl border border-white/5 bg-gray-950/45 backdrop-blur-xl space-y-8"
            >
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Let's create something great</h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                  Available for full-time employment, developer internships, and freelance microservice integrations. Feel free to reach out via coordinates.
                </p>
              </div>

              {/* Coordinates List */}
              <div className="space-y-4">
                <div className="flex items-center gap-4.5 group">
                  <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 text-gray-400 flex items-center justify-center group-hover:border-blue-500/10 group-hover:text-blue-400 transition-colors">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${email}`}
                      className="text-xs sm:text-sm font-bold text-gray-300 hover:text-white transition-colors"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4.5 group">
                  <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 text-gray-400 flex items-center justify-center group-hover:border-purple-500/10 group-hover:text-purple-400 transition-colors">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      Call / WhatsApp
                    </div>
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-xs sm:text-sm font-bold text-gray-300 hover:text-white transition-colors animate-pulse"
                    >
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4.5 group">
                  <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 text-gray-400 flex items-center justify-center group-hover:border-emerald-500/10 group-hover:text-emerald-400 transition-colors">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      Mailing Base
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-gray-300">
                      Namakkal, Tamil Nadu, India
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels buttons layout */}
              <div className="pt-6 border-t border-gray-900 flex gap-3">
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-gray-900/60 border border-gray-800 text-gray-400 hover:text-white hover:bg-gray-900 cursor-pointer"
                >
                  <Github className="w-4.5 h-4.5" />
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-gray-900/60 border border-gray-800 text-gray-400 hover:text-white hover:bg-gray-900 cursor-pointer"
                >
                  <Linkedin className="w-4.5 h-4.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Modern contact form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-3xl border border-white/5 bg-gray-950/45 backdrop-blur-xl text-left relative"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-500">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-gray-950 border border-gray-900 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 focus:bg-gray-950/90 transition-all font-sans"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-500">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-gray-950 border border-gray-900 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 focus:bg-gray-950/90 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-500">
                    Your Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Tell me about your product specifications, timeline, or projects goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-gray-950 border border-gray-900 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 focus:bg-gray-950/90 transition-all font-sans resize-none"
                  />
                </div>

                {/* Response Feedback Channels */}
                <AnimatePresence mode="wait">
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex items-center gap-3 text-emerald-400 text-xs"
                    >
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <span>Message sent successfully! Pratyush will review your inquiry within 12 hours.</span>
                    </motion.div>
                  )}

                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 flex items-center gap-3 text-red-400 text-xs"
                    >
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <span>Please ensure all fields are filled before submitting.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <div className="flex justify-start">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group px-6 py-3 cursor-pointer overflow-hidden rounded-xl font-bold text-xs uppercase tracking-widest text-[#030712] bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-slate-900/40 border-t-slate-900 animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
