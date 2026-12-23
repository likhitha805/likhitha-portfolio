import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  ExternalLink,
  Cpu,
  X,
  Maximize2,
} from 'lucide-react';
import NeuralBackground from '../three/NeuralBackground';
import { resolveMediaUrl } from '../../utils/media';
import {
  PUBLIC_PROFILE_IMAGE_URL,
  PUBLIC_RESUME_FILENAME,
  PUBLIC_RESUME_URL,
  portfolioService,
} from '../../services/portfolioService';

const DEFAULT_TYPING_PHRASES = [
  'Artificial Intelligence',
  'Machine Learning',
  'Full-Stack Development',
];

const HeroSection = ({ profile, resume }) => {
  const phrases =
    profile?.typingPhrases?.length > 0
      ? profile.typingPhrases
      : DEFAULT_TYPING_PHRASES;

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const currentPhrase = phrases[phraseIdx % phrases.length] || DEFAULT_TYPING_PHRASES[0];

  useEffect(() => {
    const phraseComplete = !deleting && text.length === currentPhrase.length;
    const speed = phraseComplete ? 1300 : deleting ? 36 : 70;
    const timer = setTimeout(() => {
      if (phraseComplete) {
        setDeleting(true);
      } else if (!deleting && text.length < currentPhrase.length) {
        setText(currentPhrase.slice(0, text.length + 1));
      } else if (deleting && text.length > 0) {
        setText(currentPhrase.slice(0, text.length - 1));
      } else {
        setDeleting(false);
        setPhraseIdx((idx) => (idx + 1) % phrases.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, deleting, currentPhrase, phrases.length]);

  const resolvedPortraitUrl = resolveMediaUrl(profile?.profileImage);
  const [portraitSrc, setPortraitSrc] = useState(
    resolvedPortraitUrl || PUBLIC_PROFILE_IMAGE_URL
  );
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setPortraitSrc(resolvedPortraitUrl || PUBLIC_PROFILE_IMAGE_URL);
  }, [resolvedPortraitUrl]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  const handlePortraitError = () => {
    if (portraitSrc !== PUBLIC_PROFILE_IMAGE_URL) {
      setPortraitSrc(PUBLIC_PROFILE_IMAGE_URL);
    } else {
      setPortraitSrc('');
    }
  };

  const socials = profile?.socials || {};
  const displayName = profile?.fullName || 'Likhitha Allu';
  const [firstName, ...lastNameParts] = displayName.split(' ');
  const lastName = lastNameParts.join(' ');
  const professionalTitle =
    profile?.headline || 'Aspiring AI & Machine Learning Engineer | Full-Stack Developer';

  return (
    <section
      id="home"
      className="relative flex min-h-[75vh] items-center overflow-hidden pt-20 pb-8 lg:pt-24 lg:pb-10"
    >
      <div className="aurora-bg absolute inset-0" />
      <div className="grid-overlay absolute inset-0 opacity-75" />
      <NeuralBackground />

      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-electric-purple/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-96 w-96 rounded-full bg-electric-cyan/15 blur-[130px]" />

      <div className="section-container relative z-10 grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {profile?.isAvailable === true && profile?.availability && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs text-emerald-300">
                {profile.availability}
              </span>
            </motion.div>
          )}

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-mono text-xs uppercase tracking-[0.26em] text-electric-cyan sm:text-sm"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="mt-1.5 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[5rem]"
          >
            {firstName}{' '}
            <span className="gradient-text">{lastName || 'Allu'}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-2 max-w-2xl text-lg font-medium leading-snug text-slate-200 sm:text-xl"
          >
            {professionalTitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-2 flex h-7 items-center gap-2 font-mono text-sm text-slate-400 sm:text-base"
          >
            <Sparkles className="h-4 w-4 text-electric-purple" />
            <span>{text}</span>
            <span className="inline-block h-5 w-[2px] animate-pulse bg-electric-cyan" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base sm:leading-6"
          >
            {profile?.tagline ||
              'I’m Likhitha Allu, a B.Tech CSE student specializing in Artificial Intelligence and Machine Learning at Lakireddy Balireddy College of Engineering.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="btn-primary px-7 py-3.5">
              Explore Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={
                resume?._id
                  ? portfolioService.getResumeDownloadUrl(resume._id)
                  : PUBLIC_RESUME_URL
              }
              download={PUBLIC_RESUME_FILENAME}
              className="btn-secondary px-7 py-3.5"
            >
              <Download className="h-4 w-4 text-electric-cyan" />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            {socials.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-navy-900/70 text-slate-300 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-electric-cyan/50 hover:text-electric-cyan"
                aria-label="GitHub profile"
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {socials.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-navy-900/70 text-slate-300 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-electric-blue/50 hover:text-electric-blue"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            )}
            {(socials.email || profile?.email) && (
              <a
                href={`mailto:${socials.email || profile?.email}`}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-navy-900/70 text-slate-300 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-electric-purple/50 hover:text-electric-purple"
                aria-label="Send email"
              >
                <Mail className="h-5 w-5" />
              </a>
            )}
            {socials.kaggle && (
              <a
                href={socials.kaggle}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-slate-800 bg-navy-900/70 px-3.5 font-mono text-xs text-slate-300 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-electric-cyan/50 hover:text-white"
              >
                Kaggle <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </motion.div>
        </div>

        {/* Portrait Showcase Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:col-span-5"
        >
          <div className="relative h-[320px] w-[320px] sm:h-[390px] sm:w-[390px]">
            {/* Rotating holographic ring */}
            <div className="absolute -inset-4 animate-[spin_22s_linear_infinite] rounded-full border border-dashed border-electric-cyan/30" />
            <div className="absolute -inset-8 animate-[spin_32s_linear_infinite_reverse] rounded-full border border-electric-purple/20" />

            {/* Soft neon aura */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-electric-purple/35 via-electric-blue/25 to-electric-cyan/35 blur-2xl" />

            {/* Framed Portrait */}
            <div className="gradient-border relative h-full w-full overflow-hidden rounded-[2rem] p-2 shadow-glow">
              <div className="group relative h-full w-full overflow-hidden rounded-[1.55rem] bg-navy-900">
                {portraitSrc ? (
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    aria-label={`View full-size portrait of ${displayName}`}
                    className="block h-full w-full cursor-zoom-in text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
                  >
                    <img
                      src={portraitSrc}
                      alt={`${displayName} portrait`}
                      onError={handlePortraitError}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-obsidian/65 text-slate-200 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950 font-display text-7xl font-bold gradient-text">
                    L
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent" />
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/10 bg-obsidian/65 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {displayName}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-electric-cyan">
                      B.Tech CSE · AI &amp; ML
                    </p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric-cyan/15 text-electric-cyan">
                    <Cpu className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating mini glass stat */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="glass-panel absolute -left-6 top-10 hidden rounded-xl px-3.5 py-2.5 sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Focus
              </p>
              <p className="mt-0.5 text-xs font-semibold text-electric-cyan">AI &amp; Machine Learning</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5.8, ease: 'easeInOut' }}
              className="glass-panel absolute -right-5 bottom-20 hidden rounded-xl px-3.5 py-2.5 sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Craft
              </p>
              <p className="mt-0.5 text-xs font-semibold text-electric-purple">Full-Stack Development</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Full-Size Profile Image Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && portraitSrc && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${displayName} full-size profile photo`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-navy-950/95 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3 sm:px-5">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-white">
                    {displayName}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-electric-cyan">
                    Profile Photograph
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close image preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-navy-900/80 text-slate-200 transition hover:border-electric-cyan/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex max-h-[calc(90vh-4rem)] items-center justify-center bg-obsidian/70 p-3 sm:p-5">
                <img
                  src={portraitSrc}
                  alt={`${displayName} full-size portrait`}
                  onError={handlePortraitError}
                  className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HeroSection;
