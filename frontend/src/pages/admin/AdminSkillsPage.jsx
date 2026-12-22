import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { portfolioService } from '../../services/portfolioService';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';

const skillCategories = [
  'Programming',
  'Frontend',
  'AI/ML',
  'Other',
  'AI & Machine Learning',
  'Deep Learning & Vision',
  'NLP & Generative AI',
  'Programming Languages',
  'Web & Full-Stack',
  'Data & Cloud Tools',
];

const emptySkill = {
  name: '',
  category: 'Programming',
  proficiency: '',
  order: 0,
};

const AdminSkillsPage = () => {
  const toast = useToast();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptySkill);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      setSkills((await portfolioService.getSkills()) || []);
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
    setForm(emptySkill);
    setModalOpen(true);
  };

  const openEdit = (skill) => {
    setEditing(skill);
    setForm({
      name: skill.name,
      category: skill.category,
      proficiency: skill.proficiency ?? '',
      order: skill.order ?? 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, order: Number(form.order) };
      if (form.proficiency === '') {
        payload.proficiency = editing ? null : undefined;
      } else {
        payload.proficiency = Number(form.proficiency);
      }
      if (editing) {
        await adminService.updateSkill(editing._id, payload);
        toast.success('Skill updated.');
      } else {
        await adminService.createSkill(payload);
        toast.success('Skill added.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (skill) => {
    if (!window.confirm(`Remove skill "${skill.name}"?`)) return;
    try {
      await adminService.deleteSkill(skill._id);
      toast.success('Skill deleted.');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AdminLayout
      title="Skills Manager"
      subtitle="Manage technical skills, proficiency levels, and domain categories."
      actions={
        <button onClick={openCreate} className="btn-primary px-4 py-2 text-xs">
          <Plus className="h-4 w-4" /> Add Skill
        </button>
      }
    >
      {loading ? (
        <div className="glass-panel h-64 animate-pulse rounded-2xl" />
      ) : skills.length === 0 ? (
        <EmptyState title="No skills yet" description="Add your first AI/ML or web skill." />
      ) : (
        <div className="glass-panel overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-slate-800/80 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Skill</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Proficiency</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {skills.map((skill) => (
                <tr key={skill._id} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-3.5 font-medium text-white">{skill.name}</td>
                  <td className="px-5 py-3.5 text-xs text-slate-400">{skill.category}</td>
                  <td className="px-5 py-3.5">
                    {skill.proficiency !== undefined && skill.proficiency !== null ? (
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-electric-cyan to-electric-purple"
                            style={{ width: `${skill.proficiency}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs text-electric-cyan">
                          {skill.proficiency}%
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-500">Not provided</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        onClick={() => openEdit(skill)}
                        className="rounded-lg border border-slate-700 bg-navy-900 p-1.5 text-slate-300 hover:border-electric-cyan/50"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(skill)}
                        className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300 hover:bg-rose-500/20"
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
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Skill' : 'Add Skill'}
        maxWidth="max-w-lg"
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
            <label className="mb-1 block text-xs font-medium text-slate-300">Category</label>
            <select
              className="input-field"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {skillCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Proficiency (optional, 0–100)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              placeholder="Leave blank to omit"
              className="input-field"
              value={form.proficiency ?? ''}
              onChange={(e) => setForm({ ...form, proficiency: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? 'Update Skill' : 'Add Skill'}
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
};

export default AdminSkillsPage;
