'use client';

import { useEffect, useState } from 'react';
import { cn } from '../lib/cn';
import type { Agent, CronJob, Service } from '../lib/types';
import { NAV_LABELS, type NavId } from '../lib/nav';

interface Props {
  active: NavId;
  agents: Agent[];
  crons: CronJob[];
  services: Service[];
  onOpenPalette: () => void;
}

export default function StatusBar({
  active,
  agents,
  crons,
  services,
  onOpenPalette,
}: Props) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const running = agents.filter(
    (a) => a.status === 'running' || a.status === 'thinking'
  ).length;
  const activeCrons = crons.filter((c) => c.status === 'active').length;
  const connected = services.filter((s) => s.connected).length;

  return (
    <header className="shell-header">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-dim)] border border-[var(--accent)]/30 flex items-center justify-center">
            <span className="font-mono text-xs font-bold text-[var(--accent)]">A</span>
          </div>
          <span className="text-sm font-medium text-[var(--text-1)] tracking-tight">
            AIOS
          </span>
        </div>
        <div className="w-px h-4 bg-[var(--border)] shrink-0" />
        <span className="text-sm text-[var(--text-2)] truncate">
          {NAV_LABELS[active]}
        </span>
      </div>

      <div className="flex-1 min-w-[var(--space-4)]" />

      <div className="hidden sm:flex items-center gap-2 shrink-0">
        {running > 0 && (
          <span className="badge badge-live">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse" />
            {running} active
          </span>
        )}
        <span className="badge badge-muted">{activeCrons} scheduled</span>
        <span className="badge badge-muted">{connected} connected</span>
      </div>

      <button
        onClick={onOpenPalette}
        className={cn(
          'hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg ml-4 shrink-0',
          'text-[var(--text-3)] text-xs font-mono',
          'border border-[var(--border)] bg-[var(--surface)]',
          'hover:border-[var(--border-act)] hover:text-[var(--text-2)] transition-colors'
        )}
      >
        <span>⌘K</span>
        <span className="text-[var(--text-3)]">Command</span>
      </button>

      <time className="font-mono text-xs text-[var(--text-3)] tabular-nums min-w-[72px] text-right ml-4 shrink-0">
        {time}
      </time>
    </header>
  );
}
