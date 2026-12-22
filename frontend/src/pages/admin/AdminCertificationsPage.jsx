import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ExternalLink } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { portfolioService } from '../../services/portfolioService';
import { adminService } from '../../services/adminService';
import { joinCsvList, splitCsvList } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

const emptyCert = {
  title: '',
  issuer: '',
  issueDate: '',
  credentialId: '',
  credentialUrl: '',
  skills: '',
  badgeColor: 'cyan',
  order: 0,
};

const AdminCertificationsPage = () => {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyCert);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      setItems((await portfolioService.getCertifications()) || []);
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
    setForm(emptyCert);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      title: item.title,
      issuer: item.issuer,
      issueDate: item.issueDate,
      credentialId: item.credentialId || '',
      credentialUrl: item.credentialUrl || '',
      skills: joinCsvList(item.skills),
      badgeColor: item.badgeColor || 'cyan',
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
        skills: splitCsvList(form.skills),
        order: Number(form.order || 0),
      };
      if (editing) {
        await adminService.updateCertification(editing._id, payload);
        toast.success('Certification updated.');
      } else {
        await adminService.createCertification(payload);
        toast.success('Certification added.');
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
    if (!window.confirm(`Delete certification "${item.title}"?`)) return;
    try {
      await adminService.deleteCertification(item._id);
      toast.success('Certification deleted.');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AdminLayout
      title="Certifications Manager"
      subtitle="Add, update, or verify your AI/ML and engineering credentials."
      actions={
        <button onClick={openCreate} className="btn-primary px-4 py-2 text-xs">
          <Plus className="h-4 w-4" /> Add Certification
        </button>
      }
    >
      {loading ? (
        <div className="glass-panel h-48 animate-pulse rounded-2xl" />
      ) : items.length === 0 ? (
        <EmptyState title="No certifications yet" description="Add your first credential." />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <div key={item._id} className="glass-panel-hover flex flex-col justify-between rounded-2xl p-6">
              <div>
                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                <p className="text-sm text-electric-cyan">{item.issuer}</p>
                <p className="mt-1 font-mono text-xs text-slate-500">
                  Issued: {item.issueDate} {item.credentialId ? `· ID: ${item.credentialId}` : ''}
                </p>
                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-electric-purple hover:underline"
                  >
                    Verify URL <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-slate-800/70 pt-3">
                <button
                  onClick={() => openEdit(item)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-navy-900 px-3 py-1.5 text-xs text-slate-200"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(item)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Certification' : 'Add Certification'}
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
              <label className="mb-1 block text-xs font-medium text-slate-300">Issuer *</label>
              <input
                required
                className="input-field"
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Issue Date *</label>
              <input
                required
                className="input-field"
                placeholder="2025"
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Credential ID</label>
              <input
                className="input-field"
                value={form.credentialId}
                onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Badge Accent</label>
              <select
                className="input-field"
                value={form.badgeColor}
                onChange={(e) => setForm({ ...form, badgeColor: e.target.value })}
              >
                <option value="cyan">Cyan</option>
                <option value="purple">Purple</option>
                <option value="blue">Blue</option>
                <option value="emerald">Emerald</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Credential URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://..."
              value={form.credentialUrl}
              onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Skills Covered (comma-separated)
            </label>
            <input
              className="input-field"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? 'Update' : 'Add Certification'}
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
};

export default AdminCertificationsPage;
