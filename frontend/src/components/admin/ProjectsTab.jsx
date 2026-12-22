import { useState } from 'react';
import { Plus, Pencil, Trash2, Github, ExternalLink, Loader2, Upload } from 'lucide-react';
import Modal from '../common/Modal';
import EmptyState from '../common/EmptyState';
import { adminService } from '../../services/adminService';
import { resolveMediaUrl } from '../../utils/media';

const emptyForm = {
  title: '',
  shortDescription: '',
  fullDescription: '',
  category: 'AI & ML',
  status: 'Completed',
  year: String(new Date().getFullYear()),
  techStack: '',
  githubUrl: '',
  demoUrl: '',
  highlights: '',
  architecture: '',
  image: '',
  featured: false,
  order: 0,
};

const ProjectsTab = ({ projects = [], onRefresh, notify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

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
      shortDescription: proj.shortDescription || '',
      fullDescription: proj.fullDescription || '',
      category: proj.category || 'AI & ML',
      status: proj.status || 'Completed',
      year: proj.year || '2025',
      techStack: (proj.techStack || []).join(', '),
      githubUrl: proj.githubUrl || '',
      demoUrl: proj.demoUrl || '',
      highlights: (proj.highlights || []).join('\n'),
      architecture: proj.architecture || '',
      image: proj.image || '',
      featured: Boolean(proj.featured),
      order: proj.order || 0,
    });
    setImageFile(null);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === 'techStack') {
          fd.append(
            key,
            JSON.stringify(
              String(value)
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean)
            )
          );
        } else if (key === 'highlights') {
          fd.append(
            key,
            JSON.stringify(
              String(value)
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean)
            )
          );
        } else {
          fd.append(key, value);
        }
      });
      if (imageFile) fd.append('imageFile', imageFile);

      if (editing) {
        await adminService.updateProject(editing._id, fd);
        notify('success', 'Project updated successfully.');
      } else {
        await adminService.createProject(fd);
        notify('success', 'Project created successfully.');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    setDeletingId(id);
    try {
      await adminService.deleteProject(id);
      notify('success', 'Project deleted successfully.');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to delete project.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Manage Projects</h2>
          <p className="text-xs text-slate-400">Add, edit, feature, or remove portfolio projects</p>
        </div>
        <button onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <EmptyState title="No projects yet" description="Create your first project to showcase it publicly." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((proj) => (
            <div key={proj._id} className="glass-panel flex flex-col overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/8] w-full bg-navy-950">
                {proj.image && (
                  <img
                    src={resolveMediaUrl(proj.image)}
                    alt={proj.title}
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute left-3 top-3 flex gap-1.5">
                  <span className="rounded-full bg-obsidian/80 px-2.5 py-0.5 font-mono text-[10px] text-electric-cyan backdrop-blur-md">
                    {proj.category}
                  </span>
                  {proj.featured && (
                    <span className="rounded-full bg-electric-purple/80 px-2.5 py-0.5 font-mono text-[10px] text-white">
                      Featured
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="line-clamp-2 font-display text-base font-semibold text-white">
                    {proj.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-slate-400">{proj.shortDescription}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
                  <div className="flex items-center gap-2 text-slate-400">
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {proj.demoUrl && (
                      <a href={proj.demoUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(proj)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-navy-900 px-3 py-1.5 text-xs text-slate-200 hover:border-electric-cyan/60 hover:text-electric-cyan"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(proj._id)}
                      disabled={deletingId === proj._id}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/20 disabled:opacity-50"
                    >
                      {deletingId === proj._id ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Trash2 className="h-3 w-3" />
                      )}
                      Delete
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
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Project Title *</label>
            <input
              required
              className="input-field"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Category</label>
              <input
                className="input-field"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </div>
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

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Short Description *</label>
            <textarea
              required
              rows={2}
              className="input-field"
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Full Case Study Description</label>
            <textarea
              rows={4}
              className="input-field"
              value={form.fullDescription}
              onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Technology Stack (comma-separated)
            </label>
            <input
              className="input-field"
              placeholder="Python, PyTorch, React, MongoDB"
              value={form.techStack}
              onChange={(e) => setForm({ ...form, techStack: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">GitHub URL</label>
              <input
                className="input-field"
                placeholder="https://github.com/..."
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Live Demo URL</label>
              <input
                className="input-field"
                placeholder="https://..."
                value={form.demoUrl}
                onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
              />
            </div>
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

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Architecture Summary</label>
            <input
              className="input-field"
              value={form.architecture}
              onChange={(e) => setForm({ ...form, architecture: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Upload Cover Image
              </label>
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-700 bg-navy-950/60 px-4 py-2.5 text-xs text-slate-300 hover:border-electric-cyan/50">
                <Upload className="h-4 w-4 text-electric-cyan" />
                <span className="truncate">{imageFile ? imageFile.name : 'Choose JPG / PNG / WebP'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Or Image URL</label>
              <input
                className="input-field"
                placeholder="/uploads/seed/... or https://..."
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                className="h-4 w-4 rounded accent-cyan-400"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Mark as Featured Project
            </label>

            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-400">Display Order:</label>
              <input
                type="number"
                className="input-field w-20 py-1.5 text-center"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary py-2.5 text-xs">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary py-2.5 text-xs">
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editing ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProjectsTab;
