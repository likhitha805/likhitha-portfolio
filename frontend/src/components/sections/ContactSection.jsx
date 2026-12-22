import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  MapPin,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { portfolioService } from '../../services/portfolioService';

const ContactSection = ({ profile }) => {
  const [status, setStatus] = useState({ type: null, message: '' });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values) => {
    setStatus({ type: null, message: '' });
    try {
      const response = await portfolioService.submitContact(values);
      setStatus({
        type: 'success',
        message: response.message || 'Your message was sent successfully!',
      });
      reset();
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Failed to send your message. Please try again.',
      });
    }
  };

  const socials = profile?.socials || {};

  return (
    <section id="contact" className="relative py-6 sm:py-8">
      <div className="pointer-events-none absolute -right-28 bottom-10 h-96 w-96 rounded-full bg-electric-cyan/12 blur-[130px]" />

      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let&apos;s Build Something"
          highlight="Intelligent Together"
          subtitle="Open to AI/ML internships, full-time graduate roles, research collaborations, and full-stack product conversations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-white">Start a Conversation</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Every submission is validated on both client and server, persisted securely in
                MongoDB, and triggers an email notification when SMTP is configured.
              </p>

              <div className="mt-8 space-y-4">
                {(profile?.email || socials.email) && (
                  <div className="flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-navy-950/60 p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-cyan/15 text-electric-cyan">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile?.email || socials.email}`}
                        className="block truncate text-sm font-medium text-white hover:text-electric-cyan"
                      >
                        {profile?.email || socials.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-navy-950/60 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-purple/15 text-electric-purple">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="text-sm font-medium text-white">{profile?.location || 'India'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-800/80 pt-6">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Connect Online
              </p>
              <div className="flex items-center gap-3">
                {socials.github && (
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-navy-900/70 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-electric-cyan/50 hover:text-electric-cyan"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
                {socials.linkedin && (
                  <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-navy-900/70 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-electric-blue/50 hover:text-electric-blue"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {/* Hidden anti-spam honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-medium text-slate-300" htmlFor="fullName">
                    Full Name <span className="text-electric-cyan">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your name"
                    className="input-field"
                    {...register('fullName', {
                      required: 'Full name is required.',
                      minLength: { value: 2, message: 'Enter at least 2 characters.' },
                      maxLength: { value: 100, message: 'Name is too long.' },
                    })}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-slate-300" htmlFor="email">
                    Email Address <span className="text-electric-cyan">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    className="input-field"
                    {...register('email', {
                      required: 'Email address is required.',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address.',
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-slate-300" htmlFor="subject">
                  Subject <span className="text-electric-cyan">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Collaboration, AI/ML Role, Research Question..."
                  className="input-field"
                  {...register('subject', {
                    required: 'Subject is required.',
                    minLength: { value: 3, message: 'Subject must be at least 3 characters.' },
                    maxLength: { value: 180, message: 'Subject is too long.' },
                  })}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-slate-300" htmlFor="message">
                  Message <span className="text-electric-cyan">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Share a bit about your opportunity, idea, or question..."
                  className="input-field resize-none"
                  {...register('message', {
                    required: 'Please write a message.',
                    minLength: { value: 10, message: 'Message must be at least 10 characters.' },
                    maxLength: { value: 4000, message: 'Message exceeds maximum length.' },
                  })}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message.message}</p>
                )}
              </div>

              {status.type && (
                <div
                  className={`flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3.5 sm:w-auto sm:px-8">
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
