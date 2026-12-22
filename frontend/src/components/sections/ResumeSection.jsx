import { motion } from 'framer-motion';
import { FileText, Download, Clock, HardDrive, ShieldCheck } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { portfolioService } from '../../services/portfolioService';
import { formatDate, formatFileSize } from '../../utils/media';

const ResumeSection = ({ resume, profile }) => {
  const downloadUrl = portfolioService.getResumeDownloadUrl();

  return (
    <section id="resume" className="relative py-6 sm:py-8">
      <div className="section-container">
        <SectionHeader
          eyebrow="Curriculum Vitae"
          title="Download My"
          highlight="Resume"
          subtitle="Always up-to-date and dynamically served from the backend resume management system."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="gradient-border mx-auto max-w-4xl overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-cyan/25 via-electric-blue/20 to-electric-purple/25 text-electric-cyan shadow-glow">
                <FileText className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {resume?.title || `${profile?.fullName || 'Likhitha'} — Resume`}
                </h3>

                {resume ? (
                  <>
                    <p className="mt-1 text-sm text-slate-300">{resume.originalName}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <HardDrive className="h-3.5 w-3.5 text-electric-cyan" />
                        {formatFileSize(resume.fileSize)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-electric-blue" />
                        Updated {formatDate(resume.updatedAt || resume.createdAt)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                        {resume.downloadCount || 0} downloads
                      </span>
                    </div>
                  </>
                ) : (
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                    No resume PDF has been uploaded yet. Upload one anytime from{' '}
                    <span className="text-electric-cyan">Admin Dashboard → Resume</span> to enable
                    instant downloads.
                  </p>
                )}
              </div>
            </div>

            {resume ? (
              <a
                href={downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary shrink-0 px-7 py-3.5"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            ) : (
              <button disabled className="btn-primary shrink-0 px-7 py-3.5 opacity-50">
                <Download className="h-4 w-4" />
                Resume Unavailable
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeSection;
