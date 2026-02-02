import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isReady = Boolean(isSupabaseConfigured && supabase);

  const handleReset = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('');
    setError('');

    if (!isReady || !supabase) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
      return;
    }

    setIsSubmitting(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/sign-in`
    });

    if (resetError) {
      setError(resetError.message);
    } else {
      setStatus('Reset link sent. Check your email.');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-20 md:pt-28 md:pb-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 left-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 right-10 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(243,192,74,0.2),transparent_70%)]" />
        </div>

        <div className="mx-auto max-w-4xl grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Account recovery</span>
            <BlurText
              text="Reset your password in minutes."
              className="text-[34px] sm:text-[46px] lg:text-[58px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Enter your work email and we will send a secure reset link.
            </p>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Mail size={16} className="text-accent-violet" />
              Reset links expire in 60 minutes for security.
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h2 className="text-xl font-bold text-text-primary">Forgot password</h2>
            <p className="text-sm text-text-secondary mt-2">
              We will email you a secure reset link.
            </p>
            <form className="mt-6 space-y-4" onSubmit={handleReset}>
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Work email
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                />
              </label>
              <button
                type="submit"
                disabled={!isReady || isSubmitting}
                className="w-full rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base py-3 hover:shadow-glow transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send reset link'}
              </button>
            </form>
            {(status || error) && (
              <div className="mt-4 rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm">
                <span className={error ? 'text-[#C2410C]' : 'text-text-secondary'}>{error || status}</span>
              </div>
            )}
            <div className="mt-6 flex items-center justify-between text-sm text-text-secondary">
              <span>Remember your password?</span>
              <Link to="/sign-in" className="text-text-primary hover:text-accent-violet transition-colors font-semibold">
                Back to sign in
              </Link>
            </div>
            <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors">
              Contact support
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ForgotPasswordPage;
