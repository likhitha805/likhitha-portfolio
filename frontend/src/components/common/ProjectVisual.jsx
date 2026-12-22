import { motion } from 'framer-motion';
import { BrainCircuit, Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react';

const concepts = [
  { icon: BrainCircuit, label: 'VISION / XAI', accent: 'violet' },
  { icon: ShieldCheck, label: 'LANGUAGE / SAFETY', accent: 'cyan' },
  { icon: Layers, label: 'PREDICTIVE / DATA', accent: 'blue' },
  { icon: Sparkles, label: 'AFFECTIVE / REC', accent: 'purple' },
  { icon: Cpu, label: 'RISK / INTELLIGENCE', accent: 'teal' },
];

const accents = {
  violet: 'from-violet-500/20 via-blue-500/10 to-transparent text-violet-200',
  cyan: 'from-cyan-400/20 via-blue-500/10 to-transparent text-cyan-200',
  blue: 'from-blue-500/20 via-indigo-500/10 to-transparent text-blue-200',
  purple: 'from-fuchsia-500/20 via-violet-500/10 to-transparent text-fuchsia-200',
  teal: 'from-teal-400/20 via-cyan-500/10 to-transparent text-teal-200',
};

const ProjectVisual = ({ project, index = 0 }) => {
  const category = (project.category || '').toLowerCase();
  const categoryIndex = category.includes('medical')
    ? 0
    : category.includes('nlp')
      ? 1
      : category.includes('predictive')
        ? 2
        : category.includes('vision')
          ? 3
          : category.includes('fintech') || category.includes('fraud')
            ? 4
            : index % concepts.length;
  const concept = concepts[categoryIndex];
  const Icon = concept.icon;

  return (
    <div className="project-visual relative flex h-full min-h-[240px] w-full items-center justify-center overflow-hidden bg-[#060a15] sm:min-h-[280px]">
      <div className={`absolute inset-0 bg-gradient-to-br ${accents[concept.accent]}`} />
      <div className="project-visual-grid absolute inset-0 opacity-60" />
      <div className="absolute -left-16 top-1/4 h-48 w-48 rounded-full bg-electric-cyan/10 blur-[80px]" />
      <div className="absolute -right-12 bottom-0 h-56 w-56 rounded-full bg-electric-purple/15 blur-[90px]" />

      <div className="absolute inset-x-5 top-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400 sm:inset-x-7 sm:top-7">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          {concept.label}
        </span>
        <span>LL / 0{index + 1}</span>
      </div>

      <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
        <motion.div
          className="absolute inset-0 rounded-full border border-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute inset-3 rounded-full border border-dashed border-electric-cyan/25" />
        <div className="absolute inset-7 rounded-full bg-gradient-to-br from-white/[0.08] to-white/[0.01] shadow-[0_0_65px_rgba(34,211,238,0.12)] backdrop-blur-md" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-navy-950/75 shadow-glow sm:h-[4.5rem] sm:w-[4.5rem]">
          <Icon
            className={`h-8 w-8 ${concept.accent === 'violet' ? 'text-violet-200' : 'text-electric-cyan'}`}
          />
        </div>
        <span className="absolute -right-1 top-7 h-2 w-2 rounded-full bg-electric-cyan shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
        <span className="absolute -bottom-1 left-8 h-1.5 w-1.5 rounded-full bg-electric-purple shadow-[0_0_12px_rgba(168,85,247,0.9)]" />
      </div>

      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
        <div className="max-w-[72%]">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
            Featured system
          </p>
          <p className="mt-1 line-clamp-2 font-display text-sm font-semibold leading-snug text-white sm:text-base">
            {project.title}
          </p>
        </div>
        <div className="flex h-8 items-end gap-1" aria-hidden="true">
          {[30, 55, 38, 78, 48, 66, 42].map((height, bar) => (
            <motion.span
              key={bar}
              className="w-1 rounded-full bg-gradient-to-t from-electric-purple to-electric-cyan"
              animate={{ height: [`${height}%`, `${Math.max(20, height - 20)}%`, `${height}%`] }}
              transition={{ duration: 1.8 + bar * 0.12, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectVisual;
