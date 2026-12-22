import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, ExternalLink, Github, Loader2, Upload } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { portfolioService } from '../../services/portfolioService';
import { adminService } from '../../services/adminService';
import { resolveMediaUrl } from '../../utils/media';
import { joinCsvList, splitCsvList } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

const categories = [
  'Deep Learning & Vision',
  'NLP & Chatbots',
  'Machine Learning',
  'Recommender Systems',
  'Fraud & Anomaly Detection',
  'Full-Stack AI',
  'Other',
];

const emptyForm = {
  title: '',
  category: 'Machine Learning',
  shortDescription: '',
  description: '',
  techStack: '',
  highlights: '',
  architecture: '',
  challenges: '',
  outcome: '',
  githubUrl: '',
  demoUrl: '',
  image: '',
  year: String(new Date().getFullYear()),
  status: 'Completed',
  featured: false,
  order: 0,
};

const AdminProjectsPage = () => {
  const toast = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const list = await portfolioService.getProjects();
      setProjects(list || []);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setImageFile(null);
    setModalOpen(true);
  };

  const openEdit = (proj) => {
    setEditing(proj);
    setForm({
      title: proj.title || '',
      category: proj.category || 'Machine Learning',
      shortDescription: proj.shortDescription || '',
      description: proj.description || '',
      techStack: joinCsvList(proj.techStack),
      highlights: (proj.highlights || []).join('\n'),
      architecture: proj.architecture || '',
      challenges: proj.challenges || '',
      outcome: proj.outcome || '',
      githubUrl: proj.githubUrl || '',
      demoUrl: proj.demoUrl || '',
      image: proj.image || '',
      year: proj.year || String(new Date().getFullYear()),
      status: proj.status || 'Completed',
      featured: Boolean(proj.featured),
      order: proj.order ?? 0,
    });
    setImageFile(null);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('category', form.category);
      fd.append('shortDescription', form.shortDescription);
      fd.append('description', form.description);
      fd.append('techStack', JSON.stringify(splitCsvList(form.techStack)));
      fd.append(
        'highlights',
        JSON.stringify(
          form.highlights
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean)
        )
      );
      fd.append('architecture', form.architecture);
      fd.append('challenges', form.challenges);
      fd.append('outcome', form.outcome);
      fd.append('githubUrl', form.githubUrl);
      fd.append('demoUrl', form.demoUrl);
      fd.append('year', form.year);
      fd.append('status', form.status);
      fd.append('featured', String(form.featured));
      fd.append('order', String(form.order || 0));

      if (imageFile) {
        fd.append('imageFile', imageFile);
      } else if (form.image) {
        fd.append('image', form.image);
      }

      if (editing) {
        await adminService.updateProject(editing._id, fd);
        toast.success('Project updated successfully.');
      } else {
        await adminService.createProject(fd);
        toast.success('New project added.');
      }

      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (proj) => {
    if (!window.confirm(`Delete project "${proj.title}"? This action cannot be undone.`)) return;
    try {
      await adminService.deleteProject(proj._id);
      toast.success('Project deleted.');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AdminLayout
      title="Projects Manager"
      subtitle="Add, edit, upload showcase images, or remove portfolio projects."
      actions={
        <button onClick={openCreate} className="btn-primary px-4 py-2 text-xs">
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      }
    >
      {loading ? (
        <div className="grid gap-5 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass-panel h-48 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Click Add Project to showcase your AI/ML and engineering work."
        />
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {projects.map((proj) => (
            <div
              key={proj._id}
              className="glass-panel-hover flex flex-col gap-4 rounded-2xl p-5 sm:flex-row"
            >
              <div className="h-36 w-full shrink-0 overflow-hidden rounded-xl bg-navy-950 sm:h-auto sm:w-44">
                {proj.image ? (
                  <img
                    src={resolveMediaUrl(proj.image)}
                    alt={proj.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-slate-600">
                    No Image
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-2.5 py-0.5 font-mono text-[10px] text-electric-cyan">
                      {proj.category}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {proj.year} · {proj.status}
                    </span>
                    {proj.featured && (
                      <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 line-clamp-2 font-display text-base font-bold text-white">
                    {proj.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                    {proj.shortDescription}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-3">
                  <div className="flex items-center gap-2">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {proj.demoUrl && (
                      <a
                        href={proj.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-electric-cyan"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <span className="font-mono text-[11px] text-slate-500">
                      {proj.views || 0} views
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(proj)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-navy-900 px-3 py-1.5 text-xs text-slate-200 hover:border-electric-cyan/50"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(proj)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Project' : 'Add New Project'}
        subtitle="Changes persist directly to MongoDB and reflect immediately on the live portfolio."
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-300">Project Title *</label>
              <input
                required
                className="input-field"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Category</label>
              <select
                className="input-field"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Status</label>
                <select
                  className="input-field"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="Completed">Completed</option>
                  <option value="Research">Research</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Year</label>
                <input
                  className="input-field"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Short Summary *</label>
            <textarea
              required
              rows={2}
              className="input-field"
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Detailed Description *
            </label>
            <textarea
              required
              rows={4}
              className="input-field"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Tech Stack (comma-separated)
            </label>
            <input
              className="input-field"
              placeholder="Python, PyTorch, React, FastAPI"
              value={form.techStack}
              onChange={(e) => setForm({ ...form, techStack: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Key Highlights (one per line)
            </label>
            <textarea
              rows={3}
              className="input-field"
              value={form.highlights}
              onChange={(e) => setForm({ ...form, highlights: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">GitHub URL</label>
              <input
                type="url"
                className="input-field"
                placeholder="https://github.com/..."
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Live Demo URL</label>
              <input
                type="url"
                className="input-field"
                placeholder="https://..."
                value={form.demoUrl}
                onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Upload Cover Image
              </label>
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-700 bg-navy-950/70 px-4 py-2.5 text-xs text-slate-300 hover:border-electric-cyan/60">
                <Upload className="h-4 w-4 text-electric-cyan" />
                <span className="truncate">{imageFile ? imageFile.name : 'Choose JPG/PNG/WebP'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Or Image URL / Path
              </label>
              <input
                className="input-field"
                placeholder="/uploads/images/..."
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Architecture Flow</label>
            <input
              className="input-field"
              value={form.architecture}
              onChange={(e) => setForm({ ...form, architecture: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Challenges</label>
              <textarea
                rows={2}
                className="input-field"
                value={form.challenges}
                onChange={(e) => setForm({ ...form, challenges: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Outcome</label>
              <textarea
                rows={2}
                className="input-field"
                value={form.outcome}
                onChange={(e) => setForm({ ...form, outcome: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="h-4 w-4 accent-cyan-400"
              />
              Featured Project
            </label>
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-400">Display Order:</label>
              <input
                type="number"
                className="input-field w-20 py-1.5 text-xs"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
};

export default AdminProjectsPage;
