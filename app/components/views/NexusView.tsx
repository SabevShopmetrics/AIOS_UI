'use client';

import {
  MessageCircle,
  Zap,
  Brain,
  Plug,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { cn } from '../../lib/cn';
import { timeUntil } from '../../lib/time';
import type { NavId } from '../../lib/nav';
import type { Agent, Skill, MemoryEntry, Service, CronJob } from '../../lib/types';

interface Props {
  agents: Agent[];
  skills: Skill[];
  memory: MemoryEntry[];
  services: Service[];
  crons: CronJob[];
  onNavigate: (nav: NavId) => void;
}

const ORBIT_RADIUS = 100;

export default function NexusView({
  agents,
  skills,
  memory,
  services,
  crons,
  onNavigate,
}: Props) {
  const running = agents.filter(
    (a) => a.status === 'running' || a.status === 'thinking'
  );
  const connected = services.filter((s) => s.connected);
  const activeCrons = crons.filter((c) => c.status === 'active');
  const highMem = memory.filter((m) => m.importance === 'high');

  return (
    <div className="view-container fade-in">
      <div className="view-inner">
        {/* Hero — orbital core */}
        <section className="flex flex-col items-center pt-6 pb-6 fade-in-scale">
          <p className="label-mono mb-5">System Nexus · Online</p>

          <div
            className="relative flex items-center justify-center w-full max-w-[300px] aspect-square"
          >
            <div className="nexus-orbit-ring nexus-orbit-ring-2 absolute" />
            <div className="nexus-orbit-ring absolute" />

            {agents.map((agent, i) => {
              const angle = (i / agents.length) * 2 * Math.PI - Math.PI / 2;
              const x = Math.cos(angle) * ORBIT_RADIUS;
              const y = Math.sin(angle) * ORBIT_RADIUS;
              const active =
                agent.status === 'running' || agent.status === 'thinking';

              return (
                <button
                  key={agent.id}
                  onClick={() => onNavigate('agents')}
                  className="absolute z-10 group"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  title={agent.name}
                >
                  <div
                    className={cn(
                      'w-11 h-11 rounded-full flex flex-col items-center justify-center transition-all duration-300',
                      'border backdrop-blur-md',
                      active ? 'pulse' : ''
                    )}
                    style={{
                      background: `${agent.color}18`,
                      borderColor: `${agent.color}44`,
                      boxShadow: active ? `0 0 24px ${agent.color}33` : 'none',
                    }}
                  >
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: agent.color }}
                    >
                      {agent.name[0]}
                    </span>
                  </div>
                  <span
                    className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: agent.color }}
                  >
                    {agent.name}
                  </span>
                </button>
              );
            })}

            <div className="nexus-core z-20">
              <div className="nexus-core-inner" />
            </div>
          </div>

          <div className="text-center mt-4 slide-up px-4">
            <h1 className="text-2xl font-semibold text-[var(--text-1)] tracking-tight mb-2">
              Your AI is awake
            </h1>
            <p className="text-sm text-[var(--text-2)] max-w-md mx-auto leading-relaxed">
              {running.length > 0
                ? `${running.length} agent${running.length > 1 ? 's' : ''} working · ${connected.length} services live`
                : `Hermes standing by · ${skills.length} skills ready · ${memory.length} memories loaded`}
            </p>
          </div>
        </section>

        {/* Quick stats */}
        <section className="view-section">
          <div className="view-grid view-grid-4">
            {[
              {
                label: 'Agents',
                value: agents.length,
                sub: `${running.length} active`,
                color: 'var(--accent)',
              },
              {
                label: 'Skills',
                value: skills.length,
                sub: `${skills.filter((s) => s.type === 'auto-gen').length} auto`,
                color: 'var(--sky)',
              },
              {
                label: 'Memory',
                value: memory.length,
                sub: `${highMem.length} critical`,
                color: 'var(--violet)',
              },
              {
                label: 'Services',
                value: connected.length,
                sub: `of ${services.length}`,
                color: 'var(--amber)',
              },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={cn('glass-card p-5 fade-in', `stagger-${i + 1}`)}
              >
                <div className="label-mono mb-3">{stat.label}</div>
                <div
                  className="font-mono text-2xl font-semibold leading-none"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-[var(--text-3)] mt-3">{stat.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Bento quick actions */}
        <section className="view-section">
          <div className="view-grid view-grid-3">
            <BentoCard
              icon={MessageCircle}
              title="Start a conversation"
              desc="Talk to Hermes or any agent in your swarm"
              accent="var(--accent)"
              onClick={() => onNavigate('chat')}
              delay="stagger-2"
            />
            <BentoCard
              icon={Zap}
              title="Run a skill"
              desc={`${skills.length} commands · morning coffee, pulse check, more`}
              accent="var(--sky)"
              onClick={() => onNavigate('skills')}
              delay="stagger-3"
            />
            <BentoCard
              icon={Brain}
              title="Browse memory"
              desc={`${memory.length} entries · preferences, facts, decisions`}
              accent="var(--violet)"
              onClick={() => onNavigate('memory')}
              delay="stagger-4"
            />
            <BentoCard
              icon={Plug}
              title="Connected services"
              desc={
                connected.map((s) => s.name).slice(0, 4).join(' · ') ||
                'No connections'
              }
              accent="var(--amber)"
              onClick={() => onNavigate('services')}
              className="col-span-2"
              delay="stagger-5"
            />
            <BentoCard
              icon={Clock}
              title="Upcoming schedules"
              desc={
                activeCrons[0]
                  ? `${activeCrons[0].name} ${timeUntil(activeCrons[0].nextRun)}`
                  : 'No active schedules'
              }
              accent="var(--accent)"
              onClick={() => onNavigate('schedules')}
              delay="stagger-6"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function BentoCard({
  icon: Icon,
  title,
  desc,
  accent,
  onClick,
  className,
  delay,
}: {
  icon: typeof MessageCircle;
  title: string;
  desc: string;
  accent: string;
  onClick: () => void;
  className?: string;
  delay?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'glass-card glass-card-interactive p-6 text-left fade-in group h-full',
        delay,
        className
      )}
    >
      <div className="flex items-start justify-between mb-5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${accent}18`, color: accent }}
        >
          <Icon size={18} />
        </div>
        <ArrowUpRight
          size={14}
          className="text-[var(--text-3)] opacity-0 group-hover:opacity-100 transition-opacity mt-1"
        />
      </div>
      <h3 className="text-sm font-medium text-[var(--text-1)] mb-3">{title}</h3>
      <p className="text-xs text-[var(--text-3)] leading-relaxed">{desc}</p>
    </button>
  );
}
