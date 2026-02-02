import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../components/AuthContext';
import { useN8nIntegration } from '../components/useN8nIntegration';
import { notificationsSeed, type NotificationItem } from '../data/notifications';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import CoursePage from './CoursePage';
import TemplatesPage from './TemplatesPage';
import N8nInstancePage from './N8nInstancePage';
import ShopPage from './ShopPage';
import ReferEarnPage from './ReferEarnPage';
import ProgressionReportsPage from './ProgressionReportsPage';
import NotificationsPage from './NotificationsPage';
import SupportPage from './SupportPage';
import SettingsPage from './SettingsPage';
import ProfileSettingsPage from './ProfileSettingsPage';
import LogoutPage from './LogoutPage';

const logoUrl = new URL('../logo.png', import.meta.url).href;

const THEME = {
  fontFamily:
    '"Space Grotesk", "Noto Sans Bengali", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  colors: {
    brand: '#0F766E',
    cyan: '#0EA5E9',
    coral: '#F97316',
    amber: '#EAB308',
    tint: '#ECFDF5',
    ink: '#0F0F10',
    subtext: '#6C6A66',
    border: 'rgb(var(--color-border))',
    surface: 'rgb(var(--color-surface))',
    surface2: 'rgb(var(--color-surface-2))',
  },
  radii: {
    card: 28,
  },
  shadows: {
    card: '0 16px 40px -22px rgba(15, 15, 16, 0.3)',
  },
} as const;

const navIconSpring = { type: 'spring', stiffness: 420, damping: 26 };
const navIconBase = { x: 0, y: 0, rotate: 0, scale: 1 };
const navIconMotions: Record<string, { x?: number; y?: number; rotate?: number; scale?: number }> = {
  Dashboard: { y: -2, scale: 1.05 },
  Course: { rotate: -6, scale: 1.05 },
  Courses: { rotate: -6, scale: 1.05 },
  'n8n Templates': { rotate: 6, scale: 1.04 },
  'n8n instance': { x: 2, scale: 1.04 },
  Shop: { y: 2, scale: 1.04 },
  Students: { y: -2, scale: 1.04 },
  'Sales & payments': { rotate: 6, scale: 1.04 },
  'CRM pipeline': { x: 2, scale: 1.04 },
  'Refer and earn': { rotate: -8, scale: 1.05 },
  'Progression and reports': { y: -2, x: 1, scale: 1.04 },
  Notifications: { rotate: -10, y: -1, scale: 1.05 },
  Profile: { y: -1, scale: 1.04 },
  Support: { rotate: -6, y: -1, scale: 1.04 },
  Settings: { rotate: 6, scale: 1.04 },
  Logout: { x: 2, scale: 1.03 },
};

const getNavIconMotion = (label: string) => ({
  ...navIconBase,
  ...(navIconMotions[label] || { y: -1, scale: 1.03 }),
});

type SidebarItem = {
  label: string;
  icon: React.ReactNode;
  path?: string;
};

type Kpi = {
  label: string;
  value: string;
  icon: React.ReactNode;
  delta?: string;
};

type PostItem = {
  id: string;
  title: string;
  channel: string;
  time: string;
  likes: number;
  comments: number;
  shares: number;
};

type ActivityItem = {
  id: string;
  name: string;
  time: string;
  text: string;
};

type CourseItem = {
  id: string;
  title: string;
  status: string;
  enrollments: number;
  completion: string;
  revenue: string;
};

type StudentItem = {
  id: string;
  name: string;
  plan: string;
  status: string;
  lastActive: string;
  enrollments: number;
};

type PaymentItem = {
  id: string;
  customer: string;
  amount: string;
  status: 'Paid' | 'Pending' | 'Failed';
  method: string;
  time: string;
};

type PipelineStage = {
  id: string;
  title: string;
  count: number;
  value: string;
};

type ActionItem = {
  title: string;
  description: string;
};

type AdminMeta = {
  role: 'admin' | 'member';
  permissions?: string[] | null;
  status?: string | null;
  plan?: string | null;
  team?: string | null;
  region?: string | null;
  promoted_by_name?: string | null;
  promoted_at?: string | null;
  last_active_at?: string | null;
  last_active_ip?: string | null;
  last_active_location?: string | null;
  last_active_device?: string | null;
  device_os?: string | null;
  device_browser?: string | null;
  app_version?: string | null;
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

function Icon({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={cx('inline-flex items-center justify-center', className)}>{children}</span>;
}

function SvgIcon({
  children,
  className,
  viewBox = '0 0 24 24',
}: {
  children: React.ReactNode;
  className?: string;
  viewBox?: string;
}) {
  return (
    <svg viewBox={viewBox} className={cx('h-5 w-5', className)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {children}
    </svg>
  );
}

function Sparkline({
  values,
  width = 96,
  height = 28,
  stroke = '#22C55E',
  fill = 'rgba(34, 197, 94, 0.14)',
  className,
  viewBoxWidth,
}: {
  values: number[];
  width?: number | string;
  height?: number;
  stroke?: string;
  fill?: string;
  className?: string;
  viewBoxWidth?: number;
}) {
  const numericWidth = typeof width === 'number' ? width : viewBoxWidth ?? 96;
  const path = useMemo(() => buildLinePath(values, numericWidth, height), [values, numericWidth, height]);
  const area = useMemo(() => buildAreaPath(values, numericWidth, height), [values, numericWidth, height]);
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${numericWidth} ${height}`}
      aria-hidden="true"
      className={cx('block', className)}
    >
      <path d={area} fill={fill} />
      <path d={path} stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function buildLinePath(values: number[], width: number, height: number) {
  if (!values.length) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const step = values.length === 1 ? 0 : width / (values.length - 1);
  const points = values.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return [x, y] as const;
  });
  return `M ${points[0]![0]} ${points[0]![1]} ` + points.slice(1).map(([x, y]) => `L ${x} ${y}`).join(' ');
}

function buildAreaPath(values: number[], width: number, height: number) {
  const line = buildLinePath(values, width, height);
  if (!line) return '';
  return `${line} L ${width} ${height} L 0 ${height} Z`;
}

function formatDateTime(value?: string | null) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString();
}

function Donut({
  segments,
  size = 132,
  strokeWidth = 14,
}: {
  segments: Array<{ label: string; value: number; color: string }>;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = Math.max(1, segments.reduce((acc, s) => acc + s.value, 0));
  let offset = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="rgb(var(--color-surface-3))"
        strokeWidth={strokeWidth}
        fill="none"
      />
      {segments.map((s) => {
        const dash = (s.value / total) * circumference;
        const dasharray = `${dash} ${circumference - dash}`;
        const dashoffset = -offset;
        offset += dash;
        return (
          <circle
            key={s.label}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={s.color}
            strokeWidth={strokeWidth}
            strokeDasharray={dasharray}
            strokeDashoffset={dashoffset}
            strokeLinecap="round"
            fill="none"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        );
      })}
    </svg>
  );
}

function Sidebar({
  activeLabel,
  items,
  supportItems = [],
  notifications = [],
  onRemoveNotification,
  onClose,
  isDrawer,
  onToggleTheme,
  displayName,
  username,
  avatarUrl,
  onCollapse,
}: {
  activeLabel: string;
  items: SidebarItem[];
  supportItems?: SidebarItem[];
  notifications?: NotificationItem[];
  onRemoveNotification?: (id: string) => void;
  onClose?: () => void;
  isDrawer?: boolean;
  onToggleTheme: () => void;
  displayName: string;
  username: string;
  avatarUrl?: string | null;
  onCollapse?: () => void;
}) {
  const [notificationsOpen, setNotificationsOpen] = useState(true);
  const isNotificationsActive = activeLabel === 'Notifications';
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const hasNotificationsItem = items.some((item) => item.label === 'Notifications');

  return (
    <aside
      className={cx(
        'h-full w-[280px] shrink-0 overflow-hidden rounded-[28px] border border-border bg-white/85 shadow-soft backdrop-blur',
        isDrawer && 'rounded-r-[28px]'
      )}
      style={{ fontFamily: THEME.fontFamily }}
    >
      <div className="flex h-full flex-col px-5 py-5">
        <div className="flex items-center justify-between">
          <Link to="/" state={{ allowRoot: true }} className="flex items-center gap-3">
            <div className="h-10 w-10">
              {avatarUrl ? (
                <img src={avatarUrl} alt={`${displayName} avatar`} className="h-full w-full rounded-full object-cover" />
              ) : (
                <img src={logoUrl} alt="The N8N BD logo" className="h-full w-full object-contain" />
              )}
            </div>
            <div>
              <div className="text-sm font-semibold text-text-primary">{displayName}</div>
              <div className="text-xs text-text-secondary">@{username}</div>
            </div>
          </Link>
          {isDrawer ? (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-text-secondary hover:bg-white/70"
              aria-label="Close sidebar"
            >
              <SvgIcon>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </SvgIcon>
            </button>
          ) : null}
        </div>

        <div className="mt-6 flex-1 overflow-y-auto pr-1 scrollbar-hide">
          <nav className="space-y-1">
            {items.map((item) => {
              const active = item.label === activeLabel;
              const isHovered = hoveredItem === item.label;
              const isNotificationsItem = item.label === 'Notifications';
              const Content = (
                <>
                  <motion.span
                    className={cx('text-text-secondary', active && 'text-text-primary')}
                    animate={isHovered ? getNavIconMotion(item.label) : navIconBase}
                    transition={navIconSpring}
                  >
                    {item.icon}
                  </motion.span>
                  <span className="font-medium">{item.label}</span>
                </>
              );

              if (isNotificationsItem && item.path) {
                return (
                  <div key={item.label} className="space-y-1">
                    <div
                      className={cx(
                        'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition',
                        active ? 'bg-gray-50 text-text-primary shadow-sm' : 'text-text-secondary hover:bg-white/70'
                      )}
                      onMouseEnter={() => setHoveredItem(item.label)}
                      onMouseLeave={() => setHoveredItem(null)}
                    >
                      <Link to={item.path} className="flex items-center gap-3" aria-current={active ? 'page' : undefined}>
                        {Content}
                      </Link>
                      <button
                        type="button"
                        aria-label={notificationsOpen ? 'Collapse notifications' : 'Expand notifications'}
                        aria-expanded={notificationsOpen}
                        onClick={() => setNotificationsOpen((prev) => !prev)}
                        className="rounded-full p-1 text-text-secondary transition hover:bg-white/70 hover:text-text-primary"
                      >
                        <SvgIcon className={cx('h-4 w-4 transition-transform', notificationsOpen && 'rotate-180')}>
                          <path
                            d="M7 10l5 5 5-5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </SvgIcon>
                      </button>
                    </div>
                    {notificationsOpen ? (
                      <div className="space-y-1 pl-2">
                        {notifications.length ? (
                          notifications.map((note) => (
                            <div
                              key={note.id}
                              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-text-secondary transition hover:bg-white/70"
                            >
                              <Link
                                to={`/dashboard/notifications?focus=${note.id}`}
                                className="flex min-w-0 flex-1 items-center justify-between gap-2"
                              >
                                <div className="font-medium text-text-primary">{note.title}</div>
                                <SvgIcon className="h-4 w-4 text-text-secondary">
                                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </SvgIcon>
                              </Link>
                              <button
                                type="button"
                                onClick={() => onRemoveNotification?.(note.id)}
                                aria-label="Dismiss notification"
                                className="rounded-full p-1 text-text-secondary transition hover:bg-white/15 hover:text-text-primary"
                              >
                                <SvgIcon className="h-4 w-4">
                                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
                                </SvgIcon>
                              </button>
                            </div>
                          ))
                        ) : (
                          <div className="px-3 text-xs text-text-secondary">No new notifications.</div>
                        )}
                      </div>
                    ) : null}
                  </div>
                );
              }

              return item.path ? (
                <Link
                  key={item.label}
                  to={item.path}
                  onMouseEnter={() => setHoveredItem(item.label)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={cx(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition',
                    active ? 'bg-gray-50 text-text-primary shadow-sm' : 'text-text-secondary hover:bg-white/70'
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  {Content}
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onMouseEnter={() => setHoveredItem(item.label)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={cx(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition',
                    active ? 'bg-gray-50 text-text-primary shadow-sm' : 'text-text-secondary hover:bg-white/70'
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  {Content}
                </button>
              );
            })}
          </nav>

          {!hasNotificationsItem ? (
            <div className="mt-2 space-y-1">
            <div
              className={cx(
                'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition',
                isNotificationsActive ? 'bg-gray-50 text-text-primary shadow-sm' : 'text-text-secondary hover:bg-white/70'
              )}
              onMouseEnter={() => setHoveredItem('Notifications')}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <Link to="/dashboard/notifications" className="flex items-center gap-3">
                <motion.span
                  className={cx('text-text-secondary', isNotificationsActive && 'text-text-primary')}
                  animate={hoveredItem === 'Notifications' ? getNavIconMotion('Notifications') : navIconBase}
                  transition={navIconSpring}
                >
                  <NavIconNotifications />
                </motion.span>
                <span className="font-medium">Notifications</span>
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={notificationsOpen ? 'Collapse notifications' : 'Expand notifications'}
                  aria-expanded={notificationsOpen}
                  onClick={() => setNotificationsOpen((prev) => !prev)}
                  className="rounded-full p-1 text-text-secondary transition hover:bg-white/70 hover:text-text-primary"
                >
                  <SvgIcon className={cx('h-4 w-4 transition-transform', notificationsOpen && 'rotate-180')}>
                    <path
                      d="M7 10l5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </SvgIcon>
                </button>
              </div>
            </div>
            {notificationsOpen ? (
              <div className="space-y-1">
                {notifications.length ? (
                  notifications.map((note) => (
                    <div
                      key={note.id}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-text-secondary transition hover:bg-white/70"
                    >
                      <Link
                        to={`/dashboard/notifications?focus=${note.id}`}
                        className="flex min-w-0 flex-1 items-center justify-between gap-2"
                      >
                        <div className="font-medium text-text-primary">{note.title}</div>
                        <SvgIcon className="h-4 w-4 text-text-secondary">
                          <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </SvgIcon>
                      </Link>
                      <button
                        type="button"
                        onClick={() => onRemoveNotification?.(note.id)}
                        aria-label="Dismiss notification"
                        className="rounded-full p-1 text-text-secondary transition hover:bg-white/15 hover:text-text-primary"
                      >
                        <SvgIcon className="h-4 w-4">
                          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
                        </SvgIcon>
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="px-3 text-xs text-text-secondary">No new notifications.</div>
                )}
              </div>
            ) : null}
          </div>
          ) : null}
        </div>

        {supportItems.length ? (
          <div className="mt-4 shrink-0 space-y-2 border-t border-border/60 pt-4">
            <div className="px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">Support</div>
            <nav className="space-y-1">
              {supportItems.map((item) => {
                const active = item.label === activeLabel;
                const isHovered = hoveredItem === item.label;
                const isSettings = item.label === 'Settings';
                const isLogout = item.label === 'Logout';
                const icon = (
                  <motion.span
                    className={cx('text-text-secondary', active && 'text-text-primary')}
                    animate={isHovered ? getNavIconMotion(item.label) : navIconBase}
                    transition={navIconSpring}
                  >
                    {item.icon}
                  </motion.span>
                );
                const label = <span className="font-medium">{item.label}</span>;
                const Content = (
                  <>
                    {icon}
                    {label}
                  </>
                );

                if (isSettings) {
                  return (
                    <div
                      key={item.label}
                      onMouseEnter={() => setHoveredItem(item.label)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className={cx(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition',
                        active ? 'bg-gray-50 text-text-primary shadow-sm' : 'text-text-secondary hover:bg-white/70'
                      )}
                    >
                      <Link
                        to={item.path || '#'}
                        className="flex w-[75%] items-center gap-3 rounded-lg px-2 py-1 -mx-2 transition hover:bg-white/70"
                        aria-current={active ? 'page' : undefined}
                      >
                        {icon}
                        {label}
                      </Link>
                      <span className="h-6 w-px bg-border/70" aria-hidden="true" />
                      <div className="flex w-[25%] justify-end">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            onToggleTheme();
                          }}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white/90 text-text-secondary shadow-sm transition hover:text-text-primary"
                          aria-label="Toggle theme"
                        >
                          <SvgIcon className="h-4 w-4">
                            <path
                              d="M12 3.5a1 1 0 011 1V7a1 1 0 11-2 0V4.5a1 1 0 011-1zM12 17a1 1 0 011 1v2.5a1 1 0 11-2 0V18a1 1 0 011-1zM4.5 11a1 1 0 011-1H8a1 1 0 110 2H5.5a1 1 0 01-1-1zM16 11a1 1 0 011-1h2.5a1 1 0 110 2H17a1 1 0 01-1-1zM6.2 6.2a1 1 0 011.4 0l1.8 1.8a1 1 0 11-1.4 1.4L6.2 7.6a1 1 0 010-1.4zM15.6 15.6a1 1 0 011.4 0l1.8 1.8a1 1 0 11-1.4 1.4l-1.8-1.8a1 1 0 010-1.4zM6.2 17.8a1 1 0 010-1.4l1.8-1.8a1 1 0 011.4 1.4l-1.8 1.8a1 1 0 01-1.4 0zM15.6 8.4a1 1 0 010-1.4l1.8-1.8a1 1 0 111.4 1.4l-1.8 1.8a1 1 0 01-1.4 0zM12 8.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              fill="none"
                            />
                          </SvgIcon>
                        </button>
                      </div>
                    </div>
                  );
                }

                if (isLogout && onCollapse) {
                  return (
                    <div
                      key={item.label}
                      onMouseEnter={() => setHoveredItem(item.label)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className={cx(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition',
                        active ? 'bg-gray-50 text-text-primary shadow-sm' : 'text-text-secondary'
                      )}
                    >
                      <Link
                        to={item.path || '#'}
                        className="flex w-[75%] items-center gap-3 rounded-lg px-2 py-1 -mx-2 transition hover:bg-white/70"
                        aria-current={active ? 'page' : undefined}
                      >
                        {icon}
                        {label}
                      </Link>
                      <span className="h-6 w-px bg-border/70" aria-hidden="true" />
                      <div className="flex w-[25%] justify-end">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            onCollapse();
                          }}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white/90 text-text-secondary shadow-sm transition hover:text-text-primary"
                          aria-label="Collapse sidebar"
                        >
                          <SvgIcon className="h-4 w-4">
                            <path d="M14 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </SvgIcon>
                        </button>
                      </div>
                    </div>
                  );
                }

                return item.path ? (
                  <Link
                    key={item.label}
                    to={item.path}
                    onMouseEnter={() => setHoveredItem(item.label)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className={cx(
                      'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition',
                      active ? 'bg-gray-50 text-text-primary shadow-sm' : 'text-text-secondary hover:bg-white/70'
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    {Content}
                  </Link>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onMouseEnter={() => setHoveredItem(item.label)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className={cx(
                      'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition',
                      active ? 'bg-gray-50 text-text-primary shadow-sm' : 'text-text-secondary hover:bg-white/70'
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    {Content}
                  </button>
                );
              })}
            </nav>
          </div>
        ) : null}
      </div>
    </aside>
  );
}

function CollapsedSidebar({
  activeLabel,
  items,
  supportItems = [],
  onExpand,
  onToggleTheme,
  displayName,
  avatarUrl,
}: {
  activeLabel: string;
  items: SidebarItem[];
  supportItems?: SidebarItem[];
  onExpand: () => void;
  onToggleTheme: () => void;
  displayName: string;
  avatarUrl?: string | null;
}) {
  return (
    <aside
      className="h-full w-20 shrink-0 overflow-hidden rounded-[28px] border border-border bg-white/85 shadow-soft backdrop-blur"
      style={{ fontFamily: THEME.fontFamily }}
    >
      <div className="flex h-full flex-col items-center py-5">
        <div className="rounded-xl bg-white/80 p-2 shadow-sm">
          {avatarUrl ? (
            <img src={avatarUrl} alt={`${displayName} avatar`} className="h-8 w-8 rounded-full object-cover" />
          ) : (
            <img src={logoUrl} alt="The N8N BD logo" className="h-8 w-8 object-contain" />
          )}
        </div>

        <nav className="mt-6 flex flex-col items-center gap-2">
          {items.map((item) => {
            const active = item.label === activeLabel;
            const iconButton = (
              <span
                className={cx(
                  'grid h-10 w-10 place-items-center rounded-xl text-text-secondary transition',
                  active ? 'bg-gray-50 text-text-primary shadow-sm' : 'hover:bg-white/70'
                )}
                title={item.label}
                aria-label={item.label}
              >
                {item.icon}
              </span>
            );

            return item.path ? (
              <Link key={item.label} to={item.path} aria-current={active ? 'page' : undefined}>
                {iconButton}
              </Link>
            ) : (
              <button key={item.label} type="button" aria-current={active ? 'page' : undefined}>
                {iconButton}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col items-center gap-2 pt-4">
          <div className="my-2 h-px w-10 bg-border/60" />
          {['Profile', 'Support', 'Settings', 'Logout'].map((label) => {
            const item = supportItems.find((entry) => entry.label === label);
            if (!item) return null;
            const active = item.label === activeLabel;
            const iconButton = (
              <span
                className={cx(
                  'grid h-10 w-10 place-items-center rounded-xl text-text-secondary transition',
                  active ? 'bg-gray-50 text-text-primary shadow-sm' : 'hover:bg-white/70'
                )}
                title={item.label}
                aria-label={item.label}
              >
                {item.icon}
              </span>
            );

            return item.path ? (
              <Link key={item.label} to={item.path} aria-current={active ? 'page' : undefined}>
                {iconButton}
              </Link>
            ) : (
              <button key={item.label} type="button" aria-current={active ? 'page' : undefined}>
                {iconButton}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-10 w-10 place-items-center rounded-xl text-text-secondary transition hover:bg-white/70"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            <SvgIcon className="h-4 w-4">
              <path
                d="M12 3.5a1 1 0 011 1V7a1 1 0 11-2 0V4.5a1 1 0 011-1zM12 17a1 1 0 011 1v2.5a1 1 0 11-2 0V18a1 1 0 011-1zM4.5 11a1 1 0 011-1H8a1 1 0 110 2H5.5a1 1 0 01-1-1zM16 11a1 1 0 011-1h2.5a1 1 0 110 2H17a1 1 0 01-1-1zM6.2 6.2a1 1 0 011.4 0l1.8 1.8a1 1 0 11-1.4 1.4L6.2 7.6a1 1 0 010-1.4zM15.6 15.6a1 1 0 011.4 0l1.8 1.8a1 1 0 11-1.4 1.4l-1.8-1.8a1 1 0 010-1.4zM6.2 17.8a1 1 0 010-1.4l1.8-1.8a1 1 0 011.4 1.4l-1.8 1.8a1 1 0 01-1.4 0zM15.6 8.4a1 1 0 010-1.4l1.8-1.8a1 1 0 111.4 1.4l-1.8 1.8a1 1 0 01-1.4 0zM12 8.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </SvgIcon>
          </button>

          <button
            type="button"
            onClick={onExpand}
            className="grid h-10 w-10 place-items-center rounded-xl text-text-secondary transition hover:bg-white/70"
            aria-label="Expand sidebar"
            title="Expand sidebar"
          >
            <SvgIcon className="h-4 w-4">
              <path d="M10 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </SvgIcon>
          </button>
        </div>
      </div>
    </aside>
  );
}

function ProfileChip({
  name,
  greeting,
  isOpen,
  onToggle,
  avatarUrl,
  mode = 'user',
  brandTitle = 'The N8N BD',
  brandSubtitle = 'Admin console',
}: {
  name: string;
  greeting: string;
  isOpen: boolean;
  onToggle: () => void;
  avatarUrl?: string | null;
  mode?: 'user' | 'brand';
  brandTitle?: string;
  brandSubtitle?: string;
}) {
  const initialsValue = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');

  const isBrand = mode === 'brand';
  const avatarWrapperClass = cx(
    'relative h-9 w-9',
    isBrand ? 'rounded-lg bg-white/90 p-1' : 'overflow-hidden rounded-full bg-gray-100'
  );

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex items-center gap-3 rounded-full border border-border bg-white/80 px-3 py-2 shadow-sm backdrop-blur hover:bg-white"
    >
      <span className={avatarWrapperClass}>
        {isBrand ? (
          <img src={logoUrl} alt={`${brandTitle} logo`} className="h-full w-full object-contain" />
        ) : avatarUrl ? (
          <img src={avatarUrl} alt={`${name} avatar`} className="h-full w-full object-cover" />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-xs font-semibold text-text-secondary">
            {initialsValue || 'U'}
          </span>
        )}
      </span>
      <span className="hidden text-left sm:block">
        {isBrand ? (
          <>
            <span className="block text-xs text-text-secondary">{brandSubtitle}</span>
            <span className="block text-sm font-semibold text-text-primary">{brandTitle}</span>
          </>
        ) : (
          <>
            <span className="block text-xs text-text-secondary">{greeting}</span>
            <span className="block text-sm font-semibold text-text-primary">{name}</span>
          </>
        )}
      </span>
      <SvgIcon className={cx('text-text-secondary transition-transform', isOpen && 'rotate-180')}>
        <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </SvgIcon>
    </button>
  );
}

function DashboardHeader({
  title,
  subtitle,
  displayName,
  greeting,
  theme,
  avatarUrl,
  profileMenuRef,
  profileMenuOpen,
  setProfileMenuOpen,
  menuHover,
  setMenuHover,
  onToggleTheme,
  profilePath = '/dashboard/profile',
}: {
  title: string;
  subtitle: string;
  displayName: string;
  greeting: string;
  theme: 'light' | 'dark';
  avatarUrl?: string | null;
  profileMenuRef: React.RefObject<HTMLDivElement>;
  profileMenuOpen: boolean;
  setProfileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  menuHover: string | null;
  setMenuHover: React.Dispatch<React.SetStateAction<string | null>>;
  onToggleTheme: () => void;
  profilePath?: string;
}) {
  return (
    <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="min-w-0 flex-1">
        <h1 className="text-xl font-semibold leading-tight text-text-primary">{title}</h1>
        <p className="text-sm text-text-secondary">{subtitle}</p>
      </div>
      <div ref={profileMenuRef} className="relative z-30 hidden shrink-0 md:block">
        <ProfileChip
          name={displayName}
          greeting={greeting}
          isOpen={profileMenuOpen}
          avatarUrl={avatarUrl}
          mode="brand"
          onToggle={() => setProfileMenuOpen((prev) => !prev)}
        />
        {profileMenuOpen ? (
          <div className="absolute right-0 z-40 mt-3 w-56 rounded-2xl border border-border bg-white/95 p-2 shadow-soft backdrop-blur">
            <Link
              to={profilePath}
              onClick={() => setProfileMenuOpen(false)}
              onMouseEnter={() => setMenuHover('profile')}
              onMouseLeave={() => setMenuHover(null)}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-text-secondary transition hover:bg-white/70 hover:text-text-primary"
            >
              <span className="flex items-center gap-2">
                <MenuIconProfile active={menuHover === 'profile'} />
                <span>Profile settings</span>
              </span>
            </Link>
            <Link
              to="/dashboard/support"
              onClick={() => setProfileMenuOpen(false)}
              onMouseEnter={() => setMenuHover('support')}
              onMouseLeave={() => setMenuHover(null)}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-text-secondary transition hover:bg-white/70 hover:text-text-primary"
            >
              <span className="flex items-center gap-2">
                <MenuIconSupport active={menuHover === 'support'} />
                <span>Support</span>
              </span>
            </Link>
            <Link
              to="/dashboard/settings"
              onClick={() => setProfileMenuOpen(false)}
              onMouseEnter={() => setMenuHover('settings')}
              onMouseLeave={() => setMenuHover(null)}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-text-secondary transition hover:bg-white/70 hover:text-text-primary"
            >
              <span className="flex items-center gap-2">
                <MenuIconSettings active={menuHover === 'settings'} />
                <span>Settings</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => {
                onToggleTheme();
                setProfileMenuOpen(false);
              }}
              onMouseEnter={() => setMenuHover('theme')}
              onMouseLeave={() => setMenuHover(null)}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm text-text-secondary transition hover:bg-white/70 hover:text-text-primary"
            >
              <span className="flex items-center gap-2">
                <MenuIconTheme active={menuHover === 'theme'} />
                <span>Dark mode</span>
              </span>
              <span className="text-xs font-semibold text-text-secondary">{theme === 'dark' ? 'On' : 'Off'}</span>
            </button>
            <div className="my-1 h-px bg-border/60" />
            <Link
              to="/dashboard/logout"
              onClick={() => setProfileMenuOpen(false)}
              onMouseEnter={() => setMenuHover('logout')}
              onMouseLeave={() => setMenuHover(null)}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-text-secondary transition hover:bg-white/70 hover:text-text-primary"
            >
              <span className="flex items-center gap-2">
                <MenuIconLogout active={menuHover === 'logout'} />
                <span>Logout</span>
              </span>
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-gray-50 px-3 py-2">
      <div className="text-xs font-semibold text-text-secondary">{label}</div>
      <div className="mt-1 text-sm font-semibold text-text-primary">{value}</div>
    </div>
  );
}

function Card({
  title,
  right,
  children,
  className,
}: {
  title?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cx('rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5', className)}
      style={{ borderRadius: THEME.radii.card, boxShadow: THEME.shadows.card }}
    >
      {(title || right) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          {title ? <h2 className="min-w-0 text-sm font-semibold text-text-primary">{title}</h2> : null}
          {right ? <div className="shrink-0">{right}</div> : null}
        </div>
      )}
      {children}
    </section>
  );
}

const KpiCard: React.FC<{ kpi: Kpi }> = ({ kpi }) => {
  return (
    <div
      className="rounded-2xl border border-border bg-white p-4 shadow-sm"
      style={{ borderRadius: THEME.radii.card, boxShadow: THEME.shadows.card }}
    >
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium text-text-secondary">{kpi.label}</div>
        <span className="text-text-secondary">{kpi.icon}</span>
      </div>
      <div className="mt-2 flex items-end justify-between">
        <div className="text-2xl font-semibold tracking-tight text-text-primary">{kpi.value}</div>
        {kpi.delta ? (
          <div className="text-xs font-semibold text-green-600">{kpi.delta}</div>
        ) : (
          <div className="text-xs text-text-muted">This week</div>
        )}
      </div>
    </div>
  );
};

function ChartCard({
  title,
  value,
  delta,
  values,
  accent = THEME.colors.brand,
  compact,
}: {
  title: string;
  value: string;
  delta?: string;
  values: number[];
  accent?: string;
  compact?: boolean;
}) {
  const sparklineViewBox = compact ? 120 : 280;
  const sparklineHeight = compact ? 46 : 86;
  return (
    <Card
      title={title}
      right={
        delta ? (
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">{delta}</span>
        ) : null
      }
      className={compact ? 'p-4 sm:p-4' : undefined}
    >
      <div
        className={cx(
          'flex flex-col gap-4 sm:flex-row sm:justify-between',
          compact ? 'sm:items-start' : 'sm:items-end'
        )}
      >
        <div className="min-w-0">
          <div className={cx('text-2xl font-semibold text-text-primary', compact && 'text-xl')}>{value}</div>
          <div className="mt-1 text-xs text-text-secondary">Last 30 days</div>
        </div>
        <div className={cx('self-start sm:self-auto', compact ? 'opacity-90' : 'opacity-100')}>
          <Sparkline
            values={values}
            width="100%"
            viewBoxWidth={sparklineViewBox}
            height={sparklineHeight}
            stroke={accent}
            fill={toAlpha(accent, 0.15)}
            className={cx('w-full', compact ? 'max-w-[160px]' : 'max-w-[280px]')}
          />
        </div>
      </div>
    </Card>
  );
}

function toAlpha(hex: string, alpha: number) {
  const v = hex.replace('#', '');
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function MetricListCard({
  items,
}: {
  items: Array<{ label: string; value: string; trend: 'up' | 'down'; values: number[] }>;
}) {
  return (
    <Card title="Ops signals">
      <div className="space-y-3">
        {items.map((it) => {
          const isUp = it.trend === 'up';
          return (
            <div
              key={it.label}
              className="flex flex-col gap-2 rounded-xl bg-gray-50 px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="truncate text-xs font-medium text-text-secondary">{it.label}</div>
                <div className="mt-0.5 truncate text-sm font-semibold text-text-primary">{it.value}</div>
              </div>
              <div className="flex items-center gap-2 sm:shrink-0">
                <span className={cx('text-xs font-semibold', isUp ? 'text-emerald-700' : 'text-rose-700')}>
                  {isUp ? '▲' : '▼'}
                </span>
                <Sparkline
                  values={it.values}
                  width="100%"
                  viewBoxWidth={90}
                  height={28}
                  stroke={isUp ? '#16A34A' : '#E11D48'}
                  fill={isUp ? 'rgba(22, 163, 74, 0.14)' : 'rgba(225, 29, 72, 0.14)'}
                  className="w-24"
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function AdminMetaCard({ meta }: { meta: AdminMeta | null }) {
  const permissions = Array.isArray(meta?.permissions) ? meta?.permissions : [];
  const deviceLabel =
    meta?.last_active_device ||
    [meta?.device_os, meta?.device_browser].filter(Boolean).join(' • ') ||
    '—';

  return (
    <Card title="Admin profile">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <InfoItem label="Role" value={meta?.role ?? '—'} />
        <InfoItem label="Status" value={meta?.status ?? '—'} />
        <InfoItem label="Plan" value={meta?.plan ?? '—'} />
        <InfoItem label="Team" value={meta?.team ?? '—'} />
        <InfoItem label="Region" value={meta?.region ?? '—'} />
        <InfoItem label="Promoted by" value={meta?.promoted_by_name ?? '—'} />
        <InfoItem label="Promoted at" value={formatDateTime(meta?.promoted_at)} />
        <InfoItem label="Last active" value={formatDateTime(meta?.last_active_at)} />
        <InfoItem label="Device" value={deviceLabel} />
        <InfoItem label="Location" value={meta?.last_active_location ?? '—'} />
        <InfoItem label="IP address" value={meta?.last_active_ip ?? '—'} />
        <InfoItem label="App version" value={meta?.app_version ?? '—'} />
        <div className="rounded-xl bg-gray-50 px-3 py-2 sm:col-span-2">
          <div className="text-xs font-semibold text-text-secondary">Permissions</div>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            {permissions.length ? (
              permissions.map((permission) => (
                <span key={permission} className="rounded-full bg-white px-3 py-1 text-text-secondary">
                  {permission}
                </span>
              ))
            ) : (
              <span className="text-text-muted">—</span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

function AdminActionsCard({ items }: { items: ActionItem[] }) {
  return (
    <Card title="Admin control map">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.title} className="rounded-2xl border border-border bg-white/90 p-4 shadow-sm">
            <div className="text-sm font-semibold text-text-primary">{item.title}</div>
            <div className="mt-1 text-xs text-text-secondary">{item.description}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AdminCoursesCard({ items }: { items: CourseItem[] }) {
  return (
    <Card title="Courses management">
      <div className="space-y-3">
        {items.map((course) => (
          <div key={course.id} className="rounded-2xl border border-border bg-white/90 p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-semibold text-text-primary">{course.title}</div>
                <div className="mt-1 text-xs text-text-secondary">Status: {course.status}</div>
              </div>
              <span className="rounded-full bg-gray-50 px-3 py-1 text-xs font-semibold text-text-secondary">
                {course.revenue}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-text-secondary sm:grid-cols-3">
              <div>
                <div className="text-xs font-semibold text-text-primary">{course.enrollments}</div>
                Enrollments
              </div>
              <div>
                <div className="text-xs font-semibold text-text-primary">{course.completion}</div>
                Completion
              </div>
              <div>
                <div className="text-xs font-semibold text-text-primary">{course.status}</div>
                Visibility
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AdminStudentsCard({ items }: { items: StudentItem[] }) {
  return (
    <Card title="Students and enrollments">
      <div className="space-y-3">
        {items.map((student) => (
          <div key={student.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gray-50 p-4">
            <div>
              <div className="text-sm font-semibold text-text-primary">{student.name}</div>
              <div className="mt-1 text-xs text-text-secondary">
                {student.plan} • {student.status}
              </div>
            </div>
            <div className="text-xs text-text-secondary">
              <div className="font-semibold text-text-primary">{student.enrollments} courses</div>
              Last active {student.lastActive}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AdminSalesCard({ items }: { items: PaymentItem[] }) {
  return (
    <Card title="Sales and payments">
      <div className="rounded-2xl border border-border bg-white/90 p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-text-primary">Zinipay performance</div>
            <div className="mt-1 text-xs text-text-secondary">Settlement cycle: T+1</div>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Success rate 98.4%
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-text-secondary sm:grid-cols-3">
          <div>
            <div className="text-sm font-semibold text-text-primary">$42.6k</div>
            Net volume
          </div>
          <div>
            <div className="text-sm font-semibold text-text-primary">12</div>
            Pending payouts
          </div>
          <div>
            <div className="text-sm font-semibold text-text-primary">0.6%</div>
            Disputes
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {items.map((payment) => (
          <div key={payment.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gray-50 p-4">
            <div>
              <div className="text-sm font-semibold text-text-primary">{payment.customer}</div>
              <div className="mt-1 text-xs text-text-secondary">
                {payment.method} • {payment.time}
              </div>
            </div>
            <div className="text-right text-xs">
              <div className="text-sm font-semibold text-text-primary">{payment.amount}</div>
              <span
                className={cx(
                  'font-semibold',
                  payment.status === 'Paid'
                    ? 'text-emerald-600'
                    : payment.status === 'Pending'
                    ? 'text-amber-600'
                    : 'text-rose-600'
                )}
              >
                {payment.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AdminCrmCard({ stages }: { stages: PipelineStage[] }) {
  return (
    <Card title="CRM and consultancy pipeline">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {stages.map((stage) => (
          <div key={stage.id} className="rounded-2xl border border-border bg-white/90 p-4 shadow-sm">
            <div className="text-xs font-semibold text-text-secondary">{stage.title}</div>
            <div className="mt-2 text-lg font-semibold text-text-primary">{stage.count}</div>
            <div className="mt-1 text-xs text-text-secondary">{stage.value}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function PostsList({ posts }: { posts: PostItem[] }) {
  return (
    <Card
      title="Review queue"
      right={<button className="text-xs font-semibold text-text-secondary hover:text-text-primary">View all</button>}
    >
      <div className="space-y-3">
        {posts.map((p) => (
          <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-gray-50 p-3">
            <div
              className="h-12 w-12 shrink-0 rounded-xl"
              style={{
                background: `linear-gradient(135deg, rgba(106, 70, 255, 0.25), rgba(44, 184, 232, 0.2))`,
              }}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-text-primary">{p.title}</div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-secondary">
                <span>{p.channel}</span>
                <span className="text-text-muted">•</span>
                <span>{p.time}</span>
              </div>
            </div>
            <div className="hidden items-center gap-3 text-xs text-text-secondary sm:flex">
              <span className="flex items-center gap-1">
                <TinyIconHeart /> {p.likes}
              </span>
              <span className="flex items-center gap-1">
                <TinyIconComment /> {p.comments}
              </span>
              <span className="flex items-center gap-1">
                <TinyIconShare /> {p.shares}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AudienceCard({
  donutSegments,
  ageValues,
}: {
  donutSegments: Array<{ label: string; value: number; color: string }>;
  ageValues: number[];
}) {
  return (
    <Card title="Account mix">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,_auto)_minmax(0,_1fr)] md:items-center">
        <div className="flex min-w-0 flex-wrap items-center gap-4">
          <Donut segments={donutSegments} />
          <div className="min-w-0 space-y-2">
            <div className="text-xs font-semibold text-text-primary">Plan tiers</div>
            {donutSegments.map((s) => (
              <div key={s.label} className="flex min-w-0 items-center gap-2 text-xs text-text-secondary">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} aria-hidden="true" />
                <span className="w-16 truncate">{s.label}</span>
                <span className="font-semibold text-text-primary">{Math.round(s.value)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 rounded-2xl bg-gray-50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-text-primary">Account age trend</div>
              <div className="mt-1 text-xs text-text-secondary">Growth concentrated in 0–30 days</div>
            </div>
            <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-text-secondary">Last 90 days</div>
          </div>
          <div className="mt-3">
            <Sparkline
              values={ageValues}
              width="100%"
              viewBoxWidth={320}
              height={78}
              stroke={THEME.colors.brand}
              fill={toAlpha(THEME.colors.brand, 0.12)}
              className="w-full"
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-text-secondary">
            {['0–7d', '7–30d', '1–3m', '3–12m', '1y+'].map((g) => (
              <span key={g} className="rounded-full bg-white px-3 py-1">
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

function ActivityFeed({
  items,
  activeTab,
  onTabChange,
}: {
  items: ActivityItem[];
  activeTab: 'Admin feed' | 'Alerts';
  onTabChange: (t: 'Admin feed' | 'Alerts') => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2">
        {(['Admin feed', 'Alerts'] as const).map((t) => {
          const isActive = t === activeTab;
          return (
            <button
              key={t}
              type="button"
              onClick={() => onTabChange(t)}
              className={cx(
                'rounded-full px-3 py-2 text-sm font-medium transition',
                isActive ? 'bg-white text-text-primary shadow-sm' : 'text-text-secondary hover:bg-white/70'
              )}
              aria-pressed={isActive}
            >
              {t}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex-1 overflow-auto pr-1">
        <div className="space-y-3">
          {items.map((it) => (
            <div key={it.id} className="rounded-2xl border border-border bg-white p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gray-100 text-xs font-semibold text-text-secondary">
                  {initials(it.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="truncate text-sm font-semibold text-text-primary">{it.name}</div>
                    <div className="text-xs text-text-muted">{it.time}</div>
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-text-secondary">{it.text}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}

function TinyIconHeart() {
  return (
    <SvgIcon className="h-4 w-4 text-text-secondary">
      <path
        d="M12 21s-7-4.4-9.3-8.7C.9 9 2.7 6 6 6c1.8 0 3.2 1 4 2.1C10.8 7 12.2 6 14 6c3.3 0 5.1 3 3.3 6.3C19 16.6 12 21 12 21z"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

function TinyIconComment() {
  return (
    <SvgIcon className="h-4 w-4 text-text-secondary">
      <path
        d="M21 14a4 4 0 01-4 4H9l-4 3v-3a4 4 0 01-4-4V7a4 4 0 014-4h12a4 4 0 014 4v7z"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

function TinyIconShare() {
  return (
    <SvgIcon className="h-4 w-4 text-text-secondary">
      <path
        d="M12 5v10m0-10l-4 4m4-4l4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 19h14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </SvgIcon>
  );
}

function NavIconDashboard() {
  return (
    <SvgIcon>
      <path
        d="M4 4h7v7H4V4zm9 0h7v11h-7V4zM4 13h7v7H4v-7zm9 13h7v-9h-7v9z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
function NavIconCalendar() {
  return (
    <SvgIcon>
      <path
        d="M7 3v3M17 3v3M4 8h16M6 6h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
function NavIconAnalytics() {
  return (
    <SvgIcon>
      <path d="M4 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 19H4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M7 15l3-4 3 3 4-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
function NavIconWallet() {
  return (
    <SvgIcon>
      <path
        d="M4 7a3 3 0 013-3h10a3 3 0 013 3v1H7a3 3 0 000 6h13v3a3 3 0 01-3 3H7a3 3 0 01-3-3V7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M20 10h-6a2 2 0 000 4h6v-4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
function NavIconChat() {
  return (
    <SvgIcon>
      <path
        d="M21 14a4 4 0 01-4 4H9l-4 3v-3a4 4 0 01-4-4V7a4 4 0 014-4h12a4 4 0 014 4v7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
function NavIconBook() {
  return (
    <SvgIcon>
      <path
        d="M4 6a3 3 0 013-3h10a2 2 0 012 2v15H7a3 3 0 00-3 3V6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M7 4v15a3 3 0 013-3h9" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </SvgIcon>
  );
}
function NavIconTemplates() {
  return (
    <SvgIcon>
      <path
        d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
function NavIconInstance() {
  return (
    <SvgIcon>
      <path
        d="M4 6h16M4 12h16M4 18h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="7" cy="6" r="1" fill="currentColor" />
      <circle cx="7" cy="12" r="1" fill="currentColor" />
      <circle cx="7" cy="18" r="1" fill="currentColor" />
    </SvgIcon>
  );
}
function NavIconShop() {
  return (
    <SvgIcon>
      <path
        d="M6 6h15l-2 9H7L6 6zM6 6l-2-3M9 20a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </SvgIcon>
  );
}
function NavIconRefer() {
  return (
    <SvgIcon>
      <path
        d="M16 11a4 4 0 100-8 4 4 0 000 8zM2 21v-1a5 5 0 015-5h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M20 17v-6M17 14h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </SvgIcon>
  );
}
function NavIconProgress() {
  return (
    <SvgIcon>
      <path d="M4 19V5M4 19h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M7 14l4-4 3 3 5-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
function NavIconNotifications() {
  return (
    <SvgIcon>
      <path
        d="M18 16H6l1-2v-3a5 5 0 0110 0v3l1 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M10 20a2 2 0 004 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </SvgIcon>
  );
}
function NavIconProfile({ className }: { className?: string }) {
  return (
    <SvgIcon className={className}>
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M4 20c2.2-3.4 5.6-5 8-5s5.8 1.6 8 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </SvgIcon>
  );
}
function NavIconSupport({ className }: { className?: string }) {
  return (
    <SvgIcon className={className}>
      <path
        d="M12 4a7 7 0 00-7 7v3a2 2 0 002 2h1v-5H6v-1a6 6 0 1112 0v1h-2v5h1a2 2 0 002-2v-3a7 7 0 00-7-7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
function NavIconSettings({ className }: { className?: string }) {
  return (
    <SvgIcon className={className}>
      <path d="M4 6h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="9" cy="6" r="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="15" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
    </SvgIcon>
  );
}
function NavIconTheme({ className }: { className?: string }) {
  return (
    <SvgIcon className={className}>
      <path
        d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
function NavIconLogout({ className }: { className?: string }) {
  return (
    <SvgIcon className={className}>
      <path
        d="M5 4h8a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M14 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 9l3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </SvgIcon>
  );
}

const menuIconSpring = { type: 'spring', stiffness: 360, damping: 24 };

function MenuIconProfile({ active }: { active: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      initial={false}
      animate={active ? { scale: 1.05, y: -1 } : { scale: 1, y: 0 }}
      transition={menuIconSpring}
    >
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M4 20c2.2-3.4 5.6-5 8-5s5.8 1.6 8 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

function MenuIconSupport({ active }: { active: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      initial={false}
      animate={active ? { rotate: -8, y: -1 } : { rotate: 0, y: 0 }}
      transition={menuIconSpring}
    >
      <motion.path
        d="M12 4a7 7 0 00-7 7v3a2 2 0 002 2h1v-5H6v-1a6 6 0 1112 0v1h-2v5h1a2 2 0 002-2v-3a7 7 0 00-7-7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        initial={false}
        animate={active ? { pathLength: 1 } : { pathLength: 0.85 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
    </motion.svg>
  );
}

function MenuIconSettings({ active }: { active: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      initial={false}
      transition={menuIconSpring}
    >
      <path d="M4 6h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <motion.circle
        cy="6"
        r="2"
        stroke="currentColor"
        strokeWidth="2"
        initial={false}
        animate={{ cx: active ? 15 : 9 }}
        transition={menuIconSpring}
      />
      <motion.circle
        cy="12"
        r="2"
        stroke="currentColor"
        strokeWidth="2"
        initial={false}
        animate={{ cx: active ? 9 : 15 }}
        transition={menuIconSpring}
      />
      <motion.circle
        cy="18"
        r="2"
        stroke="currentColor"
        strokeWidth="2"
        initial={false}
        animate={{ cx: active ? 13 : 7 }}
        transition={menuIconSpring}
      />
    </motion.svg>
  );
}

function MenuIconTheme({ active }: { active: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      initial={false}
      animate={active ? { rotate: -20, scale: 1.05 } : { rotate: 0, scale: 1 }}
      transition={menuIconSpring}
    >
      <path
        d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

function MenuIconLogout({ active }: { active: boolean }) {
  return (
    <motion.svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" initial={false}>
      <path
        d="M5 4h8a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <motion.g initial={false} animate={active ? { x: 2 } : { x: 0 }} transition={menuIconSpring}>
        <path d="M14 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M17 9l3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
    </motion.svg>
  );
}

export default function AnalyticsDashboard({
  theme,
  onToggleTheme,
  mode = 'member',
}: {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  mode?: 'member' | 'admin';
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [menuHover, setMenuHover] = useState<string | null>(null);
  const [feedTab, setFeedTab] = useState<'Admin feed' | 'Alerts'>('Admin feed');
  const isAdminMode = mode === 'admin';
  const [role, setRole] = useState<'admin' | 'member' | null>(isAdminMode ? null : 'member');
  const [roleLoading, setRoleLoading] = useState(isAdminMode);
  const [adminMeta, setAdminMeta] = useState<AdminMeta | null>(null);
  const { user, loading: authLoading } = useAuth();
  const n8nIntegration = useN8nIntegration();
  const location = useLocation();
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const isAdminProfileView = isAdminMode && location.pathname.startsWith('/dashboard/admin/profile');
  const isAdminCoursesView = isAdminMode && location.pathname.startsWith('/dashboard/admin/courses');
  const isAdminStudentsView = isAdminMode && location.pathname.startsWith('/dashboard/admin/students');
  const isAdminSalesView = isAdminMode && location.pathname.startsWith('/dashboard/admin/sales');
  const isAdminCrmView = isAdminMode && location.pathname.startsWith('/dashboard/admin/crm');
  const isCourseView = location.pathname.startsWith('/dashboard/course');
  const isTemplatesView = location.pathname.startsWith('/dashboard/templates');
  const isInstanceView = location.pathname.startsWith('/dashboard/instance');
  const isShopView = location.pathname.startsWith('/dashboard/shop');
  const isReferView = location.pathname.startsWith('/dashboard/refer');
  const isProgressionView = location.pathname.startsWith('/dashboard/progression');
  const isNotificationsView = location.pathname.startsWith('/dashboard/notifications');
  const isSupportView = location.pathname.startsWith('/dashboard/support');
  const isProfileView = location.pathname.startsWith('/dashboard/profile');
  const isSettingsView = location.pathname.startsWith('/dashboard/settings');
  const isLogoutView = location.pathname.startsWith('/dashboard/logout');
  const activeNavLabel = isAdminMode
    ? isAdminProfileView
      ? 'Profile'
      : isAdminCoursesView
      ? 'Courses'
      : isAdminStudentsView
      ? 'Students'
      : isAdminSalesView
      ? 'Sales & payments'
      : isAdminCrmView
      ? 'CRM pipeline'
      : 'Dashboard'
    : isCourseView
    ? 'Course'
    : isTemplatesView
    ? 'n8n Templates'
    : isInstanceView
    ? 'n8n instance'
    : isShopView
    ? 'Shop'
    : isReferView
    ? 'Refer and earn'
    : isProgressionView
    ? 'Progression and reports'
    : isNotificationsView
    ? 'Notifications'
    : isSupportView
    ? 'Support'
    : isProfileView
    ? 'Profile'
    : isSettingsView
    ? 'Settings'
    : isLogoutView
    ? 'Logout'
    : 'Dashboard';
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
  const greeting = new Date().getHours() < 12 ? 'Good morning' : 'Good afternoon';
  const dashboardBackground =
    theme === 'dark'
      ? `radial-gradient(900px 420px at 12% 8%, rgba(15, 118, 110, 0.25), transparent 60%),
        radial-gradient(820px 360px at 92% 12%, rgba(14, 165, 233, 0.18), transparent 60%),
        radial-gradient(640px 320px at 50% 90%, rgba(249, 115, 22, 0.18), transparent 60%),
        linear-gradient(180deg, rgba(11, 13, 20, 0.98), rgba(8, 10, 16, 0.98))`
      : `radial-gradient(900px 420px at 12% 8%, rgba(15, 118, 110, 0.18), transparent 60%),
        radial-gradient(820px 360px at 92% 12%, rgba(14, 165, 233, 0.14), transparent 60%),
        radial-gradient(640px 320px at 50% 90%, rgba(249, 115, 22, 0.12), transparent 60%),
        linear-gradient(180deg, rgba(244, 242, 255, 0.7), rgba(255,255,255,0.94))`;

  useEffect(() => {
    if (!profileMenuOpen) return;
    const handleClick = (event: MouseEvent) => {
      if (!profileMenuRef.current?.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [profileMenuOpen]);

  useEffect(() => {
    if (!isAdminMode) {
      setRole('member');
      setRoleLoading(false);
      setAdminMeta(null);
      return;
    }
    if (authLoading) return;
    let isMounted = true;
    setRoleLoading(true);
    if (!isSupabaseConfigured || !supabase) {
      setRole('admin');
      setAdminMeta({
        role: 'admin',
        status: 'active',
        permissions: ['full_access'],
      });
      setRoleLoading(false);
      return () => {
        isMounted = false;
      };
    }
    if (!user?.id) {
      setRole('member');
      setAdminMeta(null);
      setRoleLoading(false);
      return () => {
        isMounted = false;
      };
    }
    supabase
      .from('user_roles')
      .select(
        [
          'role',
          'permissions',
          'status',
          'plan',
          'team',
          'region',
          'promoted_by_name',
          'promoted_at',
          'last_active_at',
          'last_active_ip',
          'last_active_location',
          'last_active_device',
          'device_os',
          'device_browser',
          'app_version',
        ].join(',')
      )
      .eq('user_id', user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!isMounted) return;
        if (error || !data?.role) {
          setRole('member');
          setAdminMeta(null);
        } else {
          const resolvedRole = data.role === 'admin' ? 'admin' : 'member';
          setRole(resolvedRole);
          setAdminMeta({
            ...data,
            role: resolvedRole,
          } as AdminMeta);
        }
      })
      .finally(() => {
        if (isMounted) setRoleLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [isAdminMode, authLoading, user?.id]);

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => notificationsSeed);

  const memberSidebarItems: SidebarItem[] = [
    { label: 'Dashboard', icon: <NavIconDashboard />, path: '/dashboard' },
    { label: 'Course', icon: <NavIconBook />, path: '/dashboard/course' },
    { label: 'n8n Templates', icon: <NavIconTemplates />, path: '/dashboard/templates' },
    { label: 'n8n instance', icon: <NavIconInstance />, path: '/dashboard/instance' },
    { label: 'Shop', icon: <NavIconShop />, path: '/dashboard/shop' },
    { label: 'Refer and earn', icon: <NavIconRefer />, path: '/dashboard/refer' },
    { label: 'Progression and reports', icon: <NavIconProgress />, path: '/dashboard/progression' },
    { label: 'Notifications', icon: <NavIconNotifications />, path: '/dashboard/notifications' },
  ];
  const adminSidebarItems: SidebarItem[] = [
    { label: 'Dashboard', icon: <NavIconDashboard />, path: '/dashboard/admin' },
    { label: 'Courses', icon: <NavIconBook />, path: '/dashboard/admin/courses' },
    { label: 'Students', icon: <NavIconProgress />, path: '/dashboard/admin/students' },
    { label: 'Sales & payments', icon: <NavIconShop />, path: '/dashboard/admin/sales' },
    { label: 'CRM pipeline', icon: <NavIconTemplates />, path: '/dashboard/admin/crm' },
  ];
  const sidebarItems = isAdminMode ? adminSidebarItems : memberSidebarItems;
  const profilePath = isAdminMode ? '/dashboard/admin/profile' : '/dashboard/profile';
  const handleRemoveNotification = (id: string) => {
    setNotifications((prev) => prev.filter((note) => note.id !== id));
  };
  const supportItems: SidebarItem[] = [
    { label: 'Profile', icon: <NavIconProfile />, path: profilePath },
    { label: 'Support', icon: <NavIconSupport />, path: '/dashboard/support' },
    { label: 'Settings', icon: <NavIconSettings />, path: '/dashboard/settings' },
    { label: 'Logout', icon: <NavIconLogout />, path: '/dashboard/logout' },
  ];

  const kpis: Kpi[] = [
    {
      label: 'Total users',
      value: '128,450',
      delta: '+3.1%',
      icon: (
        <SvgIcon>
          <path d="M4 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 18h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="18" cy="6" r="2" stroke="currentColor" strokeWidth="2" />
          <circle cx="14" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
        </SvgIcon>
      ),
    },
    {
      label: 'Active admins',
      value: '12',
      delta: '+1',
      icon: (
        <SvgIcon>
          <rect x="4.5" y="5" width="7" height="5" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <rect x="12.5" y="14" width="7" height="5" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <path d="M11.5 7.5h3c1.66 0 3 1.34 3 3v0c0 1.66-1.34 3-3 3h-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="8" cy="16.5" r="1.5" stroke="currentColor" strokeWidth="2" />
          <path d="M9.5 16.5h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </SvgIcon>
      ),
    },
    {
      label: 'MRR',
      value: '$482k',
      delta: '+5.4%',
      icon: (
        <SvgIcon>
          <path d="M12 6v6l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" />
        </SvgIcon>
      ),
    },
    {
      label: 'Open tickets',
      value: '37',
      delta: '-12%',
      icon: (
        <SvgIcon>
          <path d="M3 12c0-4.97 4.03-9 9-9s9 4.03 9 9-4.03 9-9 9" stroke="currentColor" strokeWidth="2" />
          <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 20l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </SvgIcon>
      ),
    },
  ];

  const reachValues = [62, 58, 60, 65, 68, 72, 70, 75, 78, 80, 82, 85, 84, 88];
  const sharesValues = [14, 16, 15, 18, 19, 21, 23, 22, 24, 26, 25, 27, 28, 30];
  const newFollowersValues = [22, 24, 23, 25, 27, 28, 30, 31, 32, 33, 34, 36, 37, 38];

  const quickMetrics = [
    { label: 'SLA compliance', value: '98.2%', trend: 'up' as const, values: [94, 95, 96, 97, 97, 98, 98, 98.2] },
    { label: 'Payment retries', value: '1.6%', trend: 'down' as const, values: [3.1, 2.8, 2.5, 2.2, 2, 1.9, 1.7, 1.6] },
    { label: 'Weekly churn', value: '0.38%', trend: 'down' as const, values: [0.7, 0.62, 0.56, 0.49, 0.45, 0.42, 0.4, 0.38] },
  ];

  const adminActions: ActionItem[] = [
    { title: 'Site settings', description: 'Branding, domains, email, and legal settings.' },
    { title: 'Roles and permissions', description: 'Create roles, control scopes, and approval flows.' },
    { title: 'Billing controls', description: 'Invoices, coupons, upgrades, downgrades, and limits.' },
    { title: 'Security center', description: 'SSO, MFA, IP allowlists, and access policies.' },
    { title: 'Content and templates', description: 'Manage courses, templates, and publish updates.' },
    { title: 'Audit and logs', description: 'Review activity history, exports, and compliance logs.' },
  ];

  const adminKpis: Kpi[] = [
    {
      label: 'Monthly revenue',
      value: '$482k',
      delta: '+6.1%',
      icon: (
        <SvgIcon>
          <path d="M4 12h6l3-4 4 8 3-5h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </SvgIcon>
      ),
    },
    {
      label: 'Active students',
      value: '18,240',
      delta: '+4.8%',
      icon: (
        <SvgIcon>
          <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="2" />
          <path d="M2.5 18c.6-2.6 2.8-4 5.5-4s4.9 1.4 5.5 4" stroke="currentColor" strokeWidth="2" />
          <circle cx="18" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
          <path d="M15 18c.3-1.6 1.5-2.7 3.6-3" stroke="currentColor" strokeWidth="2" />
        </SvgIcon>
      ),
    },
    {
      label: 'Course completion',
      value: '71%',
      delta: '+2.2%',
      icon: (
        <SvgIcon>
          <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="2" />
        </SvgIcon>
      ),
    },
    {
      label: 'Zinipay success',
      value: '98.4%',
      delta: '+0.4%',
      icon: (
        <SvgIcon>
          <path d="M6 8h12M6 12h12M6 16h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="4" y="5" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="2" />
        </SvgIcon>
      ),
    },
  ];

  const adminCourses: CourseItem[] = [
    { id: 'c1', title: 'Automation Fundamentals', status: 'Live', enrollments: 1240, completion: '72%', revenue: '$48k' },
    { id: 'c2', title: 'n8n Advanced Workflows', status: 'Live', enrollments: 980, completion: '66%', revenue: '$41k' },
    { id: 'c3', title: 'Team Ops Playbook', status: 'Draft', enrollments: 320, completion: '—', revenue: '$9k' },
  ];

  const adminStudents: StudentItem[] = [
    { id: 's1', name: 'Amina Rahman', plan: 'Business', status: 'Active', lastActive: '2h ago', enrollments: 4 },
    { id: 's2', name: 'Rafiul Islam', plan: 'Team', status: 'Active', lastActive: 'Yesterday', enrollments: 2 },
    { id: 's3', name: 'Sadia Khan', plan: 'Enterprise', status: 'Paused', lastActive: '3d ago', enrollments: 6 },
  ];

  const adminPayments: PaymentItem[] = [
    { id: 'p1', customer: 'Twin Tech Ltd', amount: '$4,200', status: 'Paid', method: 'Zinipay', time: 'Today • 09:12' },
    { id: 'p2', customer: 'CityLab Studio', amount: '$1,240', status: 'Pending', method: 'Zinipay', time: 'Yesterday • 17:40' },
    { id: 'p3', customer: 'Orbital Inc', amount: '$980', status: 'Failed', method: 'Card', time: 'Mon • 11:05' },
  ];

  const adminPipeline: PipelineStage[] = [
    { id: 'st1', title: 'New leads', count: 28, value: '$74k' },
    { id: 'st2', title: 'Qualified', count: 14, value: '$58k' },
    { id: 'st3', title: 'Proposal', count: 9, value: '$41k' },
    { id: 'st4', title: 'Negotiation', count: 4, value: '$22k' },
  ];

  const posts: PostItem[] = [
    { id: 'p1', title: 'Review: 18 accounts flagged for velocity abuse', channel: 'Risk', time: 'Today • 10:12', likes: 18, comments: 4, shares: 2 },
    { id: 'p2', title: 'Billing queue: 9 failed payments to retry', channel: 'Billing', time: 'Yesterday • 16:08', likes: 12, comments: 3, shares: 1 },
    { id: 'p3', title: 'Growth launch: upgrade CTA live to 12% of traffic', channel: 'Growth', time: 'Mon • 09:40', likes: 22, comments: 5, shares: 3 },
  ];

  const donutSegments = [
    { label: 'Pro', value: 52, color: THEME.colors.brand },
    { label: 'Team', value: 33, color: THEME.colors.cyan },
    { label: 'Enterprise', value: 15, color: 'rgba(15, 15, 16, 0.35)' },
  ];

  const ageValues = [8, 10, 12, 11, 13, 15, 18, 20, 21, 22, 24, 23, 25, 26, 28, 27, 29, 30];

  const activityItems: ActivityItem[] = [
    { id: 'a1', name: 'Alicia Stone', time: '2m ago', text: 'Resolved a high-risk chargeback in review queue.' },
    { id: 'a2', name: 'Ravi Patel', time: '12m ago', text: 'Alert: applied WAF rule set update for /api/auth.' },
    { id: 'a3', name: 'Monique Carter', time: '34m ago', text: 'Completed backfill for analytics events.' },
    { id: 'a4', name: 'Ethan Wright', time: '1h ago', text: 'Alert: elevated error rates on EU API cluster.' },
    { id: 'a5', name: 'Sofia Alvarez', time: '3h ago', text: 'Approved 6 enterprise accounts for SSO.' },
    { id: 'a6', name: 'Noah Kim', time: 'Yesterday', text: 'Published the weekly admin ops report.' },
  ];

  const filteredActivity =
    feedTab === 'Alerts' ? activityItems.filter((a) => a.text.toLowerCase().includes('alert')) : activityItems;

  const adminContent = isAdminProfileView ? (
    <ProfileSettingsPage />
  ) : isAdminCoursesView ? (
    <>
      <DashboardHeader
        title="Courses management"
        subtitle="Manage curriculum, visibility, pricing, and outcomes."
        displayName={displayName}
        greeting={greeting}
        theme={theme}
        avatarUrl={avatarUrl}
        profileMenuRef={profileMenuRef}
        profileMenuOpen={profileMenuOpen}
        setProfileMenuOpen={setProfileMenuOpen}
        menuHover={menuHover}
        setMenuHover={setMenuHover}
        onToggleTheme={onToggleTheme}
        profilePath={profilePath}
      />
      <AdminCoursesCard items={adminCourses} />
    </>
  ) : isAdminStudentsView ? (
    <>
      <DashboardHeader
        title="Students and enrollments"
        subtitle="Track active learners, plans, and course progress."
        displayName={displayName}
        greeting={greeting}
        theme={theme}
        avatarUrl={avatarUrl}
        profileMenuRef={profileMenuRef}
        profileMenuOpen={profileMenuOpen}
        setProfileMenuOpen={setProfileMenuOpen}
        menuHover={menuHover}
        setMenuHover={setMenuHover}
        onToggleTheme={onToggleTheme}
        profilePath={profilePath}
      />
      <AdminStudentsCard items={adminStudents} />
    </>
  ) : isAdminSalesView ? (
    <>
      <DashboardHeader
        title="Sales and payments"
        subtitle="Monitor revenue, Zinipay settlements, and invoice health."
        displayName={displayName}
        greeting={greeting}
        theme={theme}
        avatarUrl={avatarUrl}
        profileMenuRef={profileMenuRef}
        profileMenuOpen={profileMenuOpen}
        setProfileMenuOpen={setProfileMenuOpen}
        menuHover={menuHover}
        setMenuHover={setMenuHover}
        onToggleTheme={onToggleTheme}
        profilePath={profilePath}
      />
      <AdminSalesCard items={adminPayments} />
    </>
  ) : isAdminCrmView ? (
    <>
      <DashboardHeader
        title="CRM and consultancy pipeline"
        subtitle="Track leads, proposals, and active consulting work."
        displayName={displayName}
        greeting={greeting}
        theme={theme}
        avatarUrl={avatarUrl}
        profileMenuRef={profileMenuRef}
        profileMenuOpen={profileMenuOpen}
        setProfileMenuOpen={setProfileMenuOpen}
        menuHover={menuHover}
        setMenuHover={setMenuHover}
        onToggleTheme={onToggleTheme}
        profilePath={profilePath}
      />
      <AdminCrmCard stages={adminPipeline} />
    </>
  ) : (
    <>
      <DashboardHeader
        title="Site admin dashboard"
        subtitle="A-Z control center for settings, revenue, and operations."
        displayName={displayName}
        greeting={greeting}
        theme={theme}
        avatarUrl={avatarUrl}
        profileMenuRef={profileMenuRef}
        profileMenuOpen={profileMenuOpen}
        setProfileMenuOpen={setProfileMenuOpen}
        menuHover={menuHover}
        setMenuHover={setMenuHover}
        onToggleTheme={onToggleTheme}
        profilePath={profilePath}
      />
      <AdminMetaCard meta={adminMeta} />
      <AdminActionsCard items={adminActions} />
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {adminKpis.map((k) => (
          <KpiCard key={k.label} kpi={k} />
        ))}
      </section>
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <AdminSalesCard items={adminPayments} />
        <AdminCrmCard stages={adminPipeline} />
      </section>
    </>
  );

  if (isAdminMode) {
    return roleLoading ? (
      <div
        className="flex min-h-[100dvh] w-full items-center justify-center text-sm text-text-secondary"
        style={{ fontFamily: THEME.fontFamily, background: dashboardBackground }}
      >
        Loading admin access...
      </div>
    ) : role !== 'admin' ? (
      <div
        className="flex min-h-[100dvh] w-full items-center justify-center px-4"
        style={{ fontFamily: THEME.fontFamily, background: dashboardBackground }}
      >
        <div className="w-full max-w-md rounded-2xl border border-border bg-white/90 p-6 text-center shadow-soft backdrop-blur">
          <div className="text-lg font-semibold text-text-primary">Admin access required</div>
          <p className="mt-2 text-sm text-text-secondary">
            Your account is set to member. Contact an admin to enable dashboard access.
          </p>
        </div>
      </div>
    ) : (
    <div
      className="h-full min-h-[100dvh] w-full"
      style={{
        fontFamily: THEME.fontFamily,
        background: dashboardBackground,
      }}
    >
      <div className="mx-auto flex h-[100dvh] max-w-[1400px] gap-6 p-4 md:p-6">
        <div className="hidden md:block">
          {!sidebarCollapsed ? (
            <Sidebar
              activeLabel={activeNavLabel}
              items={sidebarItems}
              supportItems={supportItems}
              notifications={notifications}
              onRemoveNotification={handleRemoveNotification}
              onToggleTheme={onToggleTheme}
              displayName={displayName}
              username={username}
              avatarUrl={avatarUrl}
              onCollapse={() => setSidebarCollapsed(true)}
            />
          ) : (
            <CollapsedSidebar
              activeLabel={activeNavLabel}
              items={sidebarItems}
              supportItems={supportItems}
              onExpand={() => setSidebarCollapsed(false)}
              onToggleTheme={onToggleTheme}
              displayName={displayName}
              avatarUrl={avatarUrl}
            />
          )}
        </div>

        {sidebarOpen ? (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
            <button
              type="button"
              className="absolute inset-0 bg-black/30"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="absolute inset-y-0 left-0 w-[320px] max-w-[92vw]">
              <Sidebar
                activeLabel={activeNavLabel}
                items={sidebarItems}
                supportItems={supportItems}
                notifications={notifications}
                onRemoveNotification={handleRemoveNotification}
                onClose={() => setSidebarOpen(false)}
                isDrawer
                onToggleTheme={onToggleTheme}
                displayName={displayName}
                username={username}
                avatarUrl={avatarUrl}
              />
            </div>
          </div>
        ) : null}

        <main className="flex min-w-0 flex-1 flex-col gap-5 overflow-y-auto pr-3 scrollbar-hide">
          <div className="sticky top-0 z-20 mb-2 flex w-full items-center justify-between gap-3 rounded-[18px] bg-white/80 px-4 py-3 shadow-sm backdrop-blur md:hidden">
            <div className="min-w-0">
              <div className="truncate text-base font-semibold text-text-primary">The N8N BD</div>
            </div>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-white/90 p-2 text-text-primary shadow-sm"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <SvgIcon>
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </SvgIcon>
            </button>
          </div>
          {adminContent}
        </main>

        <aside className="hidden w-[360px] shrink-0 xl:block">
          <div className="h-full rounded-2xl border border-border bg-white/70 p-5 shadow-sm backdrop-blur">
            <ActivityFeed items={filteredActivity} activeTab={feedTab} onTabChange={setFeedTab} />
          </div>
        </aside>
      </div>
    </div>
    );
  }

  return (
    <div
      className="h-full min-h-[100dvh] w-full"
      style={{
        fontFamily: THEME.fontFamily,
        background: dashboardBackground,
      }}
    >
      <div className="mx-auto flex h-[100dvh] max-w-[1400px] gap-6 p-4 md:p-6">
        <div className="hidden md:block">
          {!sidebarCollapsed ? (
            <Sidebar
              activeLabel={activeNavLabel}
              items={sidebarItems}
              supportItems={supportItems}
              notifications={notifications}
              onRemoveNotification={handleRemoveNotification}
              onToggleTheme={onToggleTheme}
              displayName={displayName}
              username={username}
              avatarUrl={avatarUrl}
              onCollapse={() => setSidebarCollapsed(true)}
            />
          ) : (
            <CollapsedSidebar
              activeLabel={activeNavLabel}
              items={sidebarItems}
              supportItems={supportItems}
              onExpand={() => setSidebarCollapsed(false)}
              onToggleTheme={onToggleTheme}
              displayName={displayName}
              avatarUrl={avatarUrl}
            />
          )}
        </div>

        {sidebarOpen ? (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
            <button
              type="button"
              className="absolute inset-0 bg-black/30"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="absolute inset-y-0 left-0 w-[320px] max-w-[92vw]">
              <Sidebar
                activeLabel={activeNavLabel}
                items={sidebarItems}
                supportItems={supportItems}
                notifications={notifications}
                onRemoveNotification={handleRemoveNotification}
                onClose={() => setSidebarOpen(false)}
                isDrawer
                onToggleTheme={onToggleTheme}
                displayName={displayName}
                username={username}
                avatarUrl={avatarUrl}
              />
            </div>
          </div>
        ) : null}

        <main className="flex min-w-0 flex-1 flex-col gap-5 overflow-y-auto pr-3 scrollbar-hide">
          <div className="sticky top-0 z-20 mb-2 flex w-full items-center justify-between gap-3 rounded-[18px] bg-white/80 px-4 py-3 shadow-sm backdrop-blur md:hidden">
            <div className="min-w-0">
              <div className="truncate text-base font-semibold text-text-primary">The N8N BD</div>
            </div>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-white/90 p-2 text-text-primary shadow-sm"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <SvgIcon>
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </SvgIcon>
            </button>
          </div>
          {isCourseView ? (
            <CoursePage />
          ) : isTemplatesView ? (
            <TemplatesPage />
          ) : isInstanceView ? (
            <N8nInstancePage integration={n8nIntegration} />
          ) : isShopView ? (
            <ShopPage />
          ) : isReferView ? (
            <ReferEarnPage />
          ) : isProgressionView ? (
            <ProgressionReportsPage />
          ) : isNotificationsView ? (
            <NotificationsPage />
          ) : isProfileView ? (
            <ProfileSettingsPage />
          ) : isSupportView ? (
            <SupportPage />
          ) : isSettingsView ? (
            <SettingsPage />
          ) : isLogoutView ? (
            <LogoutPage />
          ) : (
            <>
              <DashboardHeader
                title="Dashboard overview"
                subtitle="Track workflows, templates, and activity across your workspace."
                displayName={displayName}
                greeting={greeting}
                theme={theme}
                avatarUrl={avatarUrl}
                profileMenuRef={profileMenuRef}
                profileMenuOpen={profileMenuOpen}
                setProfileMenuOpen={setProfileMenuOpen}
                menuHover={menuHover}
                setMenuHover={setMenuHover}
                onToggleTheme={onToggleTheme}
                profilePath={profilePath}
              />

              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {kpis.map((k) => (
                  <KpiCard key={k.label} kpi={k} />
                ))}
              </section>

              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-text-primary">Platform pulse</div>
                  <div className="hidden items-center gap-2 sm:flex">
                    <button className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-text-secondary shadow-sm hover:bg-white/90">
                      Last 7 days
                    </button>
                    <button className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-text-secondary shadow-sm hover:bg-white/90">
                      Download report
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.7fr,1fr]">
                  <ChartCard
                    title="Platform uptime"
                    value="99.96%"
                    delta="+0.04%"
                    values={reachValues}
                    accent={THEME.colors.brand}
                  />
                  <div className="grid grid-cols-1 gap-4">
                    <ChartCard
                      title="Activation rate"
                      value="62.3%"
                      delta="+2.1%"
                      values={sharesValues}
                      accent={THEME.colors.cyan}
                      compact
                    />
                    <ChartCard
                      title="Support health"
                      value="4.6 / 5"
                      delta="+0.2"
                      values={newFollowersValues}
                      accent={THEME.colors.coral}
                      compact
                    />
                    <MetricListCard items={quickMetrics} />
                  </div>
                </div>
              </section>

              <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                <PostsList posts={posts} />
                <AudienceCard donutSegments={donutSegments} ageValues={ageValues} />
              </section>
            </>
          )}
        </main>

        <aside className="hidden w-[360px] shrink-0 xl:block">
          <div className="h-full rounded-2xl border border-border bg-white/70 p-5 shadow-sm backdrop-blur">
            <ActivityFeed items={filteredActivity} activeTab={feedTab} onTabChange={setFeedTab} />
          </div>
        </aside>
      </div>
    </div>
  );
}
