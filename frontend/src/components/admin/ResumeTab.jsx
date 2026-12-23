import { useState } from 'react';
import { Upload, FileText, Download, Eye, Trash2, CheckCircle2, Loader2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import {
  PUBLIC_RESUME_FILENAME,
  portfolioService,
} from '../../services/portfolioService';
import { formatDate, formatFileSize } from '../../utils/media';

const ResumeTab = ({ resumes = [], onRefresh, notify }) => {
  const [title, setTitle] = useState('Likhitha - AI & ML Engineer Resume');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      notify('error', 'Please select a PDF, DOC, or DOCX file first.');
      return;
    }
    setUploading(true);
    try {
      await adminService.uploadResume(file, title);
      notify('success', 'Resume uploaded and set as active!');
      setFile(null);
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Resume upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resume version?')) return;
    try {
      await adminService.deleteResume(id);
      notify('success', 'Resume deleted.');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to delete resume.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-white">Resume Management</h2>
        <p className="text-xs text-slate-400">
          Upload or replace your active resume. Visitors can download it immediately from the public
          website.
        </p>
      </div>

      <form onSubmit={handleUpload} className="gradient-border space-y-4 rounded-2xl p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Display Title</label>
            <input
              className="input-field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Resume File (PDF / DOC / DOCX)</label>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-electric-cyan/40 bg-navy-950/70 px-4 py-3 text-xs text-slate-200 hover:border-electric-cyan">
              <Upload className="h-4 w-4 text-electric-cyan" />
              <span className="truncate">{file ? file.name : 'Click to choose resume file (max 10 MB)'}</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>
        </div>
        <button type="submit" disabled={uploading || !file} className="btn-primary py-2.5 text-xs">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          {uploading ? 'Uploading...' : 'Upload & Publish Resume'}
        </button>
      </form>

      <div className="glass-panel rounded-2xl p-6">
        <h3 className="mb-4 font-display text-base font-semibold text-white">Uploaded Versions</h3>
        {resumes.length === 0 ? (
          <p className="text-xs text-slate-400">No resumes uploaded yet.</p>
        ) : (
          <div className="space-y-3">
            {resumes.map((r) => (
              <div
                key={r._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-navy-950/60 p-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric-cyan/15 text-electric-cyan">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white">{r.title}</p>
                      {r.isActive && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> Active
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                      {r.originalName} · {formatFileSize(r.fileSize)} · {r.downloadCount} downloads ·{' '}
                      {formatDate(r.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {r.isActive && (
                    <>
                      <a
                        href={portfolioService.getResumeViewUrl(r._id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary py-1.5 text-xs"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </a>
                      <a
                        href={portfolioService.getResumeDownloadUrl(r._id)}
                        download={PUBLIC_RESUME_FILENAME}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary py-1.5 text-xs"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </a>
                    </>
                  )}
                  <button
                    onClick={() => handleDelete(r._id)}
                    className="rounded-lg border border-rose-500/35 p-2 text-rose-300 hover:bg-rose-500/15"
                    aria-label="Delete resume"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeTab;
