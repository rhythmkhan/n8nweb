import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const TABLE_NAME = 'n8n_instances';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const jsonHeaders = {
  ...corsHeaders,
  'Content-Type': 'application/json',
};

const normalizeBaseUrl = (value: string) => value.trim().replace(/\/+$/, '');

const toArray = (value: unknown) => {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object') {
    const record = value as { data?: unknown; items?: unknown };
    if (Array.isArray(record.data)) return record.data;
    if (Array.isArray(record.items)) return record.items;
  }
  return [];
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY');
    if (!supabaseUrl || !supabaseAnonKey) {
      return new Response(JSON.stringify({ error: 'Supabase environment variables are missing.' }), {
        status: 500,
        headers: jsonHeaders,
      });
    }

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Missing auth token.' }), {
        status: 401,
        headers: jsonHeaders,
      });
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const body = await req.json().catch(() => ({}));
    const override = body?.override ?? null;

    let baseUrl = override?.baseUrl ?? '';
    let apiKey = override?.apiKey ?? '';

    if (!baseUrl || !apiKey) {
      const { data, error } = await supabase.from(TABLE_NAME).select('base_url, api_key').maybeSingle();
      if (error) {
        return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: jsonHeaders });
      }
      baseUrl = data?.base_url ?? '';
      apiKey = data?.api_key ?? '';
    }

    if (!baseUrl || !apiKey) {
      return new Response(JSON.stringify({ error: 'n8n instance is not connected.' }), {
        status: 400,
        headers: jsonHeaders,
      });
    }

    const normalizedBaseUrl = normalizeBaseUrl(baseUrl);

    const request = async (path: string) => {
      const response = await fetch(`${normalizedBaseUrl}${path}`, {
        headers: {
          'X-N8N-API-KEY': apiKey,
          Accept: 'application/json',
        },
      });
      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `n8n request failed: ${response.status}`);
      }
      return response.json();
    };

    const workflowsData = await request('/api/v1/workflows');
    const workflows = toArray(workflowsData) as Array<{ active?: boolean }>;
    const totalWorkflows = workflows.length;
    const activeWorkflows = workflows.filter((workflow) => workflow.active).length;

    let totalRuntimeSec: number | null = null;
    let avgRuntimeSec: number | null = null;
    let warning: string | null = null;

    try {
      const executionsData = await request('/api/v1/executions?limit=50');
      const executions = toArray(executionsData) as Array<{ startedAt?: string; stoppedAt?: string }>;
      const durations = executions
        .map((item) => {
          if (!item.startedAt || !item.stoppedAt) return null;
          const start = new Date(item.startedAt).getTime();
          const stop = new Date(item.stoppedAt).getTime();
          if (!Number.isFinite(start) || !Number.isFinite(stop)) return null;
          return Math.max(0, (stop - start) / 1000);
        })
        .filter((value): value is number => value !== null);

      if (durations.length) {
        totalRuntimeSec = durations.reduce((sum, value) => sum + value, 0);
        avgRuntimeSec = totalRuntimeSec / durations.length;
      }
    } catch (execError) {
      warning = execError instanceof Error ? execError.message : 'Execution sync failed.';
    }

    return new Response(
      JSON.stringify({
        stats: {
          totalWorkflows,
          activeWorkflows,
          totalRuntimeSec,
          avgRuntimeSec,
          lastSyncedAt: new Date().toISOString(),
        },
        warning,
      }),
      { headers: jsonHeaders }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    return new Response(JSON.stringify({ error: message }), { status: 500, headers: jsonHeaders });
  }
});
