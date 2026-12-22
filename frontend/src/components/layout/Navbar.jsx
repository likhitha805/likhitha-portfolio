import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShieldCheck, Download } from 'lucide-react';
import { portfolioService } from '../../services/portfolioService';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#internships' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = ({ profile, resume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const brandName = profile?.displayName || 'Likhitha';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-obsidian/80 py-3 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.85)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="section-container flex items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric-cyan via-electric-blue to-electric-purple p-[1.5px] shadow-glow">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-obsidian font-display text-sm font-bold text-white">
              {brandName.charAt(0).toUpperCase()}
            </div>
          </div>
          <div className="leading-tight">
            <span className="font-display text-base font-bold tracking-tight text-white">
              {brandName}
              <span className="text-electric-cyan">.</span>
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              AI &amp; ML
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 rounded-full border border-slate-800/70 bg-navy-950/65 px-2 py-1.5 backdrop-blur-xl lg:flex">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-electric-cyan"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {resume && (
            <a
              href={portfolioService.getResumeDownloadUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-navy-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-electric-cyan/50 hover:text-electric-cyan"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          )}
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-xl border border-electric-purple/35 bg-electric-purple/10 px-3.5 py-2 text-xs font-medium text-purple-200 transition hover:border-electric-purple/70 hover:bg-electric-purple/20"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-navy-900/80 text-slate-200 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-slate-800/80 bg-obsidian/95 backdrop-blur-xl lg:hidden"
          >
            <div className="section-container flex flex-col gap-1 py-4">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="rounded-xl px-4 py-2.5 text-left text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-electric-cyan"
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-800 pt-3">
                {resume && (
                  <a
                    href={portfolioService.getResumeDownloadUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary flex-1 py-2.5 text-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Resume
                  </a>
                )}
                <Link
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className="btn-primary flex-1 py-2.5 text-xs"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin Portal
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
