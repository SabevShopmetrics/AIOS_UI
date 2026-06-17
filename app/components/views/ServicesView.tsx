'use client';

import { Plus } from 'lucide-react';
import { cn } from '../../lib/cn';
import { timeAgo } from '../../lib/time';
import { ServiceIcon, serviceColor } from '../ServiceIcon';
import type { Service } from '../../lib/types';

interface Props {
  services: Service[];
}

export default function ServicesView({ services }: Props) {
  const connected = services.filter((s) => s.connected);
  const available = services.filter((s) => !s.connected);

  return (
    <div className="view-container fade-in">
      <div className="view-inner">
        <header className="view-header">
          <h2>Services</h2>
          <p>
            Integrations that extend your AIOS — tasks, comms, calendar,
            knowledge.
          </p>
        </header>

        <section className="view-section">
          <h3 className="label-mono mb-5">Connected · {connected.length}</h3>
          <div className="view-grid view-grid-4">
            {connected.map((s, i) => (
              <div
                key={s.id}
                className={cn(
                  'glass-card p-5 fade-in',
                  `stagger-${Math.min(i + 1, 6)}`
                )}
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${serviceColor(s.id)}18`, border: `1px solid ${serviceColor(s.id)}30` }}
                  >
                    <ServiceIcon id={s.id} size={15} />
                  </div>
                  <span className="text-sm font-medium text-[var(--text-1)] truncate">
                    {s.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse" />
                  <span className="text-[10px] font-mono text-[var(--text-3)]">
                    {s.lastSync ? timeAgo(s.lastSync) : 'synced'}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[var(--text-3)] mt-3 block uppercase">
                  {s.category}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="view-section">
          <h3 className="label-mono mb-5">Available · {available.length}</h3>
          <div className="view-grid view-grid-4">
            {available.map((s, i) => (
              <button
                key={s.id}
                className={cn(
                  'glass-card p-5 text-left opacity-60 hover:opacity-90 transition-opacity fade-in border-dashed',
                  `stagger-${Math.min(i + 1, 6)}`
                )}
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[var(--surface)] border border-[var(--border)] opacity-60">
                    <ServiceIcon id={s.id} size={15} />
                  </div>
                  <span className="text-sm font-medium text-[var(--text-2)] truncate">
                    {s.name}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono text-[var(--text-3)]">
                  <Plus size={10} />
                  add API key
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
