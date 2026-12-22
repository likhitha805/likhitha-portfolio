import { useState } from 'react';
import { Mail, MailOpen, Trash2, CheckCircle2, Archive, Clock } from 'lucide-react';
import EmptyState from '../common/EmptyState';
import { adminService } from '../../services/adminService';
import { formatDate } from '../../utils/media';

const MessagesTab = ({ messages = [], onRefresh, notify }) => {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? messages : messages.filter((m) => m.status === filter);

  const handleStatus = async (id, status) => {
    try {
      await adminService.updateMessageStatus(id, status);
      notify('success', `Message marked as ${status}.`);
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message permanently?')) return;
    try {
      await adminService.deleteMessage(id);
      notify('success', 'Message deleted.');
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Failed to delete message.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Contact Messages</h2>
          <p className="text-xs text-slate-400">
            Review, mark as read, archive, or delete submissions saved in MongoDB
          </p>
        </div>
        <div className="flex gap-2">
          {['all', 'unread', 'read', 'archived'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition ${
                filter === status
                  ? 'bg-gradient-to-r from-electric-cyan to-electric-purple text-white'
                  : 'border border-slate-800 bg-navy-900 text-slate-400 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No messages in this view"
          description="Incoming contact form submissions will appear here immediately."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((msg) => (
            <div
              key={msg._id}
              className={`glass-panel rounded-2xl p-6 ${
                msg.status === 'unread' ? 'border-electric-cyan/40' : ''
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    {msg.status === 'unread' ? (
                      <Mail className="h-4 w-4 text-electric-cyan" />
                    ) : (
                      <MailOpen className="h-4 w-4 text-slate-500" />
                    )}
                    <h3 className="font-display text-base font-semibold text-white">
                      {msg.subject}
                    </h3>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                        msg.status === 'unread'
                          ? 'bg-electric-cyan/15 text-electric-cyan'
                          : msg.status === 'archived'
                          ? 'bg-slate-800 text-slate-400'
                          : 'bg-emerald-500/15 text-emerald-300'
                      }`}
                    >
                      {msg.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    <span className="font-medium text-white">{msg.fullName}</span> ·{' '}
                    <a href={`mailto:${msg.email}`} className="text-electric-cyan hover:underline">
                      {msg.email}
                    </a>
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                  <Clock className="h-3 w-3" />
                  {formatDate(msg.createdAt)}
                </span>
              </div>

              <div className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-800/80 bg-navy-950/70 p-4 text-sm leading-relaxed text-slate-200">
                {msg.message}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[10px] text-slate-500">
                  Email notification: {msg.emailSent ? 'Sent via SMTP' : 'Saved to DB only'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {msg.status !== 'read' && (
                    <button
                      onClick={() => handleStatus(msg._id, 'read')}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300 hover:bg-emerald-500/20"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mark Read
                    </button>
                  )}
                  {msg.status !== 'archived' && (
                    <button
                      onClick={() => handleStatus(msg._id, 'archived')}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-navy-900 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
                    >
                      <Archive className="h-3.5 w-3.5" />
                      Archive
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesTab;
