import { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import Modal from '../common/Modal';
import EmptyState from '../common/EmptyState';
import { adminService } from '../../services/adminService';

const emptyExp = {
  role: '',
  organization: '',
  type: 'Internship',
  location: '',
  startDate: '',
  endDate: '',
  isCurrent: false,
  summary: '',
  highlights: '',
  technologies: '',
  order: 0,
};

const ExperienceTab = ({ experience = [], onRefresh, notify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyExp);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyExp);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      role: item.role || '',
      organization: item.organization || '',
      type: item.type || 'Internship',
      location: item.location || '',
      startDate: item.startDate || '',
      endDate: item.endDate || '',
      isCurrent: Boolean(item.isCurrent),
      summary: item.summary || '',
      highlights: (item.highlights || []).join('\n'),
      technologies: (item.technologies || []).join(', '),
      order: item.order || 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        highlights: form.highlights
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        technologies: form.technologies
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        order: Number(form.order) || 0,
      };
      if (editing) {
        await adminService.updateExperience(editing._id, payload);
        notify('success', 'Experience updated.');
      } else {
        await adminService.createExperience(payload);
        notify('success', 'Experience added.');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to save experience.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this experience entry?')) return;
    try {
      await adminService.deleteExperience(id);
      notify('success', 'Experience deleted.');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to delete experience.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Manage Experience</h2>
          <p className="text-xs text-slate-400">Internships, research scholar roles, and leadership</p>
        </div>
        <button onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Experience
        </button>
      </div>

      {experience.length === 0 ? (
        <EmptyState title="No experience entries yet" />
      ) : (
        <div className="space-y-4">
          {experience.map((item) => (
            <div key={item._id} className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-electric-purple/15 px-2.5 py-0.5 font-mono text-[10px] text-purple-200">
                    {item.type}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {item.startDate} – {item.isCurrent ? 'Present' : item.endDate}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-white">{item.role}</h3>
                <p className="text-xs text-electric-cyan">{item.organization}</p>
                <p className="mt-1.5 line-clamp-2 max-w-2xl text-xs text-slate-400">{item.summary}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => openEdit(item)}
                  className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-electric-cyan/60 hover:text-electric-cyan"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="rounded-lg border border-rose-500/35 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/15"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Experience' : 'Add Experience'}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Role *</label>
              <input
                required
                className="input-field"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Organization *</label>
              <input
                required
                className="input-field"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Type</label>
              <select
                className="input-field"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="Internship">Internship</option>
                <option value="Research">Research</option>
                <option value="Leadership">Leadership</option>
                <option value="Freelance">Freelance</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Start Date *</label>
              <input
                required
                className="input-field"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">End Date</label>
              <input
                disabled={form.isCurrent}
                className="input-field disabled:opacity-40"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={form.isCurrent}
              onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })}
              className="accent-cyan-400"
            />
            Currently working here
          </label>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Summary *</label>
            <textarea
              required
              rows={3}
              className="input-field"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Highlights (one per line)</label>
            <textarea
              rows={3}
              className="input-field"
              value={form.highlights}
              onChange={(e) => setForm({ ...form, highlights: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Technologies (comma-separated)</label>
            <input
              className="input-field"
              value={form.technologies}
              onChange={(e) => setForm({ ...form, technologies: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary py-2 text-xs">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary py-2 text-xs">
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editing ? 'Update' : 'Add Experience'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ExperienceTab;
