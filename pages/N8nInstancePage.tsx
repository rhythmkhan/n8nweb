import React, { useEffect, useRef, useState } from 'react';
import BlurText from '../components/BlurText';

type N8nIntegrationState = {
  config: { baseUrl: string; apiKey: string; username?: string; password?: string } | null;
  stats: {
    totalWorkflows: number | null;
    activeWorkflows: number | null;
    totalRuntimeSec: number | null;
    avgRuntimeSec: number | null;
    lastSyncedAt: string | null;
  } | null;
  saving: boolean;
  syncing: boolean;
  error: string | null;
  hasConfig: boolean;
  isSupabaseReady: boolean;
  saveConfig: (config: { baseUrl: string; apiKey: string }) => Promise<boolean>;
  sync: (override?: { baseUrl: string; apiKey: string }) => Promise<void>;
};

const N8nInstancePage: React.FC<{ integration: N8nIntegrationState }> = ({ integration }) => {
  const { config, stats, saving, syncing, error, hasConfig, saveConfig, sync, isSupabaseReady } = integration;
  const [formBaseUrl, setFormBaseUrl] = useState('');
  const [formApiKey, setFormApiKey] = useState('');
  const [formError, setFormError] = useState('');
  const [successNotice, setSuccessNotice] = useState('');
  const [copiedKey, setCopiedKey] = useState<'domain' | 'username' | 'apiKey' | 'password' | null>(null);
  const [copyNotice, setCopyNotice] = useState('');
  const copyTimeoutRef = useRef<number | null>(null);
  const successTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (config) {
      setFormBaseUrl(config.baseUrl);
      setFormApiKey(config.apiKey);
      return;
    }
  }, [config]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      if (successTimeoutRef.current) {
        window.clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async (value: string, key: 'domain' | 'username' | 'apiKey' | 'password') => {
    if (!value) return;
    if (copyTimeoutRef.current) {
      window.clearTimeout(copyTimeoutRef.current);
    }

    try {
      await navigator.clipboard?.writeText(value);
      setCopiedKey(key);
      setCopyNotice('Copied to clipboard');
    } catch {
      setCopyNotice('Copy failed');
    }

    copyTimeoutRef.current = window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
      setCopyNotice('');
    }, 1800);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const baseUrl = formBaseUrl.trim();
    if (!baseUrl) {
      setFormError('Your instance URL has not been provisioned yet.');
      return;
    }
    setFormError('');
    const success = await saveConfig({ baseUrl, apiKey: formApiKey });
    if (success) {
      sync({ baseUrl, apiKey: formApiKey });
      setSuccessNotice('API key connected successfully.');
      if (successTimeoutRef.current) {
        window.clearTimeout(successTimeoutRef.current);
      }
      successTimeoutRef.current = window.setTimeout(() => {
        setSuccessNotice('');
      }, 2500);
    }
  };

  const resolvedBaseUrl = formBaseUrl.trim();
  const storedBaseUrl = config?.baseUrl ?? '';
  const storedApiKey = config?.apiKey ?? '';
  const storedUsername = config?.username ?? '';
  const storedPassword = config?.password ?? '';
  const lastSyncedLabel = stats?.lastSyncedAt ? new Date(stats.lastSyncedAt).toLocaleString() : 'Not synced';
  const statusLabel = syncing ? 'Syncing' : hasConfig ? 'Connected' : 'Not connected';

  return (
    <div className="flex min-h-[100dvh] flex-col px-4 pb-20 pt-6 sm:px-6 md:pb-24">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Instance</p>
          <BlurText
            text="n8n instance"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            View your instance details, credentials, and provisioning status in one place.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[28px] border border-border/80 bg-white/90 p-6 shadow-soft sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-text-primary">Connect your n8n instance</h2>
              <p className="text-sm text-text-secondary">
                Your URL, username, and password are provisioned by admin. Add your API key to fetch live details.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="submit"
                disabled={!isSupabaseReady || saving || !resolvedBaseUrl || !formApiKey.trim()}
                className="rounded-full bg-accent-violet px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Saving...' : hasConfig ? 'Save & sync' : 'Connect API key'}
              </button>
              <button
                type="button"
                onClick={() => sync()}
                disabled={!hasConfig || syncing}
                className="rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-text-primary transition hover:bg-[#F3F1FF] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {syncing ? 'Syncing...' : 'Sync'}
              </button>
              <span className="rounded-full bg-[#F3F1FF] px-3 py-2 text-xs font-semibold text-text-primary">
                {statusLabel}
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 md:items-start">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
              <div className="flex items-center h-8 leading-none">Instance URL (provided by admin)</div>
              <input
                type="url"
                placeholder="Provisioning pending"
                value={formBaseUrl}
                readOnly
                className="mt-2 h-12 w-full cursor-not-allowed rounded-xl border border-border bg-gray-50 px-4 py-3 text-sm text-text-secondary shadow-sm"
              />
            </label>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
              <div className="flex items-center justify-between gap-3 h-8 leading-none">
                <span>API key</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(formApiKey, 'apiKey')}
                    className="rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-text-secondary transition hover:bg-[#F3F1FF]"
                  >
                    Copy
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormApiKey('')}
                    className="rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-text-secondary transition hover:bg-[#F3F1FF]"
                  >
                    Replace
                  </button>
                </div>
              </div>
              <input
                type="password"
                placeholder="Paste your n8n API key"
                value={formApiKey}
                onChange={(event) => setFormApiKey(event.target.value)}
                className="mt-2 h-12 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-text-primary shadow-sm focus:outline-none focus:ring-2 focus:ring-accent-violet/30"
              />
            </label>
          </div>

          {!isSupabaseReady ? (
            <div className="mt-4 rounded-2xl border border-border bg-[#F3F1FF] px-4 py-3 text-xs text-text-secondary">
              Supabase is not configured. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to save the API key.
            </div>
          ) : null}
          {formError ? (
            <div className="mt-4 rounded-2xl border border-border bg-[#FFF7ED] px-4 py-3 text-xs text-[#C2410C]">
              {formError}
            </div>
          ) : null}
          {error ? (
            <div className="mt-4 rounded-2xl border border-border bg-[#FFF7ED] px-4 py-3 text-xs text-[#C2410C]">
              {error}
            </div>
          ) : null}
        </form>

        <div className="rounded-[28px] border border-border/80 bg-white/90 p-6 shadow-soft sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#6A46FF]/10 text-[#6A46FF]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M12 10v6M12 7h.01"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-text-primary sm:text-xl">Service overview</h2>
                <p className="text-sm text-text-secondary">Quick summary of your running n8n instance.</p>
              </div>
            </div>
            <div className="text-xs font-semibold text-text-secondary">Last sync: {lastSyncedLabel}</div>
          </div>

          <div className="mt-8 divide-y divide-border text-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div className="text-text-secondary">Domain</div>
              <div className="flex items-center gap-3 text-text-primary">
                <span className="font-medium">{storedBaseUrl || 'Not connected'}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(storedBaseUrl, 'domain')}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                    copiedKey === 'domain'
                      ? 'border-accent-violet bg-[#F3F1FF] text-accent-violet hover:bg-[#EDE9FF]'
                      : 'border-border bg-white text-text-secondary hover:bg-gray-50'
                  }`}
                  aria-label="Copy domain"
                >
                  {copiedKey === 'domain' ? (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path
                        d="M9 9h9v11H9zM6 5h9v3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div className="text-text-secondary">Username</div>
              <div className="flex items-center gap-3 text-text-primary">
                <span className="font-medium">{storedUsername || '—'}</span>
                <button
                  type="button"
                  disabled={!storedUsername}
                  onClick={() => handleCopy(storedUsername, 'username')}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                    copiedKey === 'username'
                      ? 'border-accent-violet bg-[#F3F1FF] text-accent-violet hover:bg-[#EDE9FF]'
                      : 'border-border bg-white text-text-secondary hover:bg-gray-50'
                  } ${storedUsername ? 'hover:-translate-y-0.5 hover:shadow-sm' : 'opacity-50 cursor-not-allowed'}`}
                  aria-label="Copy username"
                >
                  {copiedKey === 'username' ? (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path
                        d="M9 9h9v11H9zM6 5h9v3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div className="text-text-secondary">API key</div>
              <div className="flex items-center gap-3 text-text-primary">
                <span className="font-medium">{storedApiKey ? '••••••••' : '—'}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(storedApiKey, 'apiKey')}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                    copiedKey === 'apiKey'
                      ? 'border-accent-violet bg-[#F3F1FF] text-accent-violet hover:bg-[#EDE9FF]'
                      : 'border-border bg-white text-text-secondary hover:bg-gray-50'
                  }`}
                  aria-label="Copy API key"
                >
                  {copiedKey === 'apiKey' ? (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path
                        d="M9 9h9v11H9zM6 5h9v3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div className="text-text-secondary">Password</div>
              <div className="flex items-center gap-3 text-text-primary">
                <span className="font-medium">{storedPassword ? '••••••••' : '—'}</span>
                <button
                  type="button"
                  disabled={!storedPassword}
                  onClick={() => handleCopy(storedPassword, 'password')}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                    copiedKey === 'password'
                      ? 'border-accent-violet bg-[#F3F1FF] text-accent-violet hover:bg-[#EDE9FF]'
                      : 'border-border bg-white text-text-secondary hover:bg-gray-50'
                  } ${storedPassword ? 'hover:-translate-y-0.5 hover:shadow-sm' : 'opacity-50 cursor-not-allowed'}`}
                  aria-label="Copy password"
                >
                  {copiedKey === 'password' ? (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path
                        d="M9 9h9v11H9zM6 5h9v3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {copyNotice ? (
            <div className="mt-4 flex justify-end">
              <span className="rounded-full bg-[#F3F1FF] px-3 py-1 text-xs font-semibold text-accent-violet">
                {copyNotice}
              </span>
            </div>
          ) : null}

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-[#F3F1FF] p-4 text-xs text-text-secondary">
            <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent-violet" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M12 10v6M12 7h.01"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Your n8n API key is used to fetch workflow details and is stored in Supabase.
          </div>
        </div>
      </div>

      {successNotice ? (
        <div className="fixed bottom-6 right-6 z-50 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg">
          {successNotice}
        </div>
      ) : null}
    </div>
  );
};

export default N8nInstancePage;
