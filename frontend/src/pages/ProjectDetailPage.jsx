import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  CheckCircle2,
  Cpu,
  Layers,
  Calendar,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { portfolioService } from '../services/portfolioService';
import { resolveMediaUrl } from '../utils/media';

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [profile, setProfile] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    let active = true;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [projData, profileData, resumeData] = await Promise.all([
          portfolioService.getProjectBySlug(slug),
          portfolioService.getProfile().catch(() => null),
          portfolioService.getActiveResume().catch(() => null),
        ]);
        if (!active) return;
        setProject(projData);
        setProfile(profileData);
        setResume(resumeData);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Project not found.');
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <LoadingState label="Loading Project Case Study..." fullScreen />;
  }

  if (error || !project) {
    return (
      <div className="aurora-bg flex min-h-screen flex-col items-center justify-center px-5">
        <ErrorState title="Project Unavailable" message={error} />
        <Link to="/" className="btn-secondary mt-6 text-xs">
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </div>
    );
  }

  const imageUrl = resolveMediaUrl(project.image);
  const paragraphs = (project.fullDescription || '').split('\n').filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-obsidian"
    >
      <Navbar profile={profile} resume={resume} />

      <main className="aurora-bg pt-28 pb-24">
        <div className="section-container max-w-5xl">
          <Link
            to="/#projects"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-navy-900/70 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-electric-cyan/50 hover:text-electric-cyan"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-electric-cyan">
                {project.category}
              </span>
              <span className="rounded-full border border-electric-purple/30 bg-electric-purple/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-purple-200">
                {project.status}
              </span>
              {project.year && (
                <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  {project.year}
                </span>
              )}
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
              {project.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary text-xs"
                >
                  <Github className="h-4 w-4" />
                  View Source Code
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary text-xs"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Live Demo
                </a>
              )}
            </div>
          </div>

          {/* Cover Media */}
          <div className="gradient-border mb-10 overflow-hidden rounded-3xl p-1.5">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-[1.35rem] bg-navy-950">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Sparkles className="h-14 w-14 text-electric-cyan/50" />
                </div>
              )}
            </div>
          </div>

          {/* Metrics Row */}
          {project.metrics?.length > 0 && (
            <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label} className="glass-panel rounded-2xl p-5 text-center">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    {m.label}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold gradient-text">{m.value}</p>
                </div>
              ))}
            </div>
          )}

          {/* Body Content */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="glass-panel rounded-3xl p-7 sm:p-9">
                <h2 className="font-display text-xl font-bold text-white">Overview</h2>
                <div className="mt-4 space-y-4 text-sm leading-7 text-slate-300 sm:text-[15px]">
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              {project.architecture && (
                <div className="glass-panel rounded-3xl p-7 sm:p-9">
                  <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white">
                    <Layers className="h-5 w-5 text-electric-cyan" />
                    System Architecture &amp; Pipeline
                  </h2>
                  <div className="mt-4 rounded-2xl border border-slate-800 bg-navy-950/80 p-5 font-mono text-xs leading-7 text-cyan-200">
                    {project.architecture}
                  </div>
                </div>
              )}

              {project.highlights?.length > 0 && (
                <div className="glass-panel rounded-3xl p-7 sm:p-9">
                  <h2 className="font-display text-xl font-bold text-white">Key Highlights</h2>
                  <ul className="mt-5 space-y-3.5 text-sm text-slate-300">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-cyan" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="glass-panel sticky top-28 rounded-3xl p-6">
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-white">
                  <Cpu className="h-4 w-4 text-electric-purple" />
                  Technology Stack
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(project.techStack || []).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-800 bg-navy-900/80 px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer profile={profile} />
    </motion.div>
  );
};

export default ProjectDetailPage;
