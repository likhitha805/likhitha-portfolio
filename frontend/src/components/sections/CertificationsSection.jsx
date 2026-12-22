import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, BadgeCheck } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import EmptyState from '../common/EmptyState';

const CertificationsSection = ({ certifications = [] }) => (
  <section id="certifications" className="relative py-6 sm:py-8">
    <div className="section-container">
      <SectionHeader
        eyebrow="Credentials"
        title="Certifications &"
        highlight="Continuous Learning"
        subtitle="Verified specializations reinforcing machine learning theory, deep learning engineering, and full-stack software development."
      />

      {certifications.length === 0 ? (
        <EmptyState
          title="No certifications added yet"
          description="Certifications can be added anytime through the Admin Dashboard."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert._id || `${cert.title}-${idx}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric-cyan/25 bg-electric-cyan/10 text-electric-cyan">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-navy-900/70 px-2.5 py-1 font-mono text-[10px] text-slate-300">
                    <Calendar className="h-3 w-3 text-electric-blue" />
                    {cert.issueDate}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">
                  {cert.title}
                </h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-electric-cyan">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                  {cert.issuer}
                </p>

                {cert.description && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">{cert.description}</p>
                )}

                {cert.skills?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-800 bg-navy-900/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {(cert.credentialUrl || cert.credentialId) && (
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs">
                  <span className="truncate font-mono text-[10px] text-slate-500">
                    {cert.credentialId ? `ID: ${cert.credentialId}` : 'Verified Credential'}
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-medium text-electric-purple transition hover:text-cyan-300"
                    >
                      Verify
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  </section>
);

export default CertificationsSection;
