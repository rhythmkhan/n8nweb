import React from 'react';
import BlurText from '../components/BlurText';

const StatusPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] rounded-[28px] border border-border/70 bg-white/75 px-4 sm:px-6 pb-14 md:pb-16 pt-24 shadow-soft backdrop-blur md:pt-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Status</p>
          <BlurText text="System Status" tag="h1" className="text-3xl font-bold text-text-primary sm:text-4xl" />
          <p className="max-w-2xl text-base text-text-secondary">
            Current uptime, service updates, and scheduled maintenance notices.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-text-primary">Platform status</div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Operational
            </span>
          </div>
          <div className="mt-3 text-sm text-text-secondary">
            All systems are running normally. No incidents reported in the last 24 hours.
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusPage;
