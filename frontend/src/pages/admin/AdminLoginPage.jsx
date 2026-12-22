import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Mail, Loader2, ArrowLeft, Sparkles, KeyRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { adminService } from '../../services/adminService';

const AdminLoginPage = () => {
  const { login, setupAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const [setupStatus, setSetupStatus] = useState({ hasAdmin: true, setupRequiresKey: false });
  const [authError, setAuthError] = useState('');

  const from = location.state?.from?.pathname || '/admin';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  useEffect(() => {
    adminService
      .getSetupStatus()
      .then((res) => setSetupStatus(res))
      .catch(() => {
        // Backend may be offline; error will show on login attempt
      });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (values) => {
    setAuthError('');
    try {
      if (!setupStatus.hasAdmin) {
        await setupAdmin(values);
        toast.success('Initial admin account created and signed in!');
      } else {
        await login({ email: values.email, password: values.password });
        toast.success('Welcome back to the Admin Console.');
      }
      navigate(from, { replace: true });
    } catch (err) {
      setAuthError(err.message || 'Authentication failed.');
    }
  };

  const isSetupMode = !setupStatus.hasAdmin;

  return (
    <div className="aurora-bg grid-overlay relative flex min-h-screen items-center justify-center px-5 py-16">
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-electric-purple/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-electric-cyan/15 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-md"
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Public Portfolio
        </Link>

        <div className="gradient-border rounded-3xl p-8 shadow-glow">
          <div className="mb-7 flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-cyan/20 via-electric-blue/20 to-electric-purple/25 text-electric-cyan">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-white">
              {isSetupMode ? 'Initial Admin Setup' : 'Admin Console Sign In'}
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {isSetupMode
                ? 'Create the first administrator account for this portfolio.'
                : 'Protected JWT-authenticated access for managing portfolio content, resume, and inbox.'}
            </p>
          </div>

          {isSetupMode && (
            <div className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
              <p className="font-semibold">No admin account exists yet.</p>
              <p className="mt-1 opacity-90">
                Initial setup is available once. Choose a strong password
                {setupStatus.setupRequiresKey ? ' and provide the configured setup key' : ''}.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {isSetupMode && setupStatus.setupRequiresKey && (
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Admin Name
                </label>
                <div className="relative">
                  <Sparkles className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Likhitha"
                    className="input-field pl-10"
                    {...register('name', { required: 'Name is required.' })}
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="admin@yourdomain.com"
                  className="input-field pl-10"
                  {...register('email', { required: 'Email is required.' })}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  autoComplete={isSetupMode ? 'new-password' : 'current-password'}
                  placeholder="Enter your password"
                  className="input-field pl-10"
                  {...register('password', {
                    required: 'Password is required.',
                    ...(isSetupMode
                      ? { minLength: { value: 10, message: 'Minimum 10 characters.' } }
                      : {}),
                  })}
                />
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-400">{errors.password.message}</p>
              )}
            </div>

            {isSetupMode && (
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Setup Secret Key
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="password"
                    placeholder="ADMIN_SETUP_SECRET from backend .env"
                    className="input-field pl-10"
                    {...register('setupKey', { required: 'Setup secret is required.' })}
                  />
                </div>
              </div>
            )}

            {authError && (
              <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-200">
                {authError}
              </div>
            )}

            <button type="submit" disabled={isSubmitting} className="btn-primary mt-2 w-full py-3">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isSetupMode ? 'Creating Account...' : 'Authenticating...'}
                </>
              ) : isSetupMode ? (
                'Create Admin & Continue'
              ) : (
                'Sign In Securely'
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLoginPage;
