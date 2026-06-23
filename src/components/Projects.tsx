import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2, Github, ExternalLink, Sparkles, Code, Terminal, Layers, PlayCircle, ListFilter, CheckCircle, Info } from 'lucide-react';
import { portfolioData } from '../data';
import { Project } from '../types';

export default function Projects() {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // For interactive demo triggers
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string }>>([
    { sender: 'bot', text: '👋 Welcome back! Ask me any careers or technology alignment questions.' }
  ]);
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  // Resume Analyzer state bindings
  const [selectedResumeIdx, setSelectedResumeIdx] = useState<number>(0);
  const [resumeScanning, setResumeScanning] = useState<boolean>(false);
  const [resumeScanProgress, setResumeScanProgress] = useState<number>(0);
  const [resumeReportShown, setResumeReportShown] = useState<boolean>(false);

  const triggerResumeScan = () => {
    setResumeScanning(true);
    setResumeScanProgress(0);
    setResumeReportShown(false);
    
    const interval = setInterval(() => {
      setResumeScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setResumeScanning(false);
          setResumeReportShown(true);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  // Crowdsourced state manager links
  const [civicIssues, setCivicIssues] = useState([
    { id: '1', title: 'Road Potholes on GCT Junction', votes: 142, status: 'Active' },
    { id: '2', title: 'Flickering High-mast Light', votes: 89, status: 'Resolved' },
    { id: '3', title: 'Garbage Disposal Delay block 2', votes: 215, status: 'Reviewing' }
  ]);

  const handleUpvoteCivic = (id: string) => {
    setCivicIssues(prev => prev.map(issue => issue.id === id ? { ...issue, votes: issue.votes + 1 } : issue));
  };

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsgs = [...chatMessages, { sender: 'user', text: chatInput }];
    setChatMessages(newMsgs);
    setChatInput('');

    setTimeout(() => {
      let botResponse = "💡 CareerPilot AI recommends strengthening your DevOps foundation using Docker and Git configurations.";
      if (chatInput.toLowerCase().includes('java') || chatInput.toLowerCase().includes('spring')) {
        botResponse = "☕ Excellent. In Java, Spring Boot microservices combined with JWT authentication represents premium market value.";
      } else if (chatInput.toLowerCase().includes('react')) {
        botResponse = "⚡ For React, structure state using reusable hooks, and design fluid transitions using modern Framer Motion.";
      }
      setChatMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 1000);
  };

  const filterOptions = ['All', 'Full Stack', 'Java', 'Frontend'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 border-t border-gray-900/50 bg-[#030712]">
      {/* Absolute Glow backlighting */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/3 right-1/3 w-96 h-96 rounded-full bg-purple-600/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono font-bold tracking-widest text-blue-500 uppercase mb-2"
          >
            Digital Works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Interactive{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Project Sandbox
            </span>
          </motion.h2>
          <div className="mt-3 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto mt-4 font-sans leading-relaxed">
            Recruiters, play inside these dynamic project widgets! Test real interactive elements directly on this page.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                setActiveCategory(opt);
                setSelectedProject(null);
              }}
              className={`px-4.5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase border transition-all cursor-pointer ${
                activeCategory === opt
                  ? 'border-blue-500/30 bg-blue-500/5 text-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.15)]'
                  : 'border-gray-900 bg-gray-950/20 text-gray-400 hover:text-white hover:border-gray-800'
              }`}
            >
              <span className="flex items-center gap-2">
                <ListFilter className="w-3.5 h-3.5" />
                {opt}
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* LEFT: Project Cards selector */}
          <div className="grid grid-cols-3 sm:grid-cols-1 gap-4 max-h-[640px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredProjects.map((p, idx) => {
              const active = selectedProject?.id === p.id || (!selectedProject && idx === 0);
              if (!selectedProject && idx === 0) {
                // Set initial default selection safely
                setTimeout(() => setSelectedProject(p), 0);
              }

              return (
                <motion.div
                  key={p.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedProject(p)}
                  className={`col-span-1 sm:col-span-1 p-4.5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    active
                      ? 'border-blue-500/30 bg-gradient-to-tr from-blue-950/20 to-purple-950/20 text-white shadow-xl shadow-black/40'
                      : 'border-gray-900 bg-gray-950/30 text-gray-400 hover:border-gray-800 hover:bg-gray-950/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2.5 mb-2.5">
                      <div className="flex items-center gap-2">
                        <FolderGit2 className={`w-4 h-4 ${active ? 'text-blue-400 animate-pulse' : 'text-gray-500'}`} />
                        <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500">
                          {p.category}
                        </span>
                      </div>
                      {p.liveUrl && p.liveUrl !== '#' && (
                        <span className="text-[9px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded font-mono uppercase font-bold animate-pulse">
                          LIVE
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-gray-100 mb-1 leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-1 hidden sm:block leading-normal">
                      {p.subtitle}
                    </p>
                  </div>

                  {/* Tech stack row */}
                  <div className="flex flex-wrap gap-1 mt-3.5 pt-2 border-t border-gray-900/40 hidden sm:flex">
                    {p.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-mono text-gray-500 bg-gray-950 px-1.5 py-0.5 rounded border border-gray-900"
                      >
                        {tech}
                      </span>
                    ))}
                    {p.techStack.length > 3 && (
                      <span className="text-[9px] font-mono text-gray-500 bg-gray-950 px-1 py-0.5 rounded border border-gray-900 font-bold">
                        +{p.techStack.length - 3}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT: High-fidelity active Sandbox preview container */}
          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              {selectedProject && (
                <motion.div
                  key={selectedProject.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-3xl border border-white/5 bg-gray-950/65 backdrop-blur-2xl overflow-hidden shadow-2xl relative"
                >
                  {/* Decorative glowing gradient heading line */}
                  <div className="h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />

                  {/* Header/Control bar mimicking premium Mac OS windows */}
                  <div className="px-5 py-3 border-b border-gray-900/50 bg-gray-950 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      <span className="text-[10px] font-mono text-gray-500 ml-4">
                        sandbox://localhost/{selectedProject.id}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-900 border border-transparent hover:border-gray-800 transition-all"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {selectedProject.liveUrl && selectedProject.liveUrl !== '#' && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg text-blue-400 hover:text-blue-300 hover:bg-gray-900 border border-transparent hover:border-gray-800 transition-all flex items-center gap-1"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Dynamic interactive preview pane */}
                  <div className="p-6 border-b border-gray-900/50 bg-gray-900/20 min-h-[300px] flex flex-col justify-center relative">
                    <AnimatePresence mode="wait">
                      {/* CASE A: Terminal logs demo style */}
                      {selectedProject.demoMock?.type === 'terminal' && (
                        <motion.div
                          key="term"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="font-mono text-[11px] text-green-400/90 leading-relaxed bg-black/80 rounded-2xl p-4.5 border border-gray-800 shadow-inner h-60 overflow-y-auto text-left"
                        >
                          <div className="flex items-center justify-between text-gray-500 mb-3 border-b border-gray-900 pb-1.5">
                            <span className="flex items-center gap-1">
                              <Terminal className="w-3.5 h-3.5" /> stdout
                            </span>
                            <span>UTC 2026</span>
                          </div>
                          {selectedProject.demoMock.data.logs.map((log: string, logIdx: number) => (
                            <div key={logIdx} className="mb-2">
                              <span className="text-gray-500 select-none">$ </span>
                              {log}
                            </div>
                          ))}
                          <div className="animate-pulse inline-block w-2 h-4 bg-green-400 ml-1.5 relative top-0.5" />
                        </motion.div>
                      )}

                      {/* CASE B: Chat consultant style demo */}
                      {selectedProject.demoMock?.type === 'chat' && (
                        <motion.div
                          key="chat"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex flex-col h-60 rounded-2xl bg-black/60 border border-gray-900/60 shadow-inner overflow-hidden text-left"
                        >
                          {/* Chat body */}
                          <div className="flex-1 p-4 overflow-y-auto space-y-2.5 text-xs">
                            {chatMessages.map((msg, msgIdx) => (
                              <div
                                key={msgIdx}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                              >
                                <span
                                  className={`px-3.5 py-2 rounded-2xl max-w-[80%] leading-relaxed ${
                                    msg.sender === 'user'
                                      ? 'bg-blue-600 text-white rounded-br-none'
                                      : 'bg-gray-900 text-gray-300 rounded-bl-none border border-gray-800'
                                  }`}
                                >
                                  {msg.text}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Chat bottom prompt input */}
                          <form
                            onSubmit={handleChatSend}
                            className="p-2 border-t border-gray-900/80 bg-gray-950 flex gap-2"
                          >
                            <input
                              type="text"
                              value={chatInput}
                              onChange={(e) => setChatInput(e.target.value)}
                              placeholder="Try testing: 'Java Roadmap' or 'React tips'..."
                              className="flex-1 bg-gray-900/60 border border-gray-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500/50"
                            />
                            <button
                              type="submit"
                              className="px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-500 transition-colors cursor-pointer"
                            >
                              Send
                            </button>
                          </form>
                        </motion.div>
                      )}

                      {/* CASE C: Civic tracking app dashboard demo */}
                      {selectedProject.demoMock?.type === 'dashboard' && (
                        <motion.div
                          key="dash"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="space-y-3.5 text-left"
                        >
                          <div className="text-xs font-bold text-gray-300 flex items-center justify-between mb-1.5">
                            <span>Civic Report Monitoring Feed</span>
                            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded-full">
                              ● Simulated Active Node
                            </span>
                          </div>

                          <div className="space-y-2">
                            {civicIssues.map((issue) => (
                              <div
                                key={issue.id}
                                className="p-3 rounded-xl bg-gray-950/80 border border-gray-900/80 flex items-center justify-between hover:bg-gray-950 transition-colors"
                              >
                                <div>
                                  <div className="text-xs font-bold text-white leading-snug">
                                    {issue.title}
                                  </div>
                                  <div className="text-[10px] text-gray-500 mt-1 flex items-center gap-2">
                                    <span>Status: {issue.status}</span>
                                    <span>•</span>
                                    <span>{issue.votes} Votes</span>
                                  </div>
                                </div>

                                <button
                                  onClick={() => handleUpvoteCivic(issue.id)}
                                  className="px-3 py-1.5 rounded-lg border border-blue-500/20 bg-blue-500/5 text-blue-400 hover:bg-blue-500 hover:text-white transition-all text-xs font-mono font-bold cursor-pointer"
                                >
                                  ▲ Upvote
                                </button>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {/* CASE D: Interactive quiz/widget module */}
                      {selectedProject.demoMock?.type === 'widget' && (
                        <motion.div
                          key="quiz"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="p-5.5 rounded-2xl bg-black/60 border border-gray-900/80 text-left"
                        >
                          {/* Inside full mini quiz app */}
                          {selectedProject.id === 'proj5' ? (
                            <div>
                              <div className="text-xs font-mono text-[#8b5cf6] font-bold uppercase mb-2">
                                Quiz Sandbox Module
                              </div>
                              <h4 className="text-sm font-bold text-gray-200 leading-snug mb-4">
                                {selectedProject.demoMock.data.question}
                              </h4>

                              <div className="space-y-2">
                                {selectedProject.demoMock.data.options.map((option: string, optIdx: number) => {
                                  const isCorrect = optIdx === selectedProject.demoMock?.data.correctIdx;
                                  const isSelected = quizAnswered === optIdx;

                                  let buttonStyles = 'border-gray-900 hover:border-gray-800';
                                  if (quizAnswered !== null) {
                                    if (isCorrect) buttonStyles = 'border-green-500/40 bg-green-500/5 text-green-400';
                                    else if (isSelected) buttonStyles = 'border-red-500/40 bg-red-500/5 text-red-400';
                                  }

                                  return (
                                    <button
                                      key={option}
                                      disabled={quizAnswered !== null}
                                      onClick={() => {
                                        setQuizAnswered(optIdx);
                                        setQuizScore(isCorrect ? 10 : 0);
                                      }}
                                      className={`w-full p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${buttonStyles} cursor-pointer`}
                                    >
                                      <span>{option}</span>
                                      {quizAnswered !== null && isCorrect && <span className="text-green-500">✓</span>}
                                    </button>
                                  );
                                })}
                              </div>

                              {quizAnswered !== null && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="mt-4 p-3 rounded-xl bg-gray-950/80 border border-gray-900 text-[11px] text-gray-400 font-sans leading-relaxed flex gap-2"
                                >
                                  <Info className="w-4 h-4 text-purple-400 flex-shrink-0" />
                                  <span>{selectedProject.demoMock.data.explanation}</span>
                                </motion.div>
                              )}
                            </div>
                          ) : (
                            // General Widget (File size upload or weather static representation)
                            <div className="space-y-4">
                              <div className="text-xs font-mono text-blue-400 mb-2">
                                Output preview
                              </div>

                              {/* Static render values depending on project layout */}
                              {selectedProject.id === 'proj_resume_analyzer' ? (
                                <div className="space-y-3.5">
                                  <div className="text-xs font-bold text-gray-300 flex items-center justify-between mb-1">
                                    <span>AI Parsing Sandbox Console</span>
                                    <span className="text-[10px] font-mono text-blue-400 bg-blue-500/5 border border-blue-500/10 px-2 py-0.5 rounded">
                                      v1.2.0-beta
                                    </span>
                                  </div>

                                  {/* Step 1: Select Resume */}
                                  <div className="space-y-2">
                                    <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                                      Choose Candidate Asset
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                      {selectedProject.demoMock.data.resumes.map((res: any, idx: number) => (
                                        <button
                                          key={res.name}
                                          type="button"
                                          disabled={resumeScanning}
                                          onClick={() => {
                                            setSelectedResumeIdx(idx);
                                            setResumeReportShown(false);
                                          }}
                                          className={`truncate p-2 rounded-xl text-[11px] border text-left cursor-pointer transition-all ${
                                            selectedResumeIdx === idx
                                              ? 'border-blue-500 bg-blue-500/10 text-blue-300 font-bold'
                                              : 'border-gray-900 bg-gray-950/60 text-gray-400 hover:border-gray-800'
                                          }`}
                                        >
                                          📄 {res.name.split('_')[0]} ({res.role})
                                        </button>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Scanning progress overlay / button */}
                                  {resumeScanning ? (
                                    <div className="space-y-1.5 p-3.5 rounded-xl bg-gray-950/60 border border-gray-900">
                                      <div className="flex justify-between text-[10px] font-mono text-blue-400">
                                        <span className="animate-pulse">Scanning semantic chunks...</span>
                                        <span>{resumeScanProgress}%</span>
                                      </div>
                                      <div className="h-1.5 bg-gray-900 rounded-full overflow-hidden">
                                        <div 
                                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-150"
                                          style={{ width: `${resumeScanProgress}%` }}
                                        />
                                      </div>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={triggerResumeScan}
                                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-widest cursor-pointer shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2"
                                    >
                                      <Sparkles className="w-3.5 h-3.5" />
                                      Parse & Match Resume
                                    </button>
                                  )}

                                  {/* Step 3: Analysis Results Report with animations */}
                                  {resumeReportShown && (
                                    <motion.div
                                      initial={{ opacity: 0, y: 10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="p-3.5 rounded-xl bg-gray-950/90 border border-gray-900 text-xs space-y-2.5 max-h-52 overflow-y-auto custom-scrollbar"
                                    >
                                      <div className="flex justify-between items-center pb-2 border-b border-gray-900">
                                        <span className="font-bold text-white flex items-center gap-1.5">
                                          <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                                          Analysis Results
                                        </span>
                                        <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                                          selectedProject.demoMock.data.resumes[selectedResumeIdx].score > 85
                                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                            : 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                                        }`}>
                                          Match Rate: {selectedProject.demoMock.data.resumes[selectedResumeIdx].score}%
                                        </span>
                                      </div>

                                      <div className="space-y-1">
                                        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                                          Detected Core Entities
                                        </span>
                                        <div className="flex flex-wrap gap-1">
                                          {selectedProject.demoMock.data.resumes[selectedResumeIdx].skills.map((s: string) => (
                                            <span key={s} className="text-[10px] bg-blue-950/50 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded">
                                              {s}
                                            </span>
                                          ))}
                                        </div>
                                      </div>

                                      <div className="space-y-1">
                                        <span className="text-[10px] font-mono text-red-400 uppercase tracking-wider block font-bold">
                                          ⚠️ Identified Stack Gaps
                                        </span>
                                        <div className="space-y-1">
                                          {selectedProject.demoMock.data.resumes[selectedResumeIdx].missing.map((m: string) => (
                                            <div key={m} className="text-[10px] text-gray-400 flex items-center gap-1">
                                              <span className="w-1.5 h-1.5 rounded-full bg-red-400 block" />
                                              <span>{m} (Highly Recommended)</span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}
                                </div>
                              ) : selectedProject.id === 'proj6' ? (
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between bg-gray-950 p-3 rounded-xl border border-gray-900">
                                    <div>
                                      <div className="text-xs font-bold text-white truncate max-w-[200px]">
                                        {selectedProject.demoMock.data.fileName}
                                      </div>
                                      <span className="text-[10px] text-gray-500 font-mono">
                                        {selectedProject.demoMock.data.fileSize}
                                      </span>
                                    </div>
                                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded">
                                      {selectedProject.demoMock.data.uploaded}
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                // Weather Widget
                                <div className="flex items-center justify-between bg-gradient-to-tr from-blue-950/20 to-purple-950/20 p-4 rounded-xl border border-blue-500/10 font-sans">
                                  <div>
                                    <div className="text-[25px] font-extrabold text-white">
                                      {selectedProject.demoMock.data.temp}
                                    </div>
                                    <div className="text-xs text-gray-400">{selectedProject.demoMock.data.condition}</div>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-xs font-bold text-gray-300">{selectedProject.demoMock.data.location}</div>
                                    <div className="text-[10px] font-mono text-gray-500 mt-1">
                                      Humidity {selectedProject.demoMock.data.humidity} • Wind {selectedProject.demoMock.data.wind}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Comprehensive Tech summary body copy */}
                  <div className="p-6 text-left">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-400">
                      Technical Deep Dive
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1 mb-2">
                      {selectedProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-400 leading-normal mb-5">
                      {selectedProject.longDescription}
                    </p>

                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-500 mb-2">
                      Core Features
                    </h4>
                    <ul className="space-y-1.5 mb-6">
                      {selectedProject.features.map((feat, ftIdx) => (
                        <li key={ftIdx} className="text-xs text-gray-500 flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 relative top-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Integrated Tech stack badges */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-900">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono text-gray-300 bg-gray-900 border border-gray-800 px-2.5 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
