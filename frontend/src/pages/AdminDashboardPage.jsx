import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  Trophy,
  UserCircle,
  FileText,
  MessageSquare,
  LogOut,
  ExternalLink,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/adminService';
import { portfolioService } from '../services/portfolioService';
import LoadingState from '../components/common/LoadingState';
import OverviewTab from '../components/admin/OverviewTab';
import ProjectsTab from '../components/admin/ProjectsTab';
import SkillsTab from '../components/admin/SkillsTab';
import ExperienceTab from '../components/admin/ExperienceTab';
import EducationTab from '../components/admin/EducationTab';
import CertificationsTab from '../components/admin/CertificationsTab';
import AchievementsTab from '../components/admin/AchievementsTab';
import ProfileTab from '../components/admin/ProfileTab';
import ResumeTab from '../components/admin/ResumeTab';
import MessagesTab from '../components/admin/MessagesTab';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'profile', label: 'Profile & Photo', icon: UserCircle },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
];

const AdminDashboardPage = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const [state, setState] = useState({
    analytics: null,
    profile: null,
    projects: [],
    skills: [],
    experience: [],
    education: [],
    certifications: [],
    achievements: [],
    resumes: [],
    messages: [],
  });

  const notify = useCallback((type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const refreshAll = useCallback(async () => {
    try {
      const [analytics, overview, messagesRes, resumes] = await Promise.all([
        adminService.getAnalytics(),
        portfolioService.getOverview(),
        adminService.getMessages('all'),
        adminService.getAllResumes(),
      ]);

      setState({
        analytics,
        profile: overview.profile,
        projects: overview.projects || [],
        skills: overview.skills || [],
        experience: overview.experience || [],
        education: overview.education || [],
        certifications: overview.certifications || [],
        achievements: overview.achievements || [],
        resumes: resumes || [],
        messages: messagesRes.data || [],
      });
    } catch (err) {
      notify('error', err.message || 'Failed to sync dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]');
    const createdMeta = !robotsMeta;
    const prevContent = robotsMeta?.getAttribute('content') || '';

    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (createdMeta) {
        robotsMeta.remove();
      } else {
        robotsMeta.setAttribute('content', prevContent);
      }
    };
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const unreadCount = state.analytics?.counts?.unreadMessages || 0;

  return (
    <div className="aurora-bg flex min-h-screen text-slate-100">
      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-obsidian/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-800/80 bg-navy-950/95 backdrop-blur-xl transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-5">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric-cyan via-electric-blue to-electric-purple font-display text-sm font-bold text-white shadow-glow">
              L
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">Portfolio Admin</p>
              <p className="font-mono text-[10px] text-electric-cyan">Control Center</p>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="text-slate-400 lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-electric-cyan/20 to-electric-purple/20 text-white border border-electric-cyan/30'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-100 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className={`h-4 w-4 ${active ? 'text-electric-cyan' : ''}`} />
                  {tab.label}
                </span>
                {tab.id === 'messages' && unreadCount > 0 && (
                  <span className="rounded-full bg-electric-cyan px-1.5 py-0.5 font-mono text-[10px] font-bold text-obsidian">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-800/80 p-4 space-y-2">
          <div className="rounded-xl border border-slate-800 bg-navy-900/60 px-3 py-2.5">
            <p className="truncate text-xs font-semibold text-white">{admin?.name || 'Admin'}</p>
            <p className="truncate font-mono text-[10px] text-slate-400">{admin?.email}</p>
          </div>
          <Link
            to="/"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 bg-navy-900/50 py-2 text-xs text-slate-300 transition hover:border-electric-cyan/40 hover:text-electric-cyan"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Site
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-obsidian/80 px-5 py-4 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-300 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold capitalize text-white">
                {TABS.find((t) => t.id === activeTab)?.label || 'Dashboard'}
              </h1>
              <p className="hidden text-[11px] text-slate-400 sm:block">
                Connected directly to MongoDB &amp; Express REST API
              </p>
            </div>
          </div>

          <button
            onClick={refreshAll}
            className="btn-secondary py-2 text-xs"
          >
            Refresh Data
          </button>
        </header>

        <main className="flex-1 px-5 py-7 sm:px-8">
          {toast && (
            <div
              className={`fixed bottom-6 right-6 z-[90] flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-xl ${
                toast.type === 'success'
                  ? 'border-emerald-500/40 bg-emerald-950/90 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-950/90 text-rose-200'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <AlertCircle className="h-4 w-4 text-rose-400" />
              )}
              <span>{toast.text}</span>
            </div>
          )}

          {loading ? (
            <LoadingState label="Syncing Dashboard Analytics..." />
          ) : (
            <>
              {activeTab === 'overview' && (
                <OverviewTab analytics={state.analytics} onNavigate={setActiveTab} />
              )}
              {activeTab === 'projects' && (
                <ProjectsTab projects={state.projects} onRefresh={refreshAll} notify={notify} />
              )}
              {activeTab === 'skills' && (
                <SkillsTab skills={state.skills} onRefresh={refreshAll} notify={notify} />
              )}
              {activeTab === 'experience' && (
                <ExperienceTab
                  experience={state.experience}
                  onRefresh={refreshAll}
                  notify={notify}
                />
              )}
              {activeTab === 'education' && (
                <EducationTab education={state.education} onRefresh={refreshAll} notify={notify} />
              )}
              {activeTab === 'certifications' && (
                <CertificationsTab
                  certifications={state.certifications}
                  onRefresh={refreshAll}
                  notify={notify}
                />
              )}
              {activeTab === 'achievements' && (
                <AchievementsTab
                  achievements={state.achievements}
                  onRefresh={refreshAll}
                  notify={notify}
                />
              )}
              {activeTab === 'profile' && (
                <ProfileTab profile={state.profile} onRefresh={refreshAll} notify={notify} />
              )}
              {activeTab === 'resume' && (
                <ResumeTab resumes={state.resumes} onRefresh={refreshAll} notify={notify} />
              )}
              {activeTab === 'messages' && (
                <MessagesTab messages={state.messages} onRefresh={refreshAll} notify={notify} />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
