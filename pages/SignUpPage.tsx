import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, CheckCircle, Lock, Mail, Sparkles, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

const benefits = ['Unlimited workflows', 'Templates and playbooks', 'Admin controls included'];

const inboxProviders: Record<string, string> = {
  'gmail.com': 'https://mail.google.com/',
  'googlemail.com': 'https://mail.google.com/',
  'outlook.com': 'https://outlook.live.com/mail/',
  'hotmail.com': 'https://outlook.live.com/mail/',
  'live.com': 'https://outlook.live.com/mail/',
  'msn.com': 'https://outlook.live.com/mail/',
  'yahoo.com': 'https://mail.yahoo.com/',
  'yahoo.co.uk': 'https://mail.yahoo.com/',
  'yahoo.in': 'https://mail.yahoo.com/',
  'icloud.com': 'https://www.icloud.com/mail',
  'me.com': 'https://www.icloud.com/mail',
  'mac.com': 'https://www.icloud.com/mail',
  'proton.me': 'https://mail.proton.me/',
  'protonmail.com': 'https://mail.proton.me/',
  'fastmail.com': 'https://www.fastmail.com/',
  'aol.com': 'https://mail.aol.com/',
  'zoho.com': 'https://mail.zoho.com/',
  'yandex.com': 'https://mail.yandex.com/',
  'yandex.ru': 'https://mail.yandex.com/',
  'gmx.com': 'https://www.gmx.com/',
  'gmx.net': 'https://www.gmx.net/',
  'tutanota.com': 'https://mail.tutanota.com/'
};

const getInboxUrl = (rawEmail: string) => {
  const domain = rawEmail.split('@')[1]?.toLowerCase();
  if (!domain) return null;
  return inboxProviders[domain] ?? null;
};

const SignUpPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isReady = Boolean(isSupabaseConfigured && supabase);
  const inboxUrl = getInboxUrl(email);
  const showInboxLink = Boolean(status && !error && inboxUrl);

  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('');
    setError('');

    if (!isReady || !supabase) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
      return;
    }

    setIsSubmitting(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName
        },
        emailRedirectTo: `${window.location.origin}/sign-in`
      }
    });

    if (signUpError) {
      setError(signUpError.message);
    } else {
      setStatus('Account created. Check inbox to verify.');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-28 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-6 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>

        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Get started</span>
            <BlurText
              text="Create your The N8N BD workspace."
              className="text-[36px] sm:text-[48px] lg:text-[60px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Set up your account in minutes and start automating people operations right away.
            </p>
            <div className="grid gap-2 text-sm text-text-secondary">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-accent-violet" />
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-text-primary">Create account</h2>
                <p className="text-sm text-text-secondary mt-2">
                  Start with a free trial. No credit card required.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                <Sparkles size={12} className="text-accent-violet" />
                Free trial
              </div>
            </div>
            <form className="mt-6 space-y-4" onSubmit={handleSignUp}>
              <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                Full name
                <div className="relative mt-2">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Alex Johnson"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    className="w-full rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 pl-11 text-sm text-text-primary shadow-sm transition-colors placeholder:text-gray-400 focus:border-accent-violet/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-violet/30"
                  />
                </div>
              </label>
              <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                Work email
                <div className="relative mt-2">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
                  <input
                    type="email"
                    placeholder="alex@company.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 pl-11 text-sm text-text-primary shadow-sm transition-colors placeholder:text-gray-400 focus:border-accent-violet/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-violet/30"
                  />
                </div>
              </label>
              <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                Password
                <div className="relative mt-2">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
                  <input
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 pl-11 text-sm text-text-primary shadow-sm transition-colors placeholder:text-gray-400 focus:border-accent-violet/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-violet/30"
                  />
                </div>
              </label>
              <button
                type="submit"
                disabled={!isReady || isSubmitting}
                className="w-full rounded-full bg-gradient-to-r from-accent-violet to-[#8B6EFF] text-white font-semibold text-sm sm:text-base py-3 shadow-sm hover:shadow-glow transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Creating account...' : 'Start free trial'}
              </button>
            </form>
            {(status || error) && (
              <div className="mt-4 rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm">
                    {error ? (
                      <AlertTriangle size={14} className="text-[#C2410C]" />
                    ) : (
                      <CheckCircle size={14} className="text-accent-violet" />
                    )}
                  </span>
                  <span className={error ? 'text-[#C2410C]' : 'text-text-secondary'}>{error || status}</span>
                </div>
                {showInboxLink && inboxUrl && (
                  <a
                    href={inboxUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-100 bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-text-primary shadow-sm hover:shadow-md hover:bg-gray-50 transition-all"
                  >
                    Inbox
                    <ArrowRight size={14} />
                  </a>
                )}
              </div>
            )}
            <div className="mt-6 text-xs text-text-secondary leading-relaxed">
              By continuing, you agree to our <Link to="/terms" className="text-text-primary hover:text-accent-violet">Terms</Link>.
            </div>
            <div className="mt-6 flex items-center justify-between text-sm text-text-secondary border-t border-gray-100 pt-4">
              <span>Already have an account?</span>
              <Link to="/sign-in" className="text-text-primary hover:text-accent-violet transition-colors font-semibold">
                Sign in
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-[#F9F9F9] rounded-[36px] border border-border px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
              <Sparkles size={16} className="text-accent-violet" />
              Getting started
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary">Prefer a guided onboarding?</h3>
            <p className="text-sm md:text-base text-text-secondary max-w-xl">
              Our team can help set up your first workflows and integrations.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors">
            Request onboarding
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default SignUpPage;
