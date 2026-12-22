import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Lock,
  Mail,
  User,
  KeyRound,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/adminService';

const AdminLoginPage = () => {
  const { isAuthenticated, login, setupAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from?.pathname || '/admin';

  const [checkingStatus, setCheckingStatus] = useState(true);
  const [hasAdmin, setHasAdmin] = useState(true);
  const [setupRequiresKey, setSetupRequiresKey] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectPath, { replace: true });
      return;
    }

    const fetchStatus = async () => {
      try {
        const res = await adminService.getSetupStatus();
        setHasAdmin(res.hasAdmin);
        setSetupRequiresKey(res.setupRequiresKey);
      } catch (err) {
        setError(err.message || 'Could not reach the authentication API.');
      } finally {
        setCheckingStatus(false);
      }
    };

    fetchStatus();
  }, [isAuthenticated, navigate, redirectPath]);

  const onSubmit = async (values) => {
    setError('');
    try {
      if (!hasAdmin) {
        await setupAdmin(values);
      } else {
        await login({ email: values.email, password: values.password });
      }
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    }
  };

  return (
    <div className="aurora-bg relative flex min-h-screen items-center justify-center px-5 py-16">
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-60" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-md"
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-electric-cyan"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Portfolio
        </Link>

        <div className="gradient-border rounded-3xl p-8">
          <div className="mb-7 flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-cyan/20 via-electric-blue/20 to-electric-purple/25 text-electric-cyan shadow-glow">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold text-white">
              {checkingStatus
                ? 'Checking Access...'
                : hasAdmin
                ? 'Admin Sign In'
                : 'Initial Admin Setup'}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {hasAdmin
                ? 'Sign in with your administrator credentials to manage portfolio content.'
                : 'No administrator exists yet. Create your secure one-time admin account below.'}
            </p>
          </div>

          {!checkingStatus && !hasAdmin && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-electric-cyan/30 bg-electric-cyan/10 p-3.5 text-[11px] leading-relaxed text-cyan-200">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-electric-cyan" />
              <span>
                One-time setup disables itself automatically once your admin account is saved. No
                default password is ever hardcoded.
              </span>
            </div>
          )}

          {checkingStatus ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-electric-cyan" />
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              {!hasAdmin && (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300" htmlFor="name">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      id="name"
                      type="text"
                      placeholder="Likhitha"
                      className="input-field pl-10"
                      {...register('name', {
                        required: 'Name is required.',
                        minLength: { value: 2, message: 'At least 2 characters required.' },
                      })}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>
                  )}
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="admin@yourdomain.com"
                    className="input-field pl-10"
                    {...register('email', {
                      required: 'Email is required.',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address.',
                      },
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    id="password"
                    type="password"
                    autoComplete={hasAdmin ? 'current-password' : 'new-password'}
                    placeholder={hasAdmin ? 'Enter password' : 'Min 8 chars, Aa1'}
                    className="input-field pl-10"
                    {...register('password', {
                      required: 'Password is required.',
                      ...(!hasAdmin
                        ? {
                            minLength: { value: 8, message: 'Minimum 8 characters required.' },
                            pattern: {
                              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                              message: 'Include uppercase, lowercase, and a number.',
                            },
                          }
                        : {}),
                    })}
                  />
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-rose-400">{errors.password.message}</p>
                )}
              </div>

              {!hasAdmin && setupRequiresKey && (
                <div>
                  <label
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                    htmlFor="setupKey"
                  >
                    Setup Secret Key
                  </label>
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      id="setupKey"
                      type="password"
                      placeholder="Matches ADMIN_SETUP_SECRET in .env"
                      className="input-field pl-10"
                      {...register('setupKey', { required: 'Setup key is required.' })}
                    />
                  </div>
                  {errors.setupKey && (
                    <p className="mt-1 text-xs text-rose-400">{errors.setupKey.message}</p>
                  )}
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" disabled={isSubmitting} className="btn-primary mt-2 w-full py-3.5">
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {hasAdmin ? 'Signing In...' : 'Creating Admin...'}
                  </>
                ) : hasAdmin ? (
                  'Sign In to Dashboard'
                ) : (
                  'Create Secure Admin Account'
                )}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLoginPage;
