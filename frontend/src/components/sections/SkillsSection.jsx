import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  BrainCircuit,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  GitBranch,
  Github,
  PanelsTopLeft,
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import EmptyState from '../common/EmptyState';

const CATEGORY_ORDER = ['Programming', 'Frontend', 'AI/ML', 'Other'];

const CATEGORY_ICONS = {
  Programming: Code2,
  Frontend: PanelsTopLeft,
  'AI/ML': BrainCircuit,
  Other: Database,
};

const SKILL_ICONS = {
  python: Code2,
  c: Code2,
  java: Coffee,
  javascript: Braces,
  html: Code2,
  css: PanelsTopLeft,
  react: Atom,
  'artificial intelligence': BrainCircuit,
  'machine learning': BrainCircuit,
  'deep learning': Cpu,
  sql: Database,
  git: GitBranch,
  github: Github,
};

const getProficiency = (value) => {
  if (value === null || value === undefined || (typeof value === 'string' && !value.trim())) {
    return null;
  }

  const proficiency = Number(value);
  return Number.isFinite(proficiency) && proficiency >= 0 && proficiency <= 100
    ? proficiency
    : null;
};

const SkillsSection = ({ skills = [] }) => {
  const categories = useMemo(() => {
    const available = new Set(skills.map((skill) => skill.category));
    const ordered = CATEGORY_ORDER.filter((category) => available.has(category));
    const additional = Array.from(available).filter((category) => !CATEGORY_ORDER.includes(category));
    return ['All', ...ordered, ...additional];
  }, [skills]);

  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(
    () =>
      activeCategory === 'All' ? skills : skills.filter((skill) => skill.category === activeCategory),
    [skills, activeCategory]
  );

  const grouped = useMemo(() => {
    const groups = new Map();
    for (const skill of filtered) {
      if (!groups.has(skill.category)) groups.set(skill.category, []);
      groups.get(skill.category).push(skill);
    }

    return Array.from(groups.entries()).sort(([categoryA], [categoryB]) => {
      const indexA = CATEGORY_ORDER.indexOf(categoryA);
      const indexB = CATEGORY_ORDER.indexOf(categoryB);
      return (indexA === -1 ? CATEGORY_ORDER.length : indexA) -
        (indexB === -1 ? CATEGORY_ORDER.length : indexB);
    });
  }, [filtered]);

  return (
    <section id="skills" className="relative py-6 sm:py-8">
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-electric-blue/10 blur-[120px]" />

      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools for"
          highlight="what’s next"
          subtitle="A growing foundation across programming, frontend development, and artificial intelligence."
        />

        {skills.length === 0 ? (
          <EmptyState
            title="No skills listed yet"
            description="Skills will appear here once added from the Admin Dashboard or database seed."
          />
        ) : (
          <>
            <div
              className="mb-4 flex flex-wrap items-center justify-center gap-2"
              aria-label="Filter skills by category"
            >
              {categories.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-electric-cyan via-electric-blue to-electric-purple text-white shadow-glow'
                        : 'border border-slate-800 bg-navy-900/60 text-slate-400 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {grouped.map(([category, items], groupIndex) => {
                const CategoryIcon = CATEGORY_ICONS[category] || Cpu;

                return (
                  <motion.article
                    key={category}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.45, delay: groupIndex * 0.06 }}
                    className="glass-panel-hover rounded-2xl p-5 sm:p-6"
                  >
                    <div className="mb-5 flex items-center gap-3">
                      <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{
                          duration: 4.5 + groupIndex * 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        whileHover={{ rotate: -8, scale: 1.08 }}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric-cyan/25 bg-electric-cyan/10 text-electric-cyan"
                      >
                        <CategoryIcon className="h-5 w-5" />
                      </motion.div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white">
                          {category}
                        </h3>
                        <p className="font-mono text-[11px] text-slate-500">
                          {items.length} {items.length === 1 ? 'skill' : 'skills'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {items.map((skill, skillIndex) => {
                        const normalizedName = skill.name.trim().toLowerCase();
                        const SkillIcon = SKILL_ICONS[normalizedName] || CategoryIcon;
                        const proficiency = getProficiency(skill.proficiency);

                        return (
                          <motion.div
                            key={skill._id || `${category}-${skill.name}`}
                            initial={{ opacity: 0, x: -8 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.7 }}
                            whileHover={{ x: 3 }}
                            transition={{ duration: 0.25, delay: skillIndex * 0.035 }}
                            className="group rounded-xl border border-white/[0.04] bg-white/[0.025] px-3 py-2.5 transition-colors hover:border-electric-cyan/20 hover:bg-electric-cyan/[0.05]"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <span className="flex min-w-0 items-center gap-2.5 text-xs font-medium text-slate-200">
                                <motion.span
                                  whileHover={{ scale: 1.15, rotate: 8 }}
                                  className="shrink-0 text-electric-cyan/80 transition-colors group-hover:text-electric-cyan"
                                >
                                  <SkillIcon className="h-4 w-4" aria-hidden="true" />
                                </motion.span>
                                <span className="truncate">{skill.name}</span>
                              </span>
                              {proficiency !== null && (
                                <span className="shrink-0 font-mono text-[10px] text-electric-cyan">
                                  {proficiency}%
                                </span>
                              )}
                            </div>
                            {proficiency !== null && (
                              <div
                                className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-800/90"
                                aria-label={`${skill.name} proficiency`}
                                role="img"
                              >
                                <motion.div
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${proficiency}%` }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                                  className="h-full rounded-full bg-gradient-to-r from-electric-cyan via-electric-blue to-electric-purple"
                                />
                              </div>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
