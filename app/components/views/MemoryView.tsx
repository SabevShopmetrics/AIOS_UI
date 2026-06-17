'use client';

import { cn } from '../../lib/cn';
import { timeAgo } from '../../lib/time';
import type { MemoryEntry } from '../../lib/types';

const TYPES = ['preference', 'fact', 'decision', 'task'] as const;
const IMP = {
  high: 'var(--accent)',
  medium: 'var(--amber)',
  low: 'var(--text-3)',
};

const TYPE_COLORS: Record<(typeof TYPES)[number], string> = {
  preference: 'var(--violet)',
  fact: 'var(--sky)',
  decision: 'var(--accent)',
  task: 'var(--amber)',
};

interface Props {
  memory: MemoryEntry[];
}

export default function MemoryView({ memory }: Props) {
  return (
    <div className="view-container fade-in">
      <div className="view-inner">
        <header className="view-header">
          <h2>Memory</h2>
          <p>
            What AIOS knows about you — preferences, facts, decisions, and
            tasks.
          </p>
        </header>

        <div className="relative pl-1">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--border)]" />

          {TYPES.map((type) => {
            const items = memory.filter((m) => m.type === type);
            if (!items.length) return null;

            return (
              <section key={type} className="view-section">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-3.5 h-3.5 rounded-full border-2 border-[var(--bg)] z-10 shrink-0"
                    style={{ background: TYPE_COLORS[type] }}
                  />
                  <h3 className="label-mono" style={{ color: TYPE_COLORS[type] }}>
                    {type}
                  </h3>
                </div>

                <div className="space-y-3 pl-7">
                  {items.map((m, i) => (
                    <article
                      key={m.id}
                      className={cn(
                        'glass-card p-5 fade-in',
                        `stagger-${Math.min(i + 1, 6)}`
                      )}
                    >
                      <div className="flex gap-4">
                        <div
                          className="w-0.5 rounded-full shrink-0 self-stretch"
                          style={{ background: IMP[m.importance] }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[var(--text-1)] leading-relaxed mb-3">
                            {m.content}
                          </p>
                          <div className="flex items-center gap-4 text-[11px] font-mono text-[var(--text-3)]">
                            <span>via {m.source}</span>
                            <span>{timeAgo(m.timestamp)}</span>
                            <span
                              className="uppercase tracking-wider"
                              style={{ color: IMP[m.importance] }}
                            >
                              {m.importance}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
