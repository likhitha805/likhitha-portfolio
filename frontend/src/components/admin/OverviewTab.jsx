import {
  FolderKanban,
  MessageSquare,
  Cpu,
  Award,
  Download,
  MailOpen,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { formatDate } from '../../utils/media';

const OverviewTab = ({ analytics, onNavigate }) => {
  const counts = analytics?.counts || {};
  const recentMessages = analytics?.recentMessages || [];
  const projectsByCategory = analytics?.projectsByCategory || [];
  const skillsByCategory = analytics?.skillsByCategory || [];

  const statCards = [
    {
      label: 'Total Projects',
      value: counts.projects ?? 0,
      sub: `${counts.featuredProjects ?? 0} featured`,
      icon: FolderKanban,
      accent: 'text-electric-cyan bg-electric-cyan/15 border-electric-cyan/25',
      tab: 'projects',
    },
    {
      label: 'Total Messages',
      value: counts.messages ?? 0,
      sub: `${counts.unreadMessages ?? 0} unread`,
      icon: MessageSquare,
      accent: 'text-electric-purple bg-electric-purple/15 border-electric-purple/25',
      tab: 'messages',
    },
    {
      label: 'Technical Skills',
      value: counts.skills ?? 0,
      sub: `${skillsByCategory.length} categories`,
      icon: Cpu,
      accent: 'text-electric-blue bg-electric-blue/15 border-electric-blue/25',
      tab: 'skills',
    },
    {
      label: 'Resume Downloads',
      value: counts.resumeDownloads ?? 0,
      sub: analytics?.activeResume ? 'Active resume live' : 'Upload needed',
      icon: Download,
      accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/25',
      tab: 'resume',
    },
  ];

  const maxProj = Math.max(1, ...projectsByCategory.map((p) => p.count));

  return (
    <div className="space-y-8">
      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              onClick={() => onNavigate(card.tab)}
              className="glass-panel-hover flex flex-col items-start rounded-2xl p-6 text-left"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${card.accent}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-5 font-display text-3xl font-bold text-white">{card.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-300">{card.label}</p>
              <p className="mt-2 font-mono text-[11px] text-slate-500">{card.sub}</p>
            </button>
          );
        })}
      </div>

      {/* Secondary Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Messages */}
        <div className="glass-panel rounded-2xl p-6 lg:col-span-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Recent Contact Messages
              </h3>
              <p className="text-xs text-slate-400">Latest submissions stored in MongoDB</p>
            </div>
            <button
              onClick={() => onNavigate('messages')}
              className="inline-flex items-center gap-1 text-xs font-medium text-electric-cyan hover:text-white"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {recentMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 py-10 text-center">
              <MailOpen className="h-7 w-7 text-slate-600" />
              <p className="mt-2 text-xs text-slate-400">No messages received yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg._id}
                  onClick={() => onNavigate('messages')}
                  className="cursor-pointer rounded-xl border border-slate-800/80 bg-navy-950/60 p-4 transition hover:border-electric-cyan/35"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {msg.status === 'unread' && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-electric-cyan" />
                      )}
                      <p className="truncate text-sm font-semibold text-white">{msg.subject}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-slate-500">
                      <Clock className="h-3 w-3" />
                      {formatDate(msg.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-electric-cyan">
                    {msg.fullName} · <span className="text-slate-400">{msg.email}</span>
                  </p>
                  <p className="mt-1.5 line-clamp-1 text-xs text-slate-400">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Portfolio Analytics Breakdown */}
        <div className="space-y-6 lg:col-span-5">
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="font-display text-base font-semibold text-white">
              Projects by Category
            </h3>
            <div className="mt-4 space-y-3">
              {projectsByCategory.length === 0 ? (
                <p className="text-xs text-slate-500">No project categories yet.</p>
              ) : (
                projectsByCategory.map((item) => (
                  <div key={item.category}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-slate-300">{item.category}</span>
                      <span className="font-mono text-electric-cyan">{item.count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                      <div
                        style={{ width: `${(item.count / maxProj) * 100}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-electric-cyan to-electric-purple"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-white">Content Summary</h3>
              <Award className="h-4 w-4 text-electric-purple" />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-slate-800 bg-navy-950/70 p-3">
                <p className="font-display text-xl font-bold text-white">{counts.experience ?? 0}</p>
                <p className="mt-0.5 text-[10px] text-slate-400">Experience</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-navy-950/70 p-3">
                <p className="font-display text-xl font-bold text-white">{counts.certifications ?? 0}</p>
                <p className="mt-0.5 text-[10px] text-slate-400">Certs</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-navy-950/70 p-3">
                <p className="font-display text-xl font-bold text-white">{counts.achievements ?? 0}</p>
                <p className="mt-0.5 text-[10px] text-slate-400">Awards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;
