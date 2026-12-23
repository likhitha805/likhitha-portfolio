import { motion } from 'framer-motion';
import { FileText, Download, Eye, Clock, HardDrive, ShieldCheck } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import {
  PUBLIC_RESUME_FILENAME,
  PUBLIC_RESUME_URL,
  portfolioService,
} from '../../services/portfolioService';
import { formatDate, formatFileSize } from '../../utils/media';

const ResumeSection = ({ resume, profile }) => {
  const downloadUrl = resume?._id
    ? portfolioService.getResumeDownloadUrl(resume._id)
    : PUBLIC_RESUME_URL;
  const viewUrl = resume?._id
    ? portfolioService.getResumeViewUrl(resume._id)
    : PUBLIC_RESUME_URL;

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
                    <p className="mt-1 text-sm text-slate-300">{PUBLIC_RESUME_FILENAME}</p>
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
                    {PUBLIC_RESUME_FILENAME} · PDF Document
                  </p>
                )}
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-center px-6 py-3.5 sm:w-auto"
              >
                <Eye className="h-4 w-4 text-electric-cyan" />
                View Resume
              </a>
              <a
                href={downloadUrl}
                download={PUBLIC_RESUME_FILENAME}
                className="btn-primary w-full justify-center px-7 py-3.5 sm:w-auto"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeSection;
