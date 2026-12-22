import { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import Modal from '../common/Modal';
import EmptyState from '../common/EmptyState';
import { adminService } from '../../services/adminService';

const emptyAch = {
  title: '',
  issuer: '',
  date: '',
  category: 'Award',
  highlightStat: '',
  description: '',
  order: 0,
};

const AchievementsTab = ({ achievements = [], onRefresh, notify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyAch);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyAch);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      title: item.title || '',
      issuer: item.issuer || '',
      date: item.date || '',
      category: item.category || 'Award',
      highlightStat: item.highlightStat || '',
      description: item.description || '',
      order: item.order || 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, order: Number(form.order) || 0 };
      if (editing) {
        await adminService.updateAchievement(editing._id, payload);
        notify('success', 'Achievement updated.');
      } else {
        await adminService.createAchievement(payload);
        notify('success', 'Achievement added.');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to save achievement.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this achievement?')) return;
    try {
      await adminService.deleteAchievement(id);
      notify('success', 'Achievement deleted.');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to delete achievement.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Manage Achievements</h2>
          <p className="text-xs text-slate-400">Highlight awards, hackathons, and publications</p>
        </div>
        <button onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Achievement
        </button>
      </div>

      {achievements.length === 0 ? (
        <EmptyState title="No achievements added yet" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {achievements.map((item) => (
            <div key={item._id} className="glass-panel flex flex-col justify-between rounded-2xl p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                  {item.highlightStat && (
                    <span className="rounded-full bg-electric-purple/15 px-2.5 py-0.5 font-mono text-[10px] text-purple-200">
                      {item.highlightStat}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-electric-cyan">{item.issuer} · {item.date}</p>
                <p className="mt-2 text-xs text-slate-400">{item.description}</p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-slate-800/80 pt-3">
                <button
                  onClick={() => openEdit(item)}
                  className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-electric-cyan/60 hover:text-electric-cyan"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="rounded-lg border border-rose-500/35 p-1.5 text-rose-300 hover:bg-rose-500/15"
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
        title={editing ? 'Edit Achievement' : 'Add Achievement'}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Title *</label>
            <input
              required
              className="input-field"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Issuer</label>
              <input
                className="input-field"
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Date</label>
              <input
                className="input-field"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Category</label>
              <select
                className="input-field"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="Award">Award</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Publication">Publication</option>
                <option value="Academic">Academic</option>
                <option value="Community">Community</option>
                <option value="Competition">Competition</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Badge / Highlight</label>
              <input
                className="input-field"
                placeholder="e.g. 1st Place"
                value={form.highlightStat}
                onChange={(e) => setForm({ ...form, highlightStat: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Description</label>
            <textarea
              rows={3}
              className="input-field"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary py-2 text-xs">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary py-2 text-xs">
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editing ? 'Update' : 'Add Achievement'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AchievementsTab;
