import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import BlurText from '../components/BlurText';
import { useAuth } from '../components/AuthContext';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

type ProviderIdentity = {
  id: string;
  provider: string;
};

const ProfileSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email?.split('@')[0] ||
    'User';
  const username =
    (user?.user_metadata?.user_name as string | undefined) ||
    (user?.user_metadata?.username as string | undefined) ||
    user?.email?.split('@')[0] ||
    'user';
  const avatarUrl =
    (user?.user_metadata?.avatar_url as string | undefined) ||
    (user?.user_metadata?.picture as string | undefined) ||
    null;
  const email = user?.email ?? 'Not set';
  const phone = user?.phone ?? 'Not set';
  const createdAt = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      })
    : '—';
  const isReady = Boolean(isSupabaseConfigured && supabase);
  const [actionStatus, setActionStatus] = useState('');
  const [actionError, setActionError] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [identities, setIdentities] = useState<ProviderIdentity[]>([]);
  const [identitiesLoading, setIdentitiesLoading] = useState(false);

  const profileFields = [
    { label: 'Full name', value: displayName },
    { label: 'Username', value: `@${username}` },
    { label: 'Email', value: email },
    { label: 'Phone', value: phone },
  ];

  const accountFields = [
    { label: 'Role', value: 'Member' },
    { label: 'Plan', value: 'Starter' },
    { label: 'Status', value: 'Active' },
    { label: 'Member since', value: createdAt },
  ];

  useEffect(() => {
    if (!isReady || !supabase) return;
    setIdentitiesLoading(true);
    supabase.auth
      .getUserIdentities()
      .then(({ data, error }) => {
        if (error) {
          setActionError(error.message);
          return;
        }
        setIdentities(
          (data?.identities || []).map((identity) => ({
            id: identity.id,
            provider: identity.provider,
          }))
        );
      })
      .finally(() => setIdentitiesLoading(false));
  }, [isReady]);

  const connectedProviders = useMemo(() => {
    const set = new Set<string>();
    identities.forEach((identity) => set.add(identity.provider));
    return set;
  }, [identities]);

  const resetActionState = () => {
    setActionStatus('');
    setActionError('');
  };

  const handlePasswordReset = async () => {
    resetActionState();
    if (!isReady || !supabase) {
      setActionError('Supabase is not configured.');
      return;
    }
    if (!user?.email) {
      setActionError('Email address not found for this account.');
      return;
    }
    setActionLoading('password');
    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: `${window.location.origin}/sign-in`,
    });
    if (error) {
      setActionError(error.message);
    } else {
      setActionStatus('Password reset email sent.');
    }
    setActionLoading(null);
  };

  const handlePasskeyEnroll = async () => {
    resetActionState();
    if (!isReady || !supabase) {
      setActionError('Supabase is not configured.');
      return;
    }
    setActionLoading('passkey');
    const { error } = await supabase.auth.mfa.webauthn.register({
      friendlyName: `${displayName} passkey`,
    });
    if (error) {
      setActionError(error.message);
    } else {
      setActionStatus('Passkey enrolled successfully.');
    }
    setActionLoading(null);
  };

  const handleSsoConfigure = () => {
    resetActionState();
    navigate('/dashboard/settings');
    setActionStatus('Open settings to configure SSO.');
  };

  const handlePreferenceAction = (label: string) => {
    resetActionState();
    setActionStatus(`${label} updates are coming soon.`);
  };

  const handleEditProfile = () => {
    handlePreferenceAction('Profile');
  };

  const handleManageAccount = () => {
    resetActionState();
    navigate('/dashboard/settings');
    setActionStatus('Open settings to manage your account.');
  };

  const handleConnectApp = async (provider: string) => {
    resetActionState();
    if (!isReady || !supabase) {
      setActionError('Supabase is not configured.');
      return;
    }
    setActionLoading(`connect-${provider}`);
    const { error } = await supabase.auth.linkIdentity({
      provider: provider as 'google' | 'github' | 'facebook',
      options: {
        redirectTo: `${window.location.origin}/dashboard/profile`,
      },
    });
    if (error) {
      setActionError(error.message);
      setActionLoading(null);
    } else {
      setActionStatus(`Redirecting to connect ${provider}.`);
    }
  };

  const handleDisconnectApp = async (provider: string) => {
    resetActionState();
    if (!isReady || !supabase) {
      setActionError('Supabase is not configured.');
      return;
    }
    const identity = identities.find((item) => item.provider === provider);
    if (!identity) {
      setActionError(`${provider} is not connected.`);
      return;
    }
    setActionLoading(`disconnect-${provider}`);
    const { error } = await supabase.auth.unlinkIdentity(identity as never);
    if (error) {
      setActionError(error.message);
    } else {
      setActionStatus(`${provider} disconnected.`);
      setIdentities((prev) => prev.filter((item) => item.id !== identity.id));
    }
    setActionLoading(null);
  };

  const securityItems = [
    {
      title: 'Password',
      detail: 'Send a secure reset email to update your password.',
      action: 'Update',
      onAction: handlePasswordReset,
      key: 'password',
    },
    {
      title: 'Passkey',
      detail: 'Use a passkey for faster sign-in.',
      action: 'Enroll',
      onAction: handlePasskeyEnroll,
      key: 'passkey',
    },
    {
      title: 'Single sign-on',
      detail: 'Connect your company SSO provider.',
      action: 'Configure',
      onAction: handleSsoConfigure,
      key: 'sso',
    },
  ];

  const preferenceItems = [
    { title: 'Timezone', detail: 'Asia/Dhaka (GMT+6).', action: 'Change' },
    { title: 'Language', detail: 'English (Bangladesh).', action: 'Change' },
    { title: 'Notifications', detail: 'Product updates, security alerts.', action: 'Manage' },
  ];

  const connectedApps = [
    { title: 'Google', provider: 'google' },
    { title: 'GitHub', provider: 'github' },
    { title: 'Facebook', provider: 'facebook' },
  ];

  return (
    <div className="min-h-[70vh] px-4 pb-12 pt-10 sm:px-6 md:pb-14 md:pt-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Account</p>
          <BlurText
            text="Profile settings"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            Update your personal details, account preferences, and security settings.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <motion.article
            className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 overflow-hidden rounded-full bg-gray-100">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={`${displayName} avatar`} className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full w-full place-items-center text-sm font-semibold text-text-secondary">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div>
                <div className="text-lg font-semibold text-text-primary">{displayName}</div>
                <div className="text-sm text-text-secondary">@{username}</div>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {profileFields.map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">{item.label}</span>
                  <span className="font-medium text-text-primary">{item.value}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleEditProfile}
              className="mt-5 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-text-primary transition hover:bg-[#F3F1FF]"
            >
              Edit profile
            </button>
          </motion.article>

          <motion.article
            className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.05 }}
          >
            <h2 className="text-lg font-semibold text-text-primary">Account overview</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Keep track of your role, plan, and membership details.
            </p>
            <div className="mt-5 space-y-3">
              {accountFields.map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">{item.label}</span>
                  <span className="font-medium text-text-primary">{item.value}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleManageAccount}
              className="mt-5 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-text-primary transition hover:bg-[#F3F1FF]"
            >
              Manage account
            </button>
          </motion.article>
        </div>

        {(actionStatus || actionError) && (
          <div className="rounded-2xl border border-border bg-white/85 px-4 py-3 text-sm text-text-secondary shadow-sm backdrop-blur">
            <span className={actionError ? 'text-[#C2410C]' : 'text-text-secondary'}>
              {actionError || actionStatus}
            </span>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: 'Security', items: securityItems, variant: 'security' as const },
            { title: 'Preferences', items: preferenceItems, variant: 'preferences' as const },
            { title: 'Connected apps', items: connectedApps, variant: 'apps' as const },
          ].map((group) => (
            <motion.article
              key={group.title}
              className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <h2 className="text-lg font-semibold text-text-primary">{group.title}</h2>
              <div className="mt-4 space-y-4">
                {group.variant === 'apps'
                  ? connectedApps.map((item) => {
                      const connected = connectedProviders.has(item.provider);
                      return (
                        <div key={item.title} className="space-y-1">
                          <div className="text-sm font-medium text-text-primary">{item.title}</div>
                          <div className="text-xs text-text-secondary">
                            {connected ? 'Connected' : 'Not connected'}
                            {identitiesLoading ? ' • Checking' : ''}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              connected
                                ? handleDisconnectApp(item.provider)
                                : handleConnectApp(item.provider)
                            }
                            disabled={Boolean(actionLoading)}
                            className="mt-2 rounded-full border border-border bg-white px-3 py-1.5 text-[11px] font-semibold text-text-primary transition hover:bg-[#F3F1FF] disabled:opacity-60"
                          >
                            {connected ? 'Disconnect' : 'Connect'}
                          </button>
                        </div>
                      );
                    })
                  : group.variant === 'security'
                  ? securityItems.map((item) => (
                      <div key={item.title} className="space-y-1">
                        <div className="text-sm font-medium text-text-primary">{item.title}</div>
                        <div className="text-xs text-text-secondary">{item.detail}</div>
                        <button
                          type="button"
                          onClick={item.onAction}
                          disabled={Boolean(actionLoading)}
                          className="mt-2 rounded-full border border-border bg-white px-3 py-1.5 text-[11px] font-semibold text-text-primary transition hover:bg-[#F3F1FF] disabled:opacity-60"
                        >
                          {actionLoading === item.key ? 'Working...' : item.action}
                        </button>
                      </div>
                    ))
                  : preferenceItems.map((item) => (
                      <div key={item.title} className="space-y-1">
                        <div className="text-sm font-medium text-text-primary">{item.title}</div>
                        <div className="text-xs text-text-secondary">{item.detail}</div>
                        <button
                          type="button"
                          onClick={() => handlePreferenceAction(item.title)}
                          className="mt-2 rounded-full border border-border bg-white px-3 py-1.5 text-[11px] font-semibold text-text-primary transition hover:bg-[#F3F1FF]"
                        >
                          {item.action}
                        </button>
                      </div>
                    ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileSettingsPage;
