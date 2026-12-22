import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const ExperienceSection = ({ experience = [] }) => (
  <section id="internships" className="relative py-6 sm:py-8">
    <div className="section-container">
      <SectionHeader
        eyebrow="Journey"
        title="Internships &"
        highlight="Experience"
        subtitle="A closer look at practical work, collaborations, and the next chapter of my AI and software journey."
      />

      {experience.length === 0 ? (
        <div className="gradient-border mx-auto max-w-3xl rounded-3xl p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-electric-cyan/25 bg-electric-cyan/10 text-electric-cyan">
            <Briefcase className="h-6 w-6" />
          </div>
          <h3 className="mt-5 font-display text-xl font-semibold text-white">
            The next chapter starts here
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
            Internship and professional experience details will be added here as they are confirmed.
            In the meantime, explore my selected projects or get in touch.
          </p>
          <a href="#contact" className="btn-secondary mt-6">
            Let&apos;s connect
          </a>
        </div>
      ) : (
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-electric-cyan via-electric-blue to-electric-purple/20 sm:left-8" />

          <div className="space-y-8">
            {experience.map((item, idx) => (
              <motion.div
                key={item._id || `${item.role}-${idx}`}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative pl-14 sm:pl-20"
              >
                <div className="absolute left-[11px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-electric-cyan/60 bg-obsidian shadow-[0_0_16px_rgba(34,211,238,0.5)] sm:left-[23px]">
                  <span className="h-2 w-2 rounded-full bg-electric-cyan" />
                </div>

                <div className="glass-panel-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-electric-purple/30 bg-electric-purple/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-purple-200">
                        <Briefcase className="h-3 w-3" />
                        {item.type}
                      </span>
                      <h3 className="mt-2.5 font-display text-lg font-bold text-white sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-electric-cyan">{item.organization}</p>
                    </div>

                    <div className="flex flex-col items-start gap-1 text-xs text-slate-400 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Calendar className="h-3.5 w-3.5 text-electric-blue" />
                        {item.startDate} – {item.isCurrent ? 'Present' : item.endDate}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                  {item.highlights?.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-slate-400">
                      {item.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-cyan" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.technologies?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-800 bg-navy-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  </section>
);

export default ExperienceSection;
