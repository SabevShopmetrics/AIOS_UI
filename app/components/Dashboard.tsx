'use client';
import { useState } from 'react';
import type { Agent, Skill, MemoryEntry, Service, CronJob, Message } from '../lib/types';
import Modal from './Modal';
import ChatInner from './ChatInner';

interface Props { agents: Agent[]; skills: Skill[]; memory: MemoryEntry[]; services: Service[]; crons: CronJob[]; }
type ModalId = 'agents' | 'skills' | 'memory' | 'services' | 'schedules' | 'chat' | null;

function timeAgo(d?: Date) {
  if (!d) return '—';
  const s = Math.floor((Date.now() - d.getTime()) / 1000);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s/60)}m ago`;
  if (s < 86400) return `${Math.floor(s/3600)}h ago`;
  return `${Math.floor(s/86400)}d ago`;
}
function timeUntil(d?: Date) {
  if (!d) return '—';
  const s = Math.floor((d.getTime() - Date.now()) / 1000);
  if (s < 0) return 'now';
  if (s < 3600) return `in ${Math.floor(s/60)}m`;
  if (s < 86400) return `in ${Math.floor(s/3600)}h`;
  return `in ${Math.floor(s/86400)}d`;
}

/* ─── Shared card shell ─── */
function DashCard({ children, onClick, accent, span2 }: { children: React.ReactNode; onClick?: () => void; accent?: string; span2?: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov && onClick ? 'var(--card-hover)' : 'var(--card)',
        border: `1px solid ${hov && onClick ? 'var(--border-act)' : 'var(--border)'}`,
        borderRadius:'var(--r-lg)',
        padding:'18px 20px',
        cursor: onClick ? 'pointer' : 'default',
        transition:'background 120ms, border-color 120ms',
        position:'relative',
        overflow:'hidden',
        gridColumn: span2 ? 'span 2' : undefined,
        ...(accent ? { borderTop:`2px solid ${accent}` } : {}),
      }}
    >
      {children}
      {onClick && (
        <div style={{ position:'absolute', top:16, right:16, fontSize:11, color:'var(--text-3)', opacity: hov ? 1 : 0, transition:'opacity 120ms' }}>open ↗</div>
      )}
    </div>
  );
}

function CardLabel({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:12 }}>{children}</div>;
}

function Divider() {
  return <div style={{ height:1, background:'var(--border)', margin:'10px 0' }} />;
}

/* ─── Modal contents ─── */
function AgentsModal({ agents }: { agents: Agent[] }) {
  const STATUS = { idle:{c:'var(--text-3)',l:'idle'}, thinking:{c:'var(--amber)',l:'thinking'}, running:{c:'var(--green)',l:'running'}, error:{c:'var(--red)',l:'error'} };
  return (
    <div style={{ display:'grid', gap:12 }}>
      {agents.map(a => {
        const st = STATUS[a.status];
        return (
          <div key={a.id} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', overflow:'hidden' }}>
            <div style={{ display:'flex', gap:0 }}>
              <div style={{ width:3, background:a.color, flexShrink:0 }}/>
              <div style={{ flex:1, padding:'14px 16px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
                  <span style={{ fontSize:13, fontWeight:500, color:'var(--text-1)' }}>{a.name}</span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color:st.c, letterSpacing:'.06em', textTransform:'uppercase' }}>{st.l}</span>
                  <span style={{ marginLeft:'auto', fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)' }}>{a.model}</span>
                </div>
                <p style={{ fontSize:12, color:'var(--text-2)', marginBottom:10 }}>{a.description}</p>
                <div style={{ background:'var(--card)', borderRadius:8, padding:'8px 12px', marginBottom:10 }}>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)', marginBottom:3 }}>SOUL</div>
                  <div style={{ fontSize:12, color:'var(--text-2)', fontStyle:'italic' }}>"{a.soul}"</div>
                </div>
                <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                  {a.skills.map(s => (
                    <span key={s} style={{ fontFamily:'var(--font-mono)', fontSize:10, padding:'2px 8px', borderRadius:'var(--r-pill)', background:`${a.color}18`, color:a.color, border:`1px solid ${a.color}33` }}>/{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SkillsModal({ skills }: { skills: Skill[] }) {
  return (
    <div style={{ display:'grid', gap:8 }}>
      {skills.map(sk => (
        <div key={sk.id} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'12px 16px', display:'flex', alignItems:'center', gap:14 }}>
          <div style={{ width:32, height:32, borderRadius:8, flexShrink:0, background: sk.type==='auto-gen' ? 'var(--blue-dim)' : 'var(--green-dim)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, color: sk.type==='auto-gen' ? 'var(--blue)' : 'var(--green)' }}>
            {sk.type==='auto-gen' ? '◆' : '◈'}
          </div>
          <div style={{ flex:1 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:2 }}>
              <span style={{ fontSize:13, fontWeight:500, color:'var(--text-1)' }}>{sk.name}</span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:9, padding:'1px 6px', borderRadius:'var(--r-pill)', background: sk.type==='auto-gen' ? 'var(--blue-dim)' : 'var(--green-dim)', color: sk.type==='auto-gen' ? 'var(--blue)' : 'var(--green)' }}>{sk.type.toUpperCase()}</span>
            </div>
            <p style={{ fontSize:11, color:'var(--text-2)' }}>{sk.description}</p>
          </div>
          <div style={{ textAlign:'right', flexShrink:0 }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:12, color:'var(--text-1)' }}>{sk.timesRun}×</div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)' }}>{timeAgo(sk.lastUsed)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function MemoryModal({ memory }: { memory: MemoryEntry[] }) {
  const IMP = { high:'var(--green)', medium:'var(--amber)', low:'var(--border-act)' };
  const groups = ['preference','fact','decision','task'] as const;
  return (
    <div>
      {groups.map(type => {
        const items = memory.filter(m => m.type === type);
        if (!items.length) return null;
        return (
          <div key={type} style={{ marginBottom:20 }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:8 }}>{type}</div>
            <div style={{ display:'grid', gap:6 }}>
              {items.map(m => (
                <div key={m.id} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'10px 14px', display:'flex', gap:12 }}>
                  <div style={{ width:3, borderRadius:2, background:IMP[m.importance], flexShrink:0, alignSelf:'stretch' }}/>
                  <div style={{ flex:1 }}>
                    <p style={{ fontSize:13, color:'var(--text-1)', lineHeight:1.6, marginBottom:4 }}>{m.content}</p>
                    <div style={{ display:'flex', gap:10 }}>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)' }}>via {m.source}</span>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)' }}>{timeAgo(m.timestamp)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ServicesModal({ services }: { services: Service[] }) {
  const conn = services.filter(s => s.connected);
  const avail = services.filter(s => !s.connected);
  return (
    <div>
      <div style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:10 }}>Connected ({conn.length})</div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))', gap:8, marginBottom:24 }}>
        {conn.map(s => (
          <div key={s.id} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'12px 14px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
              <span style={{ fontSize:15 }}>{s.icon}</span>
              <span style={{ fontSize:12, fontWeight:500, color:'var(--text-1)' }}>{s.name}</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:5 }}>
              <div style={{ width:5, height:5, borderRadius:'50%', background:'var(--green)' }}/>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)' }}>{timeAgo(s.lastSync)}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:10 }}>Available ({avail.length})</div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))', gap:8 }}>
        {avail.map(s => (
          <div key={s.id} style={{ background:'var(--surface)', border:'1px dashed var(--border)', borderRadius:'var(--r-md)', padding:'12px 14px', opacity:.55 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
              <span style={{ fontSize:15, color:'var(--text-3)' }}>{s.icon}</span>
              <span style={{ fontSize:12, fontWeight:500, color:'var(--text-2)' }}>{s.name}</span>
            </div>
            <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)' }}>add API key</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SchedulesModal({ crons }: { crons: CronJob[] }) {
  return (
    <div style={{ display:'grid', gap:8 }}>
      {crons.map(c => (
        <div key={c.id} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'14px 16px', display:'flex', alignItems:'center', gap:14 }}>
          <div style={{ width:8, height:8, borderRadius:'50%', flexShrink:0, background: c.status==='active' ? 'var(--green)' : c.status==='error' ? 'var(--red)' : 'var(--border-act)' }} className={c.status==='active' ? 'pulse' : ''}/>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, fontWeight:500, color:'var(--text-1)', marginBottom:3 }}>{c.name}</div>
            <div style={{ display:'flex', gap:10 }}>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'var(--text-3)' }}>/{c.skill}</span>
              <span style={{ fontSize:11, color:'var(--text-3)' }}>{c.schedule}</span>
            </div>
          </div>
          <div style={{ textAlign:'right', flexShrink:0 }}>
            {c.nextRun && <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'var(--text-2)', marginBottom:2 }}>{timeUntil(c.nextRun)}</div>}
            <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color: c.status==='active' ? 'var(--green)' : 'var(--text-3)' }}>{c.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Main Dashboard ─── */
export default function Dashboard({ agents, skills, memory, services, crons }: Props) {
  const [modal, setModal] = useState<ModalId>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  const running    = agents.filter(a => a.status === 'running' || a.status === 'thinking');
  const connected  = services.filter(s => s.connected);
  const activeCron = crons.filter(c => c.status === 'active');
  const manualSkills = skills.filter(s => s.type === 'manual');
  const autoSkills   = skills.filter(s => s.type === 'auto-gen');

  return (
    <div style={{ flex:1, overflow:'auto', padding:'24px 28px' }}>
      {/* ── GRID ── */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:14, maxWidth:1200 }}>

        {/* 1 — Agents */}
        <DashCard onClick={() => setModal('agents')} accent="var(--green)">
          <CardLabel>Agents</CardLabel>
          <div style={{ marginBottom:14 }}>
            {agents.map(a => (
              <div key={a.id} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8, padding:'8px 10px', background:'var(--surface)', borderRadius:'var(--r-sm)', border:'1px solid var(--border)' }}>
                <div style={{ width:8, height:8, borderRadius:'50%', background:a.color, flexShrink:0 }} className={a.status==='running'||a.status==='thinking' ? 'pulse' : ''}/>
                <span style={{ flex:1, fontSize:12, fontWeight:500, color:'var(--text-1)' }}>{a.name}</span>
                <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color: a.status==='idle' ? 'var(--text-3)' : a.status==='running'||a.status==='thinking' ? 'var(--green)' : 'var(--red)', textTransform:'uppercase' }}>{a.status}</span>
              </div>
            ))}
          </div>
          <Divider/>
          <Row label="running" value={String(running.length)} color="var(--green)"/>
          <Row label="total tasks" value={String(agents.reduce((s,a)=>s+a.tasksCompleted,0))}/>
        </DashCard>

        {/* 2 — Skills */}
        <DashCard onClick={() => setModal('skills')} accent="var(--blue)">
          <CardLabel>Skills</CardLabel>
          <div style={{ display:'flex', gap:10, marginBottom:14 }}>
            <BigStat value={String(manualSkills.length)} label="manual"/>
            <BigStat value={String(autoSkills.length)} label="auto-gen" color="var(--blue)"/>
          </div>
          <Divider/>
          {skills.slice(0,4).map(sk => (
            <div key={sk.id} style={{ display:'flex', alignItems:'center', gap:8, padding:'5px 0' }}>
              <span style={{ fontSize:12, flex:1, color:'var(--text-2)', overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis' }}>{sk.name}</span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'var(--text-3)', flexShrink:0 }}>{sk.timesRun}×</span>
            </div>
          ))}
        </DashCard>

        {/* 3 — Memory */}
        <DashCard onClick={() => setModal('memory')} accent="var(--amber)">
          <CardLabel>Memory</CardLabel>
          <div style={{ display:'flex', gap:10, marginBottom:14 }}>
            <BigStat value={String(memory.length)} label="entries"/>
            <BigStat value={String(memory.filter(m=>m.importance==='high').length)} label="high-imp" color="var(--green)"/>
          </div>
          <Divider/>
          {memory.slice(0,3).map(m => (
            <div key={m.id} style={{ display:'flex', gap:8, padding:'5px 0', alignItems:'flex-start' }}>
              <div style={{ width:3, height:3, borderRadius:'50%', background: m.importance==='high' ? 'var(--green)' : m.importance==='medium' ? 'var(--amber)' : 'var(--border-act)', flexShrink:0, marginTop:5 }}/>
              <span style={{ fontSize:11, color:'var(--text-2)', lineHeight:1.5, overflow:'hidden', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical' }}>{m.content}</span>
            </div>
          ))}
        </DashCard>

        {/* 4 — Chat (wide) */}
        <DashCard onClick={() => setModal('chat')} accent="var(--green)" span2>
          <CardLabel>Chat</CardLabel>
          <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
            <div style={{ flex:1, padding:'10px 14px', background:'var(--surface)', borderRadius:'var(--r-sm)', border:'1px solid var(--border)', fontSize:12, color:'var(--text-3)', fontStyle:'italic' }}>
              Say something. Hermes is ready.
            </div>
            <button onClick={e => { e.stopPropagation(); setModal('chat'); }} style={{ padding:'8px 16px', borderRadius:'var(--r-sm)', background:'var(--green)', border:'none', color:'#0B0D0C', fontSize:12, fontWeight:500, cursor:'pointer', flexShrink:0 }}>
              Open chat →
            </button>
          </div>
          <Divider/>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            {skills.slice(0,5).map(sk => (
              <span key={sk.id} style={{ fontFamily:'var(--font-mono)', fontSize:10, padding:'3px 9px', borderRadius:'var(--r-pill)', background: sk.type==='auto-gen' ? 'var(--blue-dim)' : 'var(--green-dim)', color: sk.type==='auto-gen' ? 'var(--blue)' : 'var(--green)', border:`1px solid ${sk.type==='auto-gen' ? 'rgba(75,159,213,.2)' : 'rgba(52,196,124,.2)'}`, cursor:'pointer' }}>
                /{sk.id}
              </span>
            ))}
          </div>
        </DashCard>

        {/* 5 — Services */}
        <DashCard onClick={() => setModal('services')}>
          <CardLabel>Services</CardLabel>
          <div style={{ display:'flex', gap:10, marginBottom:14 }}>
            <BigStat value={String(connected.length)} label="connected" color="var(--green)"/>
            <BigStat value={String(services.length - connected.length)} label="available"/>
          </div>
          <Divider/>
          <div style={{ display:'flex', flexWrap:'wrap', gap:5 }}>
            {connected.map(s => (
              <div key={s.id} style={{ display:'flex', alignItems:'center', gap:5, padding:'3px 9px', borderRadius:'var(--r-pill)', background:'var(--green-dim)', border:'1px solid rgba(52,196,124,.2)' }}>
                <span style={{ fontSize:11 }}>{s.icon}</span>
                <span style={{ fontSize:11, color:'var(--green)' }}>{s.name}</span>
              </div>
            ))}
          </div>
        </DashCard>

        {/* 6 — Schedules */}
        <DashCard onClick={() => setModal('schedules')} accent="var(--amber)">
          <CardLabel>Schedules</CardLabel>
          <div style={{ display:'flex', gap:10, marginBottom:14 }}>
            <BigStat value={String(activeCron.length)} label="active" color="var(--green)"/>
            <BigStat value={String(crons.filter(c=>c.status==='paused').length)} label="paused"/>
          </div>
          <Divider/>
          {activeCron.slice(0,3).map(c => (
            <div key={c.id} style={{ display:'flex', alignItems:'center', gap:8, padding:'5px 0' }}>
              <span className="pulse" style={{ width:5, height:5, borderRadius:'50%', background:'var(--green)', display:'inline-block', flexShrink:0 }}/>
              <span style={{ flex:1, fontSize:12, color:'var(--text-2)', overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis' }}>{c.name}</span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)', flexShrink:0 }}>{timeUntil(c.nextRun)}</span>
            </div>
          ))}
        </DashCard>

      </div>

      {/* ── MODALS ── */}
      {modal === 'agents'    && <Modal title="Agents" subtitle="Your multi-agent swarm" onClose={() => setModal(null)} width={640}><AgentsModal agents={agents}/></Modal>}
      {modal === 'skills'    && <Modal title="Skills" subtitle={`${skills.length} skills · ${autoSkills.length} auto-generated`} onClose={() => setModal(null)} width={640}><SkillsModal skills={skills}/></Modal>}
      {modal === 'memory'    && <Modal title="Memory" subtitle="What AIOS knows about you" onClose={() => setModal(null)} width={600}><MemoryModal memory={memory}/></Modal>}
      {modal === 'services'  && <Modal title="Services" subtitle={`${connected.length} connected`} onClose={() => setModal(null)} width={640}><ServicesModal services={services}/></Modal>}
      {modal === 'schedules' && <Modal title="Schedules" subtitle="Autonomous skill cadence" onClose={() => setModal(null)} width={580}><SchedulesModal crons={crons}/></Modal>}
      {modal === 'chat'      && <Modal title="Chat" subtitle="Talk to Hermes" onClose={() => setModal(null)} width={720}><ChatInner agents={agents} skills={skills} messages={messages} setMessages={setMessages}/></Modal>}
    </div>
  );
}

function Row({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'3px 0' }}>
      <span style={{ fontSize:11, color:'var(--text-3)' }}>{label}</span>
      <span style={{ fontFamily:'var(--font-mono)', fontSize:12, color: color || 'var(--text-1)', fontWeight:500 }}>{value}</span>
    </div>
  );
}

function BigStat({ value, label, color }: { value: string; label: string; color?: string }) {
  return (
    <div style={{ flex:1, padding:'10px 12px', background:'var(--surface)', borderRadius:'var(--r-sm)', border:'1px solid var(--border)' }}>
      <div style={{ fontFamily:'var(--font-mono)', fontSize:20, fontWeight:600, color: color || 'var(--text-1)', lineHeight:1 }}>{value}</div>
      <div style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)', marginTop:4 }}>{label}</div>
    </div>
  );
}
