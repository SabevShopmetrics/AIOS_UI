'use client';

import { useEffect, useRef, useState } from 'react';
import { Sparkles, ArrowUp, Slash } from 'lucide-react';
import { cn } from '../lib/cn';
import type { NavId } from '../lib/nav';

interface Props {
  onNavigate: (nav: NavId) => void;
  onExpandChat: () => void;
  onOpenPalette: () => void;
  placeholder?: string;
}

export default function OmniBar({
  onNavigate,
  onExpandChat,
  onOpenPalette,
  placeholder = 'Ask anything, run a skill, or navigate…',
}: Props) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const submit = () => {
    const v = value.trim();
    if (!v) return;
    if (v.startsWith('/')) {
      onNavigate('skills');
    } else {
      onNavigate('chat');
      onExpandChat();
    }
    setValue('');
    setFocused(false);
    inputRef.current?.blur();
  };

  return (
    <div className="w-full max-w-2xl">
      <div
        className={cn(
          'flex items-center gap-3 px-4 py-3 rounded-2xl glass-strong transition-all duration-300',
          focused &&
            'border-[var(--border-glow)] shadow-[0_0_40px_rgba(110,231,183,0.08)]'
        )}
      >
        <Sparkles
          size={16}
          className={cn(
            'shrink-0 transition-colors',
            focused ? 'text-[var(--accent)]' : 'text-[var(--text-3)]'
          )}
        />

        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              submit();
            }
            if (e.key === 'Escape') {
              setValue('');
              inputRef.current?.blur();
            }
          }}
          placeholder={placeholder}
          className="flex-1 bg-transparent border-none outline-none text-sm text-[var(--text-1)] placeholder:text-[var(--text-3)] min-w-0"
        />

        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <kbd
            onClick={onOpenPalette}
            className="px-1.5 py-0.5 rounded text-[10px] font-mono text-[var(--text-3)] border border-[var(--border)] bg-[var(--surface)] cursor-pointer hover:text-[var(--text-2)]"
          >
            ⌘K
          </kbd>
          <kbd className="px-1.5 py-0.5 rounded text-[10px] font-mono text-[var(--text-3)] border border-[var(--border)] bg-[var(--surface)]">
            <Slash size={10} className="inline" />
          </kbd>
        </div>

        <button
          onClick={submit}
          disabled={!value.trim()}
          className={cn(
            'shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all',
            value.trim()
              ? 'bg-[var(--accent)] text-[#030304] hover:brightness-110'
              : 'bg-[var(--surface)] text-[var(--text-3)]'
          )}
          aria-label="Submit"
        >
          <ArrowUp size={16} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
