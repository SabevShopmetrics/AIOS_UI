'use client';

import { useEffect, useState } from 'react';
import Dock from './Dock';
import StatusBar from './StatusBar';
import OmniBar from './OmniBar';
import CommandPalette from './CommandPalette';
import type { NavId } from '../lib/nav';
import type { Agent, Skill, CronJob, Service } from '../lib/types';

interface Props {
  nav: NavId;
  setNav: (v: NavId) => void;
  agents: Agent[];
  skills: Skill[];
  crons: CronJob[];
  services: Service[];
  onExpandChat: () => void;
  onRunSkill: (trigger: string) => void;
  children: React.ReactNode;
}

export default function Shell({
  nav,
  setNav,
  agents,
  skills,
  crons,
  services,
  onExpandChat,
  onRunSkill,
  children,
}: Props) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="shell">
      <div className="ambient-bg">
        <div className="ambient-grid" />
      </div>

      <StatusBar
        active={nav}
        agents={agents}
        crons={crons}
        services={services}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="shell-main">{children}</main>

      <footer className="shell-chrome">
        <div className="shell-chrome-inner">
          <OmniBar
            onNavigate={setNav}
            onExpandChat={onExpandChat}
            onOpenPalette={() => setPaletteOpen(true)}
          />
          <Dock active={nav} setActive={setNav} />
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={setNav}
        onRunSkill={onRunSkill}
        skills={skills}
      />
    </div>
  );
}
