import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Zap
} from 'lucide-react';
import BlurText from '../components/BlurText';
import { useAuth } from '../components/AuthContext';

const kpiCards = [
  {
    title: 'Active workflows',
    value: '24',
    change: '+6',
    caption: 'since last week',
    Icon: Zap,
    iconClass: 'text-accent-violet',
    badgeClass: 'bg-accent-violet/10'
  },
  {
    title: 'Approvals queue',
    value: '7',
    change: '2 due today',
    caption: 'pending reviews',
    Icon: CheckCircle2,
    iconClass: 'text-accent-cyan',
    badgeClass: 'bg-accent-cyan/10'
  },
  {
    title: 'Automation uptime',
    value: '99.2%',
    change: '+0.4%',
    caption: 'last 30 days',
    Icon: ShieldCheck,
    iconClass: 'text-accent-amber',
    badgeClass: 'bg-accent-amber/10'
  },
  {
    title: 'Time saved',
    value: '148 hrs',
    change: '+12 hrs',
    caption: 'this month',
    Icon: Clock3,
    iconClass: 'text-accent-coral',
    badgeClass: 'bg-accent-coral/10'
  }
];

const glanceRows = [
  { label: 'People ops health', value: 'Strong', detail: '95% on-track' },
  { label: 'New hires onboarding', value: '8', detail: '2 starting today' },
  { label: 'Pending escalations', value: '1', detail: 'SLA within 4 hrs' }
];

const quickStats = [
  { value: '42', label: 'Teams' },
  { value: '3.6k', label: 'Employees' },
  { value: '12', label: 'Regions' }
];

const performanceData = [48, 62, 54, 78, 70, 86, 64, 74];

const activityFeed = [
  {
    title: 'Onboarding flow published',
    detail: 'Engineering · 8 hires',
    time: '12m ago',
    tag: 'Live',
    iconClass: 'text-accent-violet',
    badgeClass: 'bg-accent-violet/10'
  },
  {
    title: 'Payroll approvals completed',
    detail: 'Finance · 6 approvals',
    time: '1h ago',
    tag: 'Closed',
    iconClass: 'text-accent-cyan',
    badgeClass: 'bg-accent-cyan/10'
  },
  {
    title: 'Policy update shared',
    detail: 'People Ops · Global PTO',
    time: '3h ago',
    tag: 'Sent',
    iconClass: 'text-accent-amber',
    badgeClass: 'bg-accent-amber/10'
  },
  {
    title: 'Engagement survey launched',
    detail: 'All hands · 2,941 recipients',
    time: 'Yesterday',
    tag: 'Active',
    iconClass: 'text-accent-coral',
    badgeClass: 'bg-accent-coral/10'
  }
];

const tasks = [
  { title: 'Review EMEA onboarding queue', meta: 'Due today', priority: 'High' },
  { title: 'Finalize Q4 headcount plan', meta: 'Due tomorrow', priority: 'Medium' },
  { title: 'Approve security policy refresh', meta: 'Due Friday', priority: 'Medium' },
  { title: 'Schedule manager training', meta: 'Next week', priority: 'Low' }
];

const integrations = [
  { name: 'Slack', status: 'Connected', detail: '99.9% uptime', dotClass: 'bg-emerald-400' },
  { name: 'Greenhouse', status: 'Syncing', detail: 'Last sync 2m ago', dotClass: 'bg-accent-amber' },
  { name: 'Jira', status: 'Healthy', detail: 'No delays detected', dotClass: 'bg-accent-cyan' },
  { name: 'Okta', status: 'Verified', detail: 'SSO active', dotClass: 'bg-accent-violet' }
];

const pulseData = [36, 52, 48, 60, 44, 66, 58];

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const emailHandle = user?.email ? user.email.split('@')[0] : null;
  const rawName = (user?.user_metadata?.full_name as string | undefined) || emailHandle || 'there';
  const firstName = rawName.split(' ')[0];

  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-6 pt-28 pb-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 left-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute top-10 right-10 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>

        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">
              Workspace dashboard
            </span>
            <BlurText
              text={`Welcome back, ${firstName}.`}
              className="text-[36px] sm:text-[48px] lg:text-[58px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Your people ops engine is running smoothly. Keep an eye on approvals, automation health,
              and team momentum from a single view.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all">
                Create workflow
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                Invite teammates
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors inline-flex items-center gap-2">
                <UserPlus size={16} className="text-accent-violet" />
                Assign roles
              </button>
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-text-secondary font-semibold">
              Today at a glance
              <Sparkles size={16} className="text-accent-violet" />
            </div>
            <div className="mt-6 space-y-4">
              {glanceRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between bg-[#F9F9F9] rounded-2xl px-4 py-3 border border-gray-100"
                >
                  <div>
                    <div className="text-sm font-semibold text-text-primary">{row.label}</div>
                    <div className="text-xs text-text-secondary">{row.detail}</div>
                  </div>
                  <span className="text-xs font-semibold text-text-primary uppercase tracking-[0.2em]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {quickStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white px-3 py-4">
                  <div className="text-lg font-bold text-text-primary">{stat.value}</div>
                  <div className="text-[11px] text-text-secondary uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-10 md:pb-12">
        <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {kpiCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[28px] border border-border p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm text-text-secondary font-semibold uppercase tracking-wide">
                    {card.title}
                  </div>
                  <div className="text-2xl font-bold text-text-primary mt-2">{card.value}</div>
                </div>
                <div className={`w-11 h-11 rounded-2xl ${card.badgeClass} flex items-center justify-center`}>
                  <card.Icon size={18} className={card.iconClass} />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-text-secondary">
                <span>{card.caption}</span>
                <span className="text-text-primary font-semibold inline-flex items-center gap-1">
                  {card.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            <div className="bg-white rounded-[28px] border border-border p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-text-primary">Workflow performance</div>
                  <div className="text-xs text-text-secondary">Last 8 days</div>
                </div>
                <div className="text-xs font-semibold text-accent-violet inline-flex items-center gap-1">
                  +12%
                  <ArrowUpRight size={14} />
                </div>
              </div>
              <div className="mt-6 flex items-end gap-2 h-32">
                {performanceData.map((value, index) => (
                  <div
                    key={`performance-${index}`}
                    className="flex-1 h-full rounded-full bg-accent-violet/10 flex items-end"
                  >
                    <motion.div
                      className="w-full rounded-full bg-accent-violet"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.05 }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-text-secondary">
                <span>Automation success rate</span>
                <span className="text-text-primary font-semibold">99.2%</span>
              </div>
            </div>

            <div className="bg-white rounded-[28px] border border-border p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-text-primary">Recent activity</div>
                  <div className="text-xs text-text-secondary">Latest workspace events</div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
                  Live
                </span>
              </div>
              <div className="mt-6 space-y-4">
                {activityFeed.map((activity) => (
                  <div
                    key={activity.title}
                    className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-3"
                  >
                    <div className={`w-10 h-10 rounded-2xl ${activity.badgeClass} flex items-center justify-center`}>
                      <Activity size={18} className={activity.iconClass} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-text-primary">{activity.title}</div>
                      <div className="text-xs text-text-secondary">{activity.detail}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold text-text-primary">{activity.time}</div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-text-secondary">
                        {activity.tag}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-[28px] border border-border p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-text-primary">Upcoming tasks</div>
                  <div className="text-xs text-text-secondary">Prioritized for today</div>
                </div>
                <CalendarCheck size={16} className="text-accent-violet" />
              </div>
              <div className="mt-6 space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.title}
                    className="rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-text-primary">{task.title}</div>
                        <div className="text-xs text-text-secondary">{task.meta}</div>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-text-secondary">
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] bg-gradient-to-br from-accent-violet to-[#8B6EFF] text-white p-6 shadow-soft">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/70 font-semibold">
                Team pulse
                <Sparkles size={16} />
              </div>
              <div className="mt-5 text-3xl font-bold">88%</div>
              <p className="text-sm text-white/80 mt-2">
                Engagement is steady across 4 regions with stronger onboarding momentum.
              </p>
              <div className="mt-6 flex items-end gap-2 h-20">
                {pulseData.map((value, index) => (
                  <motion.div
                    key={`pulse-${index}`}
                    className="flex-1 rounded-full bg-white/70"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                  />
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-white/70">
                <span>Weekly sentiment</span>
                <span className="font-semibold text-white">+6 pts</span>
              </div>
            </div>

            <div className="bg-white rounded-[28px] border border-border p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-text-primary">Integration health</div>
                  <div className="text-xs text-text-secondary">Live sync status</div>
                </div>
                <div className="text-xs font-semibold text-text-secondary uppercase tracking-[0.2em]">
                  Stable
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {integrations.map((integration) => (
                  <div
                    key={integration.name}
                    className="flex items-center justify-between rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2.5 h-2.5 rounded-full ${integration.dotClass}`} />
                      <div>
                        <div className="text-sm font-semibold text-text-primary">{integration.name}</div>
                        <div className="text-xs text-text-secondary">{integration.detail}</div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-text-primary">{integration.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
