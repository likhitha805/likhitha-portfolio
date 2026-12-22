import { motion } from 'framer-motion';
import { Trophy, Sparkles, Calendar } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import EmptyState from '../common/EmptyState';

const AchievementsSection = ({ achievements = [] }) => (
  <section id="achievements" className="relative py-6 sm:py-8">
    <div className="pointer-events-none absolute left-1/3 top-1/2 h-72 w-72 rounded-full bg-electric-purple/12 blur-[120px]" />

    <div className="section-container relative z-10">
      <SectionHeader
        eyebrow="Milestones"
        title="Achievements &"
        highlight="Recognition"
        subtitle="Academic highlights, research tracks, leadership milestones, and community contributions."
      />

      {achievements.length === 0 ? (
        <EmptyState
          title="No achievements added yet"
          description="Add awards, hackathons, or publications from the Admin Dashboard."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, idx) => (
            <motion.div
              key={item._id || `${item.title}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="glass-panel-hover relative overflow-hidden rounded-2xl p-6"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-electric-purple/15 blur-2xl" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric-cyan/20 to-electric-purple/25 text-electric-cyan">
                    <Trophy className="h-5 w-5" />
                  </div>
                  {item.highlightStat && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-electric-purple/35 bg-electric-purple/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-200">
                      <Sparkles className="h-3 w-3" />
                      {item.highlightStat}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>

                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  {item.issuer && <span className="text-electric-cyan">{item.issuer}</span>}
                  {item.date && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </span>
                  )}
                </div>

                {item.description && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
                )}

                <span className="mt-4 inline-block rounded-md border border-slate-800 bg-navy-900/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {item.category || 'Award'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  </section>
);

export default AchievementsSection;
