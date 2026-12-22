import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { portfolioService } from '../../services/portfolioService';
import { adminService } from '../../services/adminService';
import { joinCsvList, splitCsvList } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

const emptyEdu = {
  degree: '',
  field: '',
  institution: '',
  location: 'India',
  startDate: '',
  endDate: '',
  grade: '',
  description: '',
  coursework: '',
  order: 0,
};

const AdminEducationPage = () => {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyEdu);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      setItems((await portfolioService.getEducation()) || []);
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
    setForm(emptyEdu);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      degree: item.degree,
      field: item.field || '',
      institution: item.institution,
      location: item.location || '',
      startDate: item.startDate,
      endDate: item.endDate || '',
      grade: item.grade || '',
      description: item.description || '',
      coursework: joinCsvList(item.coursework),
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
        coursework: splitCsvList(form.coursework),
        order: Number(form.order || 0),
      };
      if (editing) {
        await adminService.updateEducation(editing._id, payload);
        toast.success('Education updated.');
      } else {
        await adminService.createEducation(payload);
        toast.success('Education added.');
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
    if (!window.confirm(`Delete "${item.degree}"?`)) return;
    try {
      await adminService.deleteEducation(item._id);
      toast.success('Education deleted.');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AdminLayout
      title="Education Manager"
      subtitle="Update your degree, university, grades, and relevant coursework."
      actions={
        <button onClick={openCreate} className="btn-primary px-4 py-2 text-xs">
          <Plus className="h-4 w-4" /> Add Education
        </button>
      }
    >
      {loading ? (
        <div className="glass-panel h-48 animate-pulse rounded-2xl" />
      ) : items.length === 0 ? (
        <EmptyState title="No education records yet" description="Add your academic history." />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {items.map((item) => (
            <div key={item._id} className="glass-panel-hover rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{item.degree}</h3>
                  <p className="text-sm text-electric-cyan">{item.field}</p>
                  <p className="text-sm text-slate-300">{item.institution}</p>
                  <p className="mt-1 font-mono text-xs text-slate-500">
                    {item.startDate} – {item.endDate} {item.grade ? `· ${item.grade}` : ''}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(item)}
                    className="rounded-lg border border-slate-700 bg-navy-900 p-2 text-slate-300"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item)}
                    className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Education' : 'Add Education'}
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
              <label className="mb-1 block text-xs font-medium text-slate-300">Field / Major</label>
              <input
                className="input-field"
                value={form.field}
                onChange={(e) => setForm({ ...form, field: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-300">Institution *</label>
              <input
                required
                className="input-field"
                value={form.institution}
                onChange={(e) => setForm({ ...form, institution: e.target.value })}
              />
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
                className="input-field"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Grade / CGPA</label>
              <input
                className="input-field"
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Location</label>
              <input
                className="input-field"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Description</label>
            <textarea
              rows={2}
              className="input-field"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Coursework (comma-separated)
            </label>
            <input
              className="input-field"
              value={form.coursework}
              onChange={(e) => setForm({ ...form, coursework: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? 'Update' : 'Add Education'}
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
};

export default AdminEducationPage;
