'use client';

import { cn } from '../../lib/cn';
import { timeAgo } from '../../lib/time';
import type { Agent } from '../../lib/types';

const STATUS: Record<Agent['status'], { color: string; label: string }> = {
  idle: { color: 'var(--text-3)', label: 'idle' },
  thinking: { color: 'var(--amber)', label: 'thinking' },
  running: { color: 'var(--accent)', label: 'running' },
  error: { color: 'var(--red)', label: 'error' },
};

interface Props {
  agents: Agent[];
}

export default function AgentsView({ agents }: Props) {
  return (
    <div className="view-container fade-in">
      <div className="view-inner">
        <header className="view-header">
          <h2>Agents</h2>
          <p>
            Your multi-agent swarm — each with a soul, model, and skill set.
          </p>
        </header>

        <div className="view-grid">
          {agents.map((agent, i) => {
            const st = STATUS[agent.status];
            const active =
              agent.status === 'running' || agent.status === 'thinking';

            return (
              <article
                key={agent.id}
                className={cn(
                  'glass-card overflow-hidden fade-in',
                  `stagger-${Math.min(i + 1, 6)}`
                )}
              >
                <div className="flex">
                  <div
                    className="w-1 shrink-0"
                    style={{ background: agent.color }}
                  />
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={cn(
                          'w-11 h-11 rounded-full flex items-center justify-center font-mono text-sm font-bold shrink-0',
                          active && 'pulse'
                        )}
                        style={{
                          background: `${agent.color}18`,
                          color: agent.color,
                          border: `1px solid ${agent.color}44`,
                        }}
                      >
                        {agent.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-medium text-[var(--text-1)]">
                            {agent.name}
                          </h3>
                          <span
                            className="font-mono text-[10px] uppercase tracking-wider"
                            style={{ color: st.color }}
                          >
                            {st.label}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-3)] font-mono mt-1">
                          {agent.model}
                        </p>
                      </div>
                      <div className="text-right shrink-0 pl-4">
                        <div className="font-mono text-lg font-semibold text-[var(--text-1)]">
                          {agent.tasksCompleted}
                        </div>
                        <div className="text-[10px] text-[var(--text-3)] uppercase tracking-wider">
                          tasks
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-[var(--text-2)] mb-5 leading-relaxed">
                      {agent.description}
                    </p>

                    <blockquote
                      className="rounded-xl px-5 py-4 mb-5 text-sm italic text-[var(--text-2)] border-l-2 leading-relaxed"
                      style={{
                        background: 'var(--surface)',
                        borderColor: agent.color,
                      }}
                    >
                      &ldquo;{agent.soul}&rdquo;
                    </blockquote>

                    <div className="flex flex-wrap gap-2">
                      {agent.skills.map((s) => (
                        <span
                          key={s}
                          className="font-mono text-[10px] px-2.5 py-1 rounded-full"
                          style={{
                            background: `${agent.color}14`,
                            color: agent.color,
                            border: `1px solid ${agent.color}28`,
                          }}
                        >
                          /{s}
                        </span>
                      ))}
                    </div>

                    {agent.lastActive && (
                      <p className="text-[11px] text-[var(--text-3)] mt-4 font-mono">
                        Last active {timeAgo(agent.lastActive)}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
