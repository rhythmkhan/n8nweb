import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import BlurText from '../components/BlurText';
import { notificationsSeed } from '../data/notifications';

const NotificationsPage: React.FC = () => {
  const location = useLocation();
  const focusId = new URLSearchParams(location.search).get('focus');

  useEffect(() => {
    if (!focusId) return;
    const element = document.getElementById(`notification-${focusId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusId]);

  return (
    <div className="min-h-[70vh] px-4 pb-12 pt-10 sm:px-6 md:pb-14 md:pt-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Inbox</p>
          <BlurText
            text="Notifications"
            tag="h1"
            className="text-3xl font-bold text-text-primary sm:text-4xl"
          />
          <p className="max-w-2xl text-base text-text-secondary">
            Stay up to date with workflow alerts, provisioning updates, and system notices.
          </p>
        </div>

        <div className="grid gap-4">
          {notificationsSeed.map((alert) => {
            const isFocused = focusId === alert.id;
            return (
            <motion.article
              key={alert.id}
              id={`notification-${alert.id}`}
              className={`rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur ${
                isFocused ? 'ring-2 ring-accent-violet/40' : ''
              }`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-text-primary">{alert.title}</h2>
                <span className="text-xs font-semibold text-text-secondary">{alert.time}</span>
              </div>
              <p className="mt-2 text-sm text-text-secondary">{alert.detail}</p>
            </motion.article>
          )})}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
