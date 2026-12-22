import { motion } from 'framer-motion';

const LoadingState = ({ label = 'Initializing Portfolio...', fullScreen = false }) => (
  <div
    className={`flex flex-col items-center justify-center gap-4 ${
      fullScreen ? 'min-h-screen bg-obsidian' : 'py-20'
    }`}
  >
    <div className="relative flex h-14 w-14 items-center justify-center">
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
        className="absolute inset-0 rounded-full border-2 border-transparent border-t-electric-cyan border-r-electric-purple"
      />
      <motion.span
        animate={{ scale: [0.8, 1.15, 0.8] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        className="h-3 w-3 rounded-full bg-electric-cyan shadow-[0_0_16px_rgba(34,211,238,0.85)]"
      />
    </div>
    <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
  </div>
);

export default LoadingState;
