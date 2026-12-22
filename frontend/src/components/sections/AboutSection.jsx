import { motion } from 'framer-motion';
import { BrainCircuit, Code2, MapPin, Sparkles } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const AboutSection = ({ profile }) => {
  const paragraphs = (profile?.bio || '').split('\n').filter(Boolean);
  const focusAreas = profile?.focusAreas || [];
  const stats = profile?.stats || [];

  return (
    <section id="about" className="relative py-6 sm:py-8">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-electric-purple/10 blur-[120px]" />

      <div className="section-container relative">
        <SectionHeader
          eyebrow="About Me"
          title="Computer Science"
          highlight="with an AI/ML focus"
          subtitle={profile?.shortBio}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <motion.article
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-7"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-electric-cyan/10 blur-[80px]" />
            <div className="relative">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                {profile?.location && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-navy-900/70 px-3 py-1.5 text-xs text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-electric-cyan" />
                    {profile.location}
                  </span>
                )}
                <span className="inline-flex items-center gap-2 rounded-full border border-electric-purple/30 bg-electric-purple/10 px-3 py-1.5 text-xs font-medium text-electric-purple">
                  <BrainCircuit className="h-3.5 w-3.5" />
                  {profile?.role || 'B.Tech CSE · Artificial Intelligence & Machine Learning'}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                Learning to build technology that makes intelligence useful.
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-7 text-slate-300 sm:text-[15px]">
                {paragraphs.map((paragraph, index) => (
                  <p key={`${index}-${paragraph}`}>{paragraph}</p>
                ))}
              </div>

              {focusAreas.length > 0 && (
                <div className="mt-8 border-t border-slate-800/80 pt-6">
                  <p className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-electric-cyan" />
                    Career Interests
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {focusAreas.map((area, index) => (
                      <motion.span
                        key={area}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -2, scale: 1.03 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25, delay: index * 0.05 }}
                        className="rounded-xl border border-electric-cyan/20 bg-electric-cyan/[0.07] px-3 py-2 text-xs font-medium text-cyan-100/90 transition-colors hover:border-electric-cyan/50 hover:bg-electric-cyan/10"
                      >
                        {area}
                      </motion.span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.article>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="glass-panel-hover rounded-2xl p-5 sm:p-6"
                >
                  <p className="font-display text-2xl font-bold gradient-text sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-medium text-slate-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="gradient-border flex-1 rounded-3xl p-7 sm:p-8"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-electric-cyan/20 to-electric-purple/20 text-electric-cyan">
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">
                Where technology meets curiosity
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Interested in exploring AI and machine learning alongside the web technologies used
                to build accessible, useful applications.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
