import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  Trophy,
  Mail,
  FileText,
  UserCircle2,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const navItems = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', icon: Cpu },
  { to: '/admin/experience', label: 'Experience', icon: Briefcase },
  { to: '/admin/education', label: 'Education', icon: GraduationCap },
  { to: '/admin/certifications', label: 'Certifications', icon: Award },
  { to: '/admin/achievements', label: 'Achievements', icon: Trophy },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
  { to: '/admin/resume', label: 'Resume', icon: FileText },
  { to: '/admin/profile', label: 'Profile & Photo', icon: UserCircle2 },
];

const AdminLayout = ({ title, subtitle, actions, children }) => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.info('Logged out securely.');
    navigate('/admin/login');
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-5">
        <Link to="/admin" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric-cyan via-electric-blue to-electric-purple p-[1px]">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-obsidian">
              <Sparkles className="h-4 w-4 text-electric-cyan" />
            </div>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-white">Likhitha CMS</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-electric-purple">
              Admin Console
            </p>
          </div>
        </Link>
        <button
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1 text-slate-400 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'border border-electric-cyan/30 bg-gradient-to-r from-electric-cyan/15 to-electric-purple/15 text-white shadow-[0_0_20px_-10px_rgba(34,211,238,0.5)]'
                  : 'border border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-800/80 p-4">
        <div className="mb-3 rounded-xl border border-slate-800 bg-navy-950/70 px-3.5 py-2.5">
          <p className="truncate text-xs font-semibold text-white">{admin?.name || 'Admin'}</p>
          <p className="truncate font-mono text-[10px] text-slate-400">{admin?.email}</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-navy-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-electric-cyan/50 hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5 text-electric-cyan" />
            View Live Portfolio
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-obsidian text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-800/80 bg-navy-950/90 backdrop-blur-xl lg:block">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
          />
          <aside className="absolute inset-y-0 left-0 w-72 border-r border-slate-800 bg-navy-950">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 bg-obsidian/80 px-5 py-4 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-800 bg-navy-900 p-2 text-slate-300 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-xl font-bold text-white sm:text-2xl">{title}</h1>
              {subtitle && <p className="text-xs text-slate-400 sm:text-sm">{subtitle}</p>}
            </div>
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
        </header>

        <main className="aurora-bg flex-1 p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
