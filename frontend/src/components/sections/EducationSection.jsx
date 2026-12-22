import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import EmptyState from '../common/EmptyState';

const EducationSection = ({ education = [] }) => (
  <section id="education" className="relative py-6 sm:py-8">
    <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-electric-cyan/10 blur-[120px]" />

    <div className="section-container relative z-10">
      <SectionHeader
        eyebrow="Academics"
        title="Education &"
        highlight="Foundations"
        subtitle="Strong computer science fundamentals paired with focused specialization in Artificial Intelligence, Machine Learning, and Deep Learning."
      />

      {education.length === 0 ? (
        <EmptyState
          title="No education entries yet"
          description="Academic details can be added and updated anytime from the Admin Dashboard."
        />
      ) : (
        <div className="mx-auto grid max-w-5xl gap-6">
          {education.map((item, idx) => (
            <motion.div
              key={item._id || idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="gradient-border rounded-3xl p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-cyan/20 to-electric-purple/20 text-electric-cyan">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {item.degree}
                    </h3>
                    {item.field && (
                      <p className="mt-1 text-sm font-medium text-electric-cyan">{item.field}</p>
                    )}
                    <p className="mt-1 text-sm text-slate-300">{item.institution}</p>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-1.5 text-xs text-slate-400 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-navy-900/70 px-3 py-1 font-mono text-slate-200">
                    <Calendar className="h-3.5 w-3.5 text-electric-cyan" />
                    {item.startDate} – {item.endDate}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {item.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" />
                        {item.location}
                      </span>
                    )}
                    {item.gpa && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-electric-purple/35 bg-electric-purple/10 px-2.5 py-0.5 font-mono text-[11px] text-purple-200">
                        <Award className="h-3 w-3" />
                        {item.gpa}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {item.highlights?.length > 0 && (
                <ul className="mt-6 space-y-2 text-sm text-slate-300">
                  {item.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-purple" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.coursework?.length > 0 && (
                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    <BookOpen className="h-3.5 w-3.5 text-electric-cyan" />
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-lg border border-slate-800 bg-navy-950/75 px-3 py-1 text-xs text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  </section>
);

export default EducationSection;
