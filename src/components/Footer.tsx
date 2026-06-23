import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data';

export default function Footer() {
  const { name, email, linkedin, github } = portfolioData.personalInfo;

  const handleReturnToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative py-12 border-t border-gray-900 bg-gray-950/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo/Name brand summary */}
          <div className="text-center md:text-left space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-6.5 h-6.5 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center">
                <span className="font-extrabold text-white text-[10px]">PM</span>
              </div>
              <span className="font-bold text-gray-200 text-sm tracking-tight">{name}</span>
            </div>
            <p className="text-[11px] font-mono text-gray-500 italic">
              "Building the future, one project at a time."
            </p>
          </div>

          {/* Social connections links */}
          <div className="flex gap-4">
            <a
              href={`mailto:${email}`}
              className="text-gray-500 hover:text-white transition-colors"
              title="Email Contact Link"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
              title="GitHub Profile Link"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
              title="LinkedIn Profile Link"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
          </div>

          {/* Back top control & Copyright stamp */}
          <div className="flex flex-col items-center md:items-end gap-2 text-center md:text-right">
            <button
              onClick={handleReturnToTop}
              className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 transition-all cursor-pointer flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider"
            >
              Back To Top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <div className="text-[10px] font-mono text-gray-600">
              © 2026 {name}. All Rights Reserv.ed.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
