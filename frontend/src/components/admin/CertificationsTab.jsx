import { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, ExternalLink } from 'lucide-react';
import Modal from '../common/Modal';
import EmptyState from '../common/EmptyState';
import { adminService } from '../../services/adminService';

const emptyCert = {
  title: '',
  issuer: '',
  issueDate: '',
  credentialId: '',
  credentialUrl: '',
  description: '',
  skills: '',
  order: 0,
};

const CertificationsTab = ({ certifications = [], onRefresh, notify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyCert);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyCert);
    setModalOpen(true);
  };

  const openEdit = (cert) => {
    setEditing(cert);
    setForm({
      title: cert.title || '',
      issuer: cert.issuer || '',
      issueDate: cert.issueDate || '',
      credentialId: cert.credentialId || '',
      credentialUrl: cert.credentialUrl || '',
      description: cert.description || '',
      skills: (cert.skills || []).join(', '),
      order: cert.order || 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        skills: form.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        order: Number(form.order) || 0,
      };
      if (editing) {
        await adminService.updateCertification(editing._id, payload);
        notify('success', 'Certification updated.');
      } else {
        await adminService.createCertification(payload);
        notify('success', 'Certification added.');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to save certification.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this certification?')) return;
    try {
      await adminService.deleteCertification(id);
      notify('success', 'Certification deleted.');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to delete certification.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Manage Certifications</h2>
          <p className="text-xs text-slate-400">Keep credentials and verification links updated</p>
        </div>
        <button onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Certification
        </button>
      </div>

      {certifications.length === 0 ? (
        <EmptyState title="No certifications yet" description="Add your first certification." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert) => (
            <div key={cert._id} className="glass-panel flex flex-col justify-between rounded-2xl p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white">{cert.title}</h3>
                  <span className="font-mono text-[11px] text-slate-400">{cert.issueDate}</span>
                </div>
                <p className="mt-1 text-xs text-electric-cyan">{cert.issuer}</p>
                {cert.description && (
                  <p className="mt-2 text-xs text-slate-400">{cert.description}</p>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-electric-purple hover:text-cyan-300"
                  >
                    Verify <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="text-[11px] text-slate-600">No link</span>
                )}
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(cert)}
                    className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-electric-cyan/60 hover:text-electric-cyan"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(cert._id)}
                    className="rounded-lg border border-rose-500/35 p-1.5 text-rose-300 hover:bg-rose-500/15"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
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
        title={editing ? 'Edit Certification' : 'Add Certification'}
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
                placeholder="e.g. 2025 or May 2025"
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Credential ID</label>
              <input
                className="input-field"
                value={form.credentialId}
                onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Verification URL</label>
              <input
                className="input-field"
                placeholder="https://..."
                value={form.credentialUrl}
                onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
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
            <label className="mb-1 block text-xs font-medium text-slate-300">Skills (comma-separated)</label>
            <input
              className="input-field"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary py-2 text-xs">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary py-2 text-xs">
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editing ? 'Update' : 'Add Certification'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CertificationsTab;
