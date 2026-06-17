'use client';

import { Zap, Sparkles } from 'lucide-react';
import { cn } from '../../lib/cn';
import { timeAgo } from '../../lib/time';
import type { Skill } from '../../lib/types';

interface Props {
  skills: Skill[];
  onRunSkill: (trigger: string) => void;
}

export default function SkillsView({ skills, onRunSkill }: Props) {
  const manual = skills.filter((s) => s.type === 'manual');
  const auto = skills.filter((s) => s.type === 'auto-gen');

  return (
    <div className="view-container fade-in">
      <div className="view-inner">
        <header className="view-header">
          <h2>Skills</h2>
          <p>Commands and automations — click to launch in chat.</p>
        </header>

        <SkillSection
          title="Manual skills"
          icon={Zap}
          color="var(--accent)"
          skills={manual}
          onRunSkill={onRunSkill}
        />
        <SkillSection
          title="Auto-generated"
          icon={Sparkles}
          color="var(--sky)"
          skills={auto}
          onRunSkill={onRunSkill}
        />
      </div>
    </div>
  );
}

function SkillSection({
  title,
  icon: Icon,
  color,
  skills,
  onRunSkill,
}: {
  title: string;
  icon: typeof Zap;
  color: string;
  skills: Skill[];
  onRunSkill: (trigger: string) => void;
}) {
  if (!skills.length) return null;

  return (
    <section className="view-section">
      <div className="flex items-center gap-2 mb-5">
        <Icon size={14} style={{ color }} />
        <h3 className="label-mono">{title}</h3>
        <span className="text-[10px] font-mono text-[var(--text-3)]">
          {skills.length}
        </span>
      </div>

      <div className="view-grid">
        {skills.map((sk, i) => (
          <button
            key={sk.id}
            onClick={() => onRunSkill(sk.triggers[0])}
            className={cn(
              'glass-card glass-card-interactive p-5 flex items-center gap-4 text-left fade-in w-full',
              `stagger-${Math.min(i + 1, 6)}`
            )}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${color}18`, color }}
            >
              <Icon size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-[var(--text-1)]">
                  {sk.name}
                </span>
                <span
                  className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                  style={{ background: `${color}14`, color }}
                >
                  /{sk.id}
                </span>
              </div>
              <p className="text-xs text-[var(--text-3)] line-clamp-2 leading-relaxed">
                {sk.description}
              </p>
            </div>
            <div className="text-right shrink-0 pl-2">
              <div className="font-mono text-sm text-[var(--text-1)]">
                {sk.timesRun}×
              </div>
              {sk.lastUsed && (
                <div className="text-[10px] text-[var(--text-3)] font-mono mt-0.5">
                  {timeAgo(sk.lastUsed)}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
