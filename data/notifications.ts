export type NotificationItem = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  time: string;
};

export const notificationsSeed: NotificationItem[] = [
  {
    id: 'workflow-paused',
    title: 'Workflow paused',
    summary: 'Review the “Payroll sync” workflow to resume automation.',
    detail: 'Payroll sync requires approval to resume automation.',
    time: '2m ago',
  },
  {
    id: 'new-template',
    title: 'New template available',
    summary: 'Try the “Slack approvals” n8n template for faster requests.',
    detail: 'Slack approvals template is ready to duplicate.',
    time: '1h ago',
  },
  {
    id: 'usage-threshold',
    title: 'Usage threshold',
    summary: 'Monthly run limit is at 82% of capacity.',
    detail: 'Monthly run limit is at 82% of capacity.',
    time: 'Yesterday',
  },
];
