import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { portfolioService } from '../../services/portfolioService';
import { adminService } from '../../services/adminService';
import { joinCsvList, splitCsvList } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

const emptyExp = {
  role: '',
  organization: '',
  type: 'Internship',
  location: 'Remote',
  startDate: '',
  endDate: 'Present',
  isCurrent: false,
  summary: '',
  highlights: '',
  technologies: '',
  order: 0,
};

const AdminExperiencePage = () => {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyExp);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      setItems((await portfolioService.getExperience()) || []);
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
    setForm(emptyExp);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      role: item.role,
      organization: item.organization,
      type: item.type,
      location: item.location || '',
      startDate: item.startDate,
      endDate: item.endDate || '',
      isCurrent: Boolean(item.isCurrent),
      summary: item.summary,
      highlights: (item.highlights || []).join('\n'),
      technologies: joinCsvList(item.technologies),
      order: item.order ?? 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        highlights: form.highlights.split('\n').map((s) => s.trim()).filter(Boolean),
        technologies: splitCsvList(form.technologies),
        order: Number(form.order || 0),
      };
      if (editing) {
        await adminService.updateExperience(editing._id, payload);
        toast.success('Experience updated.');
      } else {
        await adminService.createExperience(payload);
        toast.success('Experience added.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.role}"?`)) return;
    try {
      await adminService.deleteExperience(item._id);
      toast.success('Experience deleted.');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AdminLayout
      title="Experience Manager"
      subtitle="Manage internships, research roles, and leadership positions."
      actions={
        <button onClick={openCreate} className="btn-primary px-4 py-2 text-xs">
          <Plus className="h-4 w-4" /> Add Experience
        </button>
      }
    >
      {loading ? (
        <div className="glass-panel h-48 animate-pulse rounded-2xl" />
      ) : items.length === 0 ? (
        <EmptyState title="No experience entries yet" description="Add your first role above." />
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item._id} className="glass-panel-hover flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row">
              <div>
                <span className="rounded-full border border-electric-purple/30 bg-electric-purple/10 px-2.5 py-0.5 font-mono text-[10px] text-purple-200">
                  {item.type} · {item.startDate} – {item.isCurrent ? 'Present' : item.endDate}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{item.role}</h3>
                <p className="text-sm text-electric-cyan">{item.organization}</p>
                <p className="mt-2 text-xs text-slate-400">{item.summary}</p>
              </div>
              <div className="flex shrink-0 items-start gap-2">
                <button
                  onClick={() => openEdit(item)}
                  className="rounded-lg border border-slate-700 bg-navy-900 p-2 text-slate-300 hover:border-electric-cyan/50"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(item)}
                  className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                >
                  <Trash2 className="h-4 w-4" />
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
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Role Title *</label>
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
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Type</label>
              <select
                className="input-field"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="Internship">Internship</option>
                <option value="Research">Research</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Leadership">Leadership</option>
                <option value="Open Source">Open Source</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Location</label>
              <input
                className="input-field"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Start Date *</label>
              <input
                required
                className="input-field"
                placeholder="2024"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">End Date</label>
              <input
                className="input-field"
                placeholder="Present"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-300">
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
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Highlights (one per line)
            </label>
            <textarea
              rows={3}
              className="input-field"
              value={form.highlights}
              onChange={(e) => setForm({ ...form, highlights: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Technologies (comma-separated)
            </label>
            <input
              className="input-field"
              value={form.technologies}
              onChange={(e) => setForm({ ...form, technologies: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? 'Update' : 'Add Experience'}
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
};

export default AdminExperiencePage;
