import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

const TABLE_NAME = 'n8n_instances';

type N8nConfig = {
  baseUrl: string;
  apiKey: string;
  username?: string;
  password?: string;
};

export type N8nStats = {
  totalWorkflows: number | null;
  activeWorkflows: number | null;
  totalRuntimeSec: number | null;
  avgRuntimeSec: number | null;
  lastSyncedAt: string | null;
};

const normalizeBaseUrl = (value: string) => value.trim().replace(/\/+$/, '');

export const useN8nIntegration = () => {
  const { user } = useAuth();
  const [config, setConfig] = useState<N8nConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<N8nStats | null>(null);

  const hasConfig = Boolean(config?.baseUrl && config?.apiKey);
  const isSupabaseReady = Boolean(isSupabaseConfigured && supabase);

  const loadConfig = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    if (!isSupabaseReady || !supabase) {
      setError('Supabase is not configured.');
      setLoading(false);
      return;
    }

    setLoading(true);
    const { data, error: fetchError } = await supabase
      .from(TABLE_NAME)
      .select('base_url, api_key, username, password')
      .eq('user_id', user.id)
      .maybeSingle();

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setConfig(
        data
          ? {
              baseUrl: data.base_url ?? '',
              apiKey: data.api_key ?? '',
              username: data.username ?? '',
              password: data.password ?? '',
            }
          : null
      );
      setError(null);
    }
    setLoading(false);
  }, [isSupabaseReady, user]);

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  const saveConfig = useCallback(
    async (nextConfig: N8nConfig) => {
      if (!user) {
        setError('You must be signed in to save the API key.');
        return false;
      }
      if (!isSupabaseReady || !supabase) {
        setError('Supabase is not configured.');
        return false;
      }

      const normalized = {
        baseUrl: normalizeBaseUrl(nextConfig.baseUrl || config?.baseUrl || ''),
        apiKey: nextConfig.apiKey.trim(),
      };

      if (!normalized.baseUrl) {
        setError('Your instance URL has not been provisioned yet.');
        return false;
      }

      setSaving(true);
      const { error: saveError } = await supabase.from(TABLE_NAME).upsert(
        {
          user_id: user.id,
          base_url: normalized.baseUrl,
          api_key: normalized.apiKey,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      );
      setSaving(false);

      if (saveError) {
        setError(saveError.message);
        return false;
      }

      setConfig({
        baseUrl: normalized.baseUrl,
        apiKey: normalized.apiKey,
        username: config?.username ?? '',
        password: config?.password ?? '',
      });
      setError(null);
      return true;
    },
    [config, isSupabaseReady, user]
  );

  const sync = useCallback(
    async (override?: N8nConfig) => {
      const target = override ?? config;
      if (!target?.baseUrl || !target?.apiKey) {
        setStats(null);
        return;
      }

      setSyncing(true);
      setError(null);

      const proxyUrl = import.meta.env.VITE_N8N_PROXY_URL || '/api/n8n-sync';

      try {
        const response = await fetch(proxyUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            baseUrl: normalizeBaseUrl(target.baseUrl),
            apiKey: target.apiKey,
          }),
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          setError(data?.error || `Proxy request failed: ${response.status}`);
          setStats(null);
          return;
        }

        if (data?.error) {
          setError(data.error);
          setStats(null);
          return;
        }

        if (data?.warning) {
          setError(data.warning);
        }

        if (data?.stats) {
          setStats(data.stats as N8nStats);
        } else {
          setStats(null);
        }
      } catch (syncError) {
        const message = syncError instanceof Error ? syncError.message : 'Sync failed.';
        setError(message);
        setStats(null);
      } finally {
        setSyncing(false);
      }
    },
    [config]
  );

  useEffect(() => {
    if (hasConfig) {
      sync();
    }
  }, [hasConfig, sync]);

  return useMemo(
    () => ({
      config,
      stats,
      loading,
      saving,
      syncing,
      error,
      hasConfig,
      isSupabaseReady,
      saveConfig,
      sync,
    }),
    [config, error, hasConfig, isSupabaseReady, loading, saveConfig, saving, stats, sync, syncing]
  );
};
