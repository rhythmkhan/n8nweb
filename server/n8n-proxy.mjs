import express from 'express';

const app = express();
const port = Number(process.env.N8N_PROXY_PORT || 8787);

app.use(express.json({ limit: '1mb' }));
app.use((_, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'content-type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  next();
});

const normalizeBaseUrl = (value) => value.trim().replace(/\/+$/, '');

const toArray = (value) => {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object') {
    if (Array.isArray(value.data)) return value.data;
    if (Array.isArray(value.items)) return value.items;
  }
  return [];
};

app.options('/api/n8n-sync', (_, res) => {
  res.status(200).end();
});

app.post('/api/n8n-sync', async (req, res) => {
  try {
    const { baseUrl, apiKey } = req.body ?? {};
    if (!baseUrl || !apiKey) {
      return res.status(400).json({ error: 'Missing baseUrl or apiKey.' });
    }

    const normalizedBaseUrl = normalizeBaseUrl(baseUrl);

    const request = async (path) => {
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
    const workflows = toArray(workflowsData);
    const totalWorkflows = workflows.length;
    const activeWorkflows = workflows.filter((workflow) => workflow?.active).length;

    let totalRuntimeSec = null;
    let avgRuntimeSec = null;
    let warning = null;

    try {
      const executionsData = await request('/api/v1/executions?limit=50');
      const executions = toArray(executionsData);
      const durations = executions
        .map((item) => {
          if (!item?.startedAt || !item?.stoppedAt) return null;
          const start = new Date(item.startedAt).getTime();
          const stop = new Date(item.stoppedAt).getTime();
          if (!Number.isFinite(start) || !Number.isFinite(stop)) return null;
          return Math.max(0, (stop - start) / 1000);
        })
        .filter((value) => value !== null);

      if (durations.length) {
        totalRuntimeSec = durations.reduce((sum, value) => sum + value, 0);
        avgRuntimeSec = totalRuntimeSec / durations.length;
      }
    } catch (execError) {
      warning = execError instanceof Error ? execError.message : 'Execution sync failed.';
    }

    return res.json({
      stats: {
        totalWorkflows,
        activeWorkflows,
        totalRuntimeSec,
        avgRuntimeSec,
        lastSyncedAt: new Date().toISOString(),
      },
      warning,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    return res.status(500).json({ error: message });
  }
});

app.listen(port, () => {
  console.log(`n8n proxy listening on http://localhost:${port}`);
});
