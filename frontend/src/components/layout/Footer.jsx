import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUp, Sparkles } from 'lucide-react';

const Footer = ({ profile }) => {
  const socials = profile?.socials || {};
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-800/70 bg-navy-950/80 py-8">
      <div className="section-container">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold text-white">
                {profile?.displayName || 'Likhitha'}
                <span className="text-electric-cyan">.</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-electric-cyan/25 bg-electric-cyan/10 px-2.5 py-0.5 font-mono text-[10px] text-electric-cyan">
                <Sparkles className="h-2.5 w-2.5" />
                AI &amp; ML
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
              {profile?.headline || 'Building Intelligent Digital Experiences.'} Powered by React,
              Three.js, Node.js, Express, and MongoDB.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socials.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-navy-900/70 text-slate-300 transition hover:border-electric-cyan/50 hover:text-electric-cyan"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {socials.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-navy-900/70 text-slate-300 transition hover:border-electric-blue/50 hover:text-electric-blue"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {(socials.email || profile?.email) && (
              <a
                href={`mailto:${socials.email || profile?.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-navy-900/70 text-slate-300 transition hover:border-electric-purple/50 hover:text-electric-purple"
              >
                <Mail className="h-4 w-4" />
              </a>
            )}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-10 items-center gap-1.5 rounded-xl border border-slate-800 bg-navy-900/70 px-3.5 text-xs font-medium text-slate-300 transition hover:border-electric-cyan/50 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {year} {profile?.fullName || 'Likhitha'}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#projects" className="transition hover:text-slate-300">
              Projects
            </a>
            <a href="#resume" className="transition hover:text-slate-300">
              Resume
            </a>
            <Link to="/admin/login" className="transition hover:text-electric-cyan">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
