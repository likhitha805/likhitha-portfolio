import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Search } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import EmptyState from '../common/EmptyState';
import ProjectVisual from '../common/ProjectVisual';
import { resolveMediaUrl } from '../../utils/media';

const ProjectsSection = ({ projects = [] }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((proj) => {
      const matchCat = activeCategory === 'All' || proj.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.shortDescription.toLowerCase().includes(q) ||
        (proj.techStack || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [projects, activeCategory, query]);

  return (
    <section id="projects" className="relative py-6 sm:py-8">
      <div className="pointer-events-none absolute -left-24 top-1/2 h-96 w-96 rounded-full bg-electric-purple/15 blur-[130px]" />

      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured AI &amp; ML"
          highlight="Projects"
          subtitle="Selected explorations across computer vision, language, predictive analytics, and responsible software."
        />

        {/* Controls */}
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-electric-cyan via-electric-blue to-electric-purple text-white shadow-glow'
                    : 'border border-slate-800 bg-navy-900/60 text-slate-400 hover:border-slate-600 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              className="input-field py-2.5 pl-10 text-xs"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No matching projects found"
            description="Try selecting a different category or clearing your search query."
          />
        ) : (
          <div className="grid gap-7 md:grid-cols-2">
            {filtered.map((project, idx) => {
              const imgUrl = resolveMediaUrl(project.image);
              const isLead = idx === 0 && activeCategory === 'All' && !query;

              return (
                <motion.article
                  key={project._id || project.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className={`glass-panel-hover group flex flex-col overflow-hidden rounded-3xl ${
                    isLead ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {/* Visual */}
                  <Link
                    to={`/projects/${project.slug}`}
                    className={`relative block overflow-hidden bg-navy-950 ${
                      isLead ? 'aspect-video lg:col-span-6 lg:aspect-auto lg:min-h-[340px]' : 'aspect-[16/10]'
                    }`}
                  >
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <ProjectVisual project={project} index={idx} />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-obsidian/20" />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full border border-white/15 bg-obsidian/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-electric-cyan backdrop-blur-md">
                        {project.category}
                      </span>
                      {project.status === 'Research' && (
                        <span className="rounded-full border border-electric-purple/40 bg-electric-purple/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-purple-200 backdrop-blur-md">
                          Research
                        </span>
                      )}
                    </div>
                  </Link>

                  {/* Content */}
                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                      isLead ? 'lg:col-span-6 lg:p-9' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono">{project.year || 'Selected work'}</span>
                        <span>{project.status}</span>
                      </div>

                      <Link to={`/projects/${project.slug}`}>
                        <h3
                          className={`mt-2.5 font-display font-bold leading-snug text-white transition-colors group-hover:text-electric-cyan ${
                            isLead ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                          }`}
                        >
                          {project.title}
                        </h3>
                      </Link>

                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {project.shortDescription}
                      </p>

                      {project.metrics?.length > 0 && isLead && (
                        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                          {project.metrics.slice(0, 4).map((m) => (
                            <div
                              key={m.label}
                              className="rounded-xl border border-slate-800/80 bg-navy-950/70 px-3 py-2.5"
                            >
                              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                                {m.label}
                              </p>
                              <p className="mt-0.5 text-xs font-semibold text-cyan-200">
                                {m.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {(project.techStack || []).slice(0, isLead ? 8 : 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-800 bg-navy-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {(project.techStack || []).length > (isLead ? 8 : 5) && (
                          <span className="rounded-lg border border-slate-800 bg-navy-900/40 px-2 py-1 font-mono text-[11px] text-slate-500">
                            +{project.techStack.length - (isLead ? 8 : 5)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-cyan transition hover:gap-2"
                      >
                        View Case Study
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-navy-900/70 px-3 py-1.5 text-xs text-slate-300 transition hover:border-electric-cyan/50 hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Code
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-electric-purple/40 bg-electric-purple/10 px-3 py-1.5 text-xs text-purple-200 transition hover:bg-electric-purple/20"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
