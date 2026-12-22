import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban,
  Mail,
  Eye,
  Download,
  Cpu,
  Award,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  RefreshCw,
} from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import ErrorState from '../../components/common/ErrorState';
import { adminService } from '../../services/adminService';
import { formatDateTime } from '../../utils/formatters';

const StatCard = ({ label, value, sub, icon: Icon, accent = 'cyan' }) => {
  const accentStyles = {
    cyan: 'border-electric-cyan/25 bg-electric-cyan/10 text-electric-cyan',
    purple: 'border-electric-purple/25 bg-electric-purple/10 text-electric-purple',
    blue: 'border-electric-blue/25 bg-electric-blue/10 text-electric-blue',
    emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
  };

  return (
    <div className="glass-panel-hover rounded-2xl p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold text-white">{value}</p>
          {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accentStyles[accent]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};

const AdminOverviewPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAnalytics = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await adminService.getAnalytics();
      setAnalytics(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch dashboard analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const ov = analytics?.overview || {};
  const charts = analytics?.charts || {};
  const recentMessages = analytics?.recentMessages || [];

  return (
    <AdminLayout
      title="Dashboard Overview"
      subtitle="Live MongoDB portfolio metrics, recent inquiries, and system health."
      actions={
        <button onClick={loadAnalytics} className="btn-secondary px-4 py-2 text-xs">
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      }
    >
      {error ? (
        <ErrorState title="Analytics Unavailable" message={error} onRetry={loadAnalytics} />
      ) : loading && !analytics ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass-panel h-32 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {/* KPIs */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total Projects"
              value={ov.totalProjects ?? 0}
              sub={`${ov.featuredProjects ?? 0} featured`}
              icon={FolderKanban}
              accent="cyan"
            />
            <StatCard
              label="Total Messages"
              value={ov.totalMessages ?? 0}
              sub={`${ov.unreadMessages ?? 0} unread`}
              icon={Mail}
              accent="purple"
            />
            <StatCard
              label="Project Views"
              value={ov.totalProjectViews ?? 0}
              sub="Across all case studies"
              icon={Eye}
              accent="blue"
            />
            <StatCard
              label="Resume Downloads"
              value={ov.resumeDownloads ?? 0}
              sub={analytics?.activeResume ? 'Active PDF ready' : 'No active resume'}
              icon={Download}
              accent="emerald"
            />
          </div>

          {/* Secondary Counts */}
          <div className="grid gap-4 sm:grid-cols-3">
            <Link
              to="/admin/skills"
              className="glass-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-3">
                <Cpu className="h-5 w-5 text-electric-cyan" />
                <div>
                  <p className="text-xs text-slate-400">Skills Listed</p>
                  <p className="font-display text-xl font-bold text-white">{ov.totalSkills ?? 0}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-500" />
            </Link>
            <Link
              to="/admin/certifications"
              className="glass-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-electric-purple" />
                <div>
                  <p className="text-xs text-slate-400">Certifications</p>
                  <p className="font-display text-xl font-bold text-white">
                    {ov.totalCertifications ?? 0}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-500" />
            </Link>
            <div className="glass-panel flex items-center justify-between rounded-2xl p-5">
              <div className="flex items-center gap-3">
                {analytics?.system?.smtpConfigured ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                )}
                <div>
                  <p className="text-xs text-slate-400">Nodemailer SMTP</p>
                  <p className="text-sm font-semibold text-white">
                    {analytics?.system?.smtpConfigured ? 'Configured' : 'Not Configured'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Analytics Bars + Recent Messages */}
          <div className="grid gap-6 xl:grid-cols-12">
            <div className="space-y-6 xl:col-span-5">
              <section className="glass-panel rounded-2xl p-6">
                <h2 className="font-display text-base font-bold text-white">
                  Projects by Category
                </h2>
                <div className="mt-5 space-y-3.5">
                  {(charts.projectsByCategory || []).length === 0 ? (
                    <p className="text-xs text-slate-500">No project data yet.</p>
                  ) : (
                    charts.projectsByCategory.map((item) => {
                      const pct = ov.totalProjects
                        ? Math.round((item.count / ov.totalProjects) * 100)
                        : 0;
                      return (
                        <div key={item.category}>
                          <div className="mb-1 flex justify-between text-xs">
                            <span className="text-slate-300">{item.category}</span>
                            <span className="font-mono text-electric-cyan">{item.count}</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-electric-cyan to-electric-purple"
                              style={{ width: `${Math.max(pct, 8)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </section>

              <section className="glass-panel rounded-2xl p-6">
                <h2 className="font-display text-base font-bold text-white">
                  Skills Strength by Domain
                </h2>
                <div className="mt-5 space-y-3.5">
                  {(charts.skillsByCategory || []).length === 0 ? (
                    <p className="text-xs text-slate-500">No skill data yet.</p>
                  ) : (
                    charts.skillsByCategory.map((item) => (
                      <div key={item.category}>
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="text-slate-300">{item.category}</span>
                          <span className="font-mono text-electric-purple">
                            {item.avgProficiency}% avg ({item.count})
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-electric-blue to-electric-purple"
                            style={{ width: `${item.avgProficiency}%` }}
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>

            <section className="glass-panel flex flex-col rounded-2xl p-6 xl:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-white">
                  Recent Contact Messages
                </h2>
                <Link
                  to="/admin/messages"
                  className="text-xs font-medium text-electric-cyan hover:underline"
                >
                  Open Inbox &rarr;
                </Link>
              </div>

              <div className="mt-5 flex-1 space-y-3">
                {recentMessages.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-800 py-12 text-center text-sm text-slate-500">
                    No messages received yet.
                  </div>
                ) : (
                  recentMessages.map((msg) => (
                    <div
                      key={msg._id}
                      className={`rounded-xl border p-4 transition ${
                        msg.isRead
                          ? 'border-slate-800/80 bg-navy-950/50'
                          : 'border-electric-cyan/35 bg-electric-cyan/5'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {!msg.isRead && (
                            <span className="h-2 w-2 rounded-full bg-electric-cyan shadow-[0_0_8px_#22d3ee]" />
                          )}
                          <p className="text-sm font-semibold text-white">{msg.fullName}</p>
                          <span className="font-mono text-[11px] text-slate-400">
                            &lt;{msg.email}&gt;
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-slate-500">
                          {formatDateTime(msg.createdAt)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-electric-cyan">{msg.subject}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-400">{msg.message}</p>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminOverviewPage;
