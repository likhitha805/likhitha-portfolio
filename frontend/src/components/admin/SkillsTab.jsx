import { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import Modal from '../common/Modal';
import EmptyState from '../common/EmptyState';
import { adminService } from '../../services/adminService';

const emptySkill = { name: '', category: 'AI & Deep Learning', proficiency: 85, order: 0 };

const SkillsTab = ({ skills = [], onRefresh, notify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptySkill);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm(emptySkill);
    setModalOpen(true);
  };

  const openEdit = (skill) => {
    setEditing(skill);
    setForm({
      name: skill.name,
      category: skill.category,
      proficiency: skill.proficiency,
      order: skill.order || 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        proficiency: Number(form.proficiency),
        order: Number(form.order) || 0,
      };
      if (editing) {
        await adminService.updateSkill(editing._id, payload);
        notify('success', 'Skill updated.');
      } else {
        await adminService.createSkill(payload);
        notify('success', 'Skill added.');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to save skill.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try {
      await adminService.deleteSkill(id);
      notify('success', 'Skill deleted.');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to delete skill.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Manage Technical Skills</h2>
          <p className="text-xs text-slate-400">Organize skills by category and proficiency level</p>
        </div>
        <button onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Skill
        </button>
      </div>

      {skills.length === 0 ? (
        <EmptyState title="No skills added" description="Add your first technical skill." />
      ) : (
        <div className="glass-panel overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 bg-navy-950/70 font-mono uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Skill</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Proficiency</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {skills.map((skill) => (
                  <tr key={skill._id} className="transition hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 font-medium text-white">{skill.name}</td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full border border-slate-700 bg-navy-900 px-2.5 py-0.5 text-[11px] text-slate-300">
                        {skill.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-800">
                          <div
                            style={{ width: `${skill.proficiency}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-electric-cyan to-electric-purple"
                          />
                        </div>
                        <span className="font-mono text-electric-cyan">{skill.proficiency}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          onClick={() => openEdit(skill)}
                          className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-electric-cyan/60 hover:text-electric-cyan"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(skill._id)}
                          className="rounded-lg border border-rose-500/35 p-1.5 text-rose-300 hover:bg-rose-500/15"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Skill' : 'Add Skill'}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Skill Name *</label>
            <input
              required
              className="input-field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Category *</label>
            <input
              required
              className="input-field"
              placeholder="AI & Deep Learning, Languages, Full-Stack Web..."
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 flex justify-between text-xs font-medium text-slate-300">
              <span>Proficiency</span>
              <span className="font-mono text-electric-cyan">{form.proficiency}%</span>
            </label>
            <input
              type="range"
              min={10}
              max={100}
              value={form.proficiency}
              onChange={(e) => setForm({ ...form, proficiency: e.target.value })}
              className="w-full accent-cyan-400"
            />
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary py-2 text-xs">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary py-2 text-xs">
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editing ? 'Update' : 'Add Skill'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default SkillsTab;
