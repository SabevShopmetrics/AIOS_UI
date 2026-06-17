'use client';

import { cn } from '../../lib/cn';
import { timeUntil } from '../../lib/time';
import type { CronJob } from '../../lib/types';

const STATUS_COLOR: Record<CronJob['status'], string> = {
  active: 'var(--accent)',
  paused: 'var(--text-3)',
  error: 'var(--red)',
};

interface Props {
  crons: CronJob[];
}

export default function SchedulesView({ crons }: Props) {
  const active = crons.filter((c) => c.status === 'active');
  const paused = crons.filter((c) => c.status !== 'active');

  return (
    <div className="view-container fade-in">
      <div className="view-inner">
        <header className="view-header">
          <h2>Schedules</h2>
          <p>Autonomous skill cadence — jobs that run while you sleep.</p>
        </header>

        {active.length > 0 && (
          <section className="view-section">
            <h3 className="label-mono mb-5">Active · {active.length}</h3>
            <div className="view-grid">
              {active.map((c, i) => (
                <CronRow key={c.id} cron={c} index={i} />
              ))}
            </div>
          </section>
        )}

        {paused.length > 0 && (
          <section className="view-section">
            <h3 className="label-mono mb-5">Paused · {paused.length}</h3>
            <div className="view-grid">
              {paused.map((c, i) => (
                <CronRow key={c.id} cron={c} index={i} dimmed />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function CronRow({
  cron,
  index,
  dimmed,
}: {
  cron: CronJob;
  index: number;
  dimmed?: boolean;
}) {
  const color = STATUS_COLOR[cron.status];

  return (
    <div
      className={cn(
        'glass-card p-5 flex items-center gap-4 fade-in',
        `stagger-${Math.min(index + 1, 6)}`,
        dimmed && 'opacity-60'
      )}
    >
      <div
        className={cn(
          'w-2.5 h-2.5 rounded-full shrink-0',
          cron.status === 'active' && 'pulse'
        )}
        style={{ background: color }}
      />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-[var(--text-1)] mb-1">
          {cron.name}
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-[var(--text-3)]">
          <span>/{cron.skill}</span>
          <span>{cron.schedule}</span>
        </div>
      </div>
      <div className="text-right shrink-0 pl-4">
        {cron.nextRun && (
          <div className="font-mono text-xs text-[var(--text-2)] mb-1">
            {timeUntil(cron.nextRun)}
          </div>
        )}
        <span
          className="font-mono text-[10px] uppercase tracking-wider"
          style={{ color }}
        >
          {cron.status}
        </span>
      </div>
    </div>
  );
}
