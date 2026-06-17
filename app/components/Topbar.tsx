'use client';
import { useEffect, useState } from 'react';
import type { NavId } from './Sidebar';
import type { Agent, CronJob, Service } from '../lib/types';

const LABELS: Record<NavId, string> = { dashboard:'Dashboard', chat:'Chat', agents:'Agents', skills:'Skills', memory:'Memory', services:'Services', schedules:'Schedules', settings:'Settings' };

interface Props { active: NavId; agents: Agent[]; crons: CronJob[]; services: Service[]; }

export default function Topbar({ active, agents, crons, services }: Props) {
  const [time, setTime] = useState('');
  useEffect(() => {
    const t = () => setTime(new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit', second:'2-digit' }));
    t(); const id = setInterval(t, 1000); return () => clearInterval(id);
  }, []);

  const running = agents.filter(a => a.status === 'running' || a.status === 'thinking').length;
  const activeCrons = crons.filter(c => c.status === 'active').length;
  const connected = services.filter(s => s.connected).length;

  return (
    <header style={{ height:56, background:'var(--surface)', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', padding:'0 24px', gap:16, flexShrink:0 }}>
      <span style={{ fontSize:14, fontWeight:500, color:'var(--text-1)' }}>{LABELS[active]}</span>
      <div style={{ flex:1 }} />

      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        {running > 0 && (
          <Chip color="var(--green)" bg="var(--green-dim)">
            <span className="pulse" style={{ width:5, height:5, borderRadius:'50%', background:'var(--green)', display:'inline-block', marginRight:5 }}/>
            {running} running
          </Chip>
        )}
        <Chip color="var(--amber)" bg="var(--amber-dim)">↻ {activeCrons} scheduled</Chip>
        <Chip color="var(--text-3)" bg="transparent" border>⬡ {connected} services</Chip>
        <span style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'var(--text-3)', minWidth:72, textAlign:'right' }}>{time}</span>
      </div>
    </header>
  );
}

function Chip({ children, color, bg, border }: { children: React.ReactNode; color: string; bg: string; border?: boolean }) {
  return (
    <div style={{ display:'flex', alignItems:'center', padding:'3px 10px', borderRadius:'var(--r-pill)', background:bg, border: border ? '1px solid var(--border)' : 'none', fontSize:11, color, fontFamily:'var(--font-mono)', whiteSpace:'nowrap' }}>
      {children}
    </div>
  );
}
