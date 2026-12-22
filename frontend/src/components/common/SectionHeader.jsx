import { motion } from 'framer-motion';

const SectionHeader = ({ eyebrow, title, highlight, subtitle, align = 'center' }) => {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-5 flex max-w-3xl flex-col ${alignment}`}
    >
      {eyebrow && (
        <span className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-electric-cyan/25 bg-electric-cyan/10 px-3 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-electric-cyan">
          <span className="h-1.5 w-1.5 rounded-full bg-electric-cyan shadow-[0_0_8px_#22d3ee]" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
