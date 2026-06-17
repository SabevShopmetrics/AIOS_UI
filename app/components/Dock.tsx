'use client';

import {
  LayoutGrid,
  MessageCircle,
  Bot,
  Zap,
  Brain,
  Plug,
  Clock,
  Settings,
} from 'lucide-react';
import { cn } from '../lib/cn';
import type { NavId } from '../lib/nav';

const DOCK: { id: NavId; icon: typeof LayoutGrid; label: string }[] = [
  { id: 'dashboard', icon: LayoutGrid, label: 'Nexus' },
  { id: 'chat', icon: MessageCircle, label: 'Converse' },
  { id: 'agents', icon: Bot, label: 'Agents' },
  { id: 'skills', icon: Zap, label: 'Skills' },
  { id: 'memory', icon: Brain, label: 'Memory' },
  { id: 'services', icon: Plug, label: 'Services' },
  { id: 'schedules', icon: Clock, label: 'Schedules' },
];

interface Props {
  active: NavId;
  setActive: (v: NavId) => void;
}

export default function Dock({ active, setActive }: Props) {
  return (
    <nav
      className="flex items-center gap-1.5 px-2.5 py-2 rounded-2xl glass-strong shadow-xl w-fit mx-auto"
      aria-label="Main navigation"
    >
      {DOCK.map(({ id, icon: Icon, label }) => {
        const on = active === id;
        return (
          <button
            key={id}
            onClick={() => setActive(id)}
            title={label}
            aria-label={label}
            aria-current={on ? 'page' : undefined}
            className={cn(
              'relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200',
              on
                ? 'bg-[var(--accent-dim)] text-[var(--accent)]'
                : 'text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-[var(--surface-hover)]'
            )}
          >
            <Icon size={18} strokeWidth={on ? 2.2 : 1.8} />
            {on && (
              <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--accent)]" />
            )}
          </button>
        );
      })}

      <div className="w-px h-6 bg-[var(--border)] mx-0.5" />

      <button
        onClick={() => setActive('settings')}
        title="Settings"
        aria-label="Settings"
        aria-current={active === 'settings' ? 'page' : undefined}
        className={cn(
          'flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200',
          active === 'settings'
            ? 'bg-[var(--accent-dim)] text-[var(--accent)]'
            : 'text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-[var(--surface-hover)]'
        )}
      >
        <Settings size={18} strokeWidth={active === 'settings' ? 2.2 : 1.8} />
      </button>
    </nav>
  );
}
