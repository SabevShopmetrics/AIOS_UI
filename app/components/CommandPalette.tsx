'use client';

import { useEffect, useRef, useState } from 'react';
import {
  LayoutGrid,
  MessageCircle,
  Bot,
  Zap,
  Brain,
  Plug,
  Clock,
  Settings,
  Search,
} from 'lucide-react';
import { cn } from '../lib/cn';
import { NAV_ITEMS, NAV_LABELS, type NavId } from '../lib/nav';
import type { Skill } from '../lib/types';

const ICONS: Record<NavId, typeof LayoutGrid> = {
  dashboard: LayoutGrid,
  chat: MessageCircle,
  agents: Bot,
  skills: Zap,
  memory: Brain,
  services: Plug,
  schedules: Clock,
  settings: Settings,
};

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (nav: NavId) => void;
  onRunSkill: (trigger: string) => void;
  skills: Skill[];
}

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
  onRunSkill,
  skills,
}: Props) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const navItems = NAV_ITEMS.map((n) => ({
    type: 'nav' as const,
    id: n.id,
    label: n.label,
    hint: n.hint,
    search: `${n.label} ${n.hint}`.toLowerCase(),
  }));

  const skillItems = skills.map((s) => ({
    type: 'skill' as const,
    id: s.id,
    label: s.name,
    hint: s.description,
    trigger: s.triggers[0],
    search: `${s.name} ${s.description} ${s.triggers.join(' ')}`.toLowerCase(),
  }));

  const allItems = [...navItems, ...skillItems];
  const q = query.toLowerCase().trim();
  const filtered = q
    ? allItems.filter((item) => item.search.includes(q))
    : allItems;

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, filtered.length - 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      }
      if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault();
        const item = filtered[selected];
        if (item.type === 'nav') {
          onNavigate(item.id);
        } else {
          onRunSkill(item.trigger);
          onNavigate('chat');
        }
        onClose();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, filtered, selected, onClose, onNavigate, onRunSkill]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh] px-4"
      style={{ animation: 'overlayIn 150ms ease both' }}
      onClick={onClose}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-hidden
      />
      <div
        className="relative w-full max-w-lg glass-strong rounded-2xl overflow-hidden modal-in shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Command palette"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)]">
          <Search size={16} className="text-[var(--text-3)] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a view or run a skill…"
            className="flex-1 bg-transparent border-none outline-none text-sm text-[var(--text-1)] placeholder:text-[var(--text-3)]"
          />
          <kbd className="px-1.5 py-0.5 rounded text-[10px] font-mono text-[var(--text-3)] border border-[var(--border)]">
            esc
          </kbd>
        </div>

        <ul className="max-h-[320px] overflow-auto py-2">
          {filtered.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-[var(--text-3)]">
              No results for &ldquo;{query}&rdquo;
            </li>
          )}
          {filtered.map((item, i) => {
            const Icon =
              item.type === 'nav' ? ICONS[item.id] : Zap;
            const isSelected = i === selected;
            return (
              <li key={`${item.type}-${item.id}`}>
                <button
                  onMouseEnter={() => setSelected(i)}
                  onClick={() => {
                    if (item.type === 'nav') {
                      onNavigate(item.id);
                    } else {
                      onRunSkill(item.trigger);
                      onNavigate('chat');
                    }
                    onClose();
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors',
                    isSelected ? 'bg-[var(--accent-dim)]' : 'hover:bg-[var(--surface-hover)]'
                  )}
                >
                  <div
                    className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                      isSelected
                        ? 'bg-[var(--accent)]/20 text-[var(--accent)]'
                        : 'bg-[var(--surface)] text-[var(--text-3)]'
                    )}
                  >
                    <Icon size={15} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-[var(--text-1)]">{item.label}</div>
                    <div className="text-xs text-[var(--text-3)] truncate">{item.hint}</div>
                  </div>
                  <span className="text-[10px] font-mono text-[var(--text-3)] uppercase">
                    {item.type === 'nav' ? NAV_LABELS[item.id] : 'skill'}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
