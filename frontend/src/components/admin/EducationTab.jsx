import { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import Modal from '../common/Modal';
import EmptyState from '../common/EmptyState';
import { adminService } from '../../services/adminService';

const emptyEdu = {
  degree: '',
  field: '',
  institution: '',
  location: '',
  startDate: '',
  endDate: '',
  gpa: '',
  coursework: '',
  highlights: '',
  order: 0,
};

const EducationTab = ({ education = [], onRefresh, notify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyEdu);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyEdu);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      degree: item.degree || '',
      field: item.field || '',
      institution: item.institution || '',
      location: item.location || '',
      startDate: item.startDate || '',
      endDate: item.endDate || '',
      gpa: item.gpa || '',
      coursework: (item.coursework || []).join(', '),
      highlights: (item.highlights || []).join('\n'),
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
        coursework: form.coursework
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        highlights: form.highlights
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        order: Number(form.order) || 0,
      };
      if (editing) {
        await adminService.updateEducation(editing._id, payload);
        notify('success', 'Education updated.');
      } else {
        await adminService.createEducation(payload);
        notify('success', 'Education added.');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to save education.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this education entry?')) return;
    try {
      await adminService.deleteEducation(id);
      notify('success', 'Education deleted.');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to delete education.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Manage Education</h2>
          <p className="text-xs text-slate-400">Update university name, CGPA, and relevant coursework</p>
        </div>
        <button onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Education
        </button>
      </div>

      {education.length === 0 ? (
        <EmptyState title="No education entries yet" />
      ) : (
        <div className="space-y-4">
          {education.map((item) => (
            <div key={item._id} className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-base font-semibold text-white">{item.degree}</h3>
                <p className="text-xs text-electric-cyan">{item.field}</p>
                <p className="mt-1 text-xs text-slate-300">
                  {item.institution} · <span className="font-mono text-slate-400">{item.startDate} – {item.endDate}</span>
                </p>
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
        title={editing ? 'Edit Education' : 'Add Education'}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Degree *</label>
              <input
                required
                className="input-field"
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Specialization</label>
              <input
                className="input-field"
                value={form.field}
                onChange={(e) => setForm({ ...form, field: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Institution *</label>
            <input
              required
              className="input-field"
              value={form.institution}
              onChange={(e) => setForm({ ...form, institution: e.target.value })}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Start Year *</label>
              <input
                required
                className="input-field"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">End Year *</label>
              <input
                required
                className="input-field"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">CGPA / Status</label>
              <input
                className="input-field"
                value={form.gpa}
                onChange={(e) => setForm({ ...form, gpa: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Coursework (comma-separated)</label>
            <textarea
              rows={2}
              className="input-field"
              value={form.coursework}
              onChange={(e) => setForm({ ...form, coursework: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Highlights (one per line)</label>
            <textarea
              rows={2}
              className="input-field"
              value={form.highlights}
              onChange={(e) => setForm({ ...form, highlights: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary py-2 text-xs">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary py-2 text-xs">
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editing ? 'Update' : 'Add Education'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default EducationTab;
