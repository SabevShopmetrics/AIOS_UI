'use client';
import { useState } from 'react';

export type NavId = 'dashboard' | 'chat' | 'agents' | 'skills' | 'memory' | 'services' | 'schedules' | 'settings';

const NAV: { id: NavId; label: string; icon: string }[] = [
  { id:'dashboard',  label:'Dashboard',  icon:'▦' },
  { id:'chat',       label:'Chat',       icon:'◈' },
  { id:'agents',     label:'Agents',     icon:'◉' },
  { id:'skills',     label:'Skills',     icon:'⚡' },
  { id:'memory',     label:'Memory',     icon:'◎' },
  { id:'services',   label:'Services',   icon:'⬡' },
  { id:'schedules',  label:'Schedules',  icon:'◷' },
];

interface Props { active: NavId; setActive: (v: NavId) => void; }

export default function Sidebar({ active, setActive }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const w = collapsed ? 56 : 204;

  return (
    <aside style={{ width:w, minWidth:w, background:'var(--surface)', borderRight:'1px solid var(--border)', display:'flex', flexDirection:'column', transition:'width 180ms ease', overflow:'hidden', flexShrink:0 }}>
      {/* logo */}
      <div
        onClick={() => setCollapsed(c => !c)}
        style={{ height:56, display:'flex', alignItems:'center', gap:10, padding:'0 16px', borderBottom:'1px solid var(--border)', cursor:'pointer', flexShrink:0 }}
      >
        <div style={{ width:26, height:26, borderRadius:8, background:'var(--green-dim)', border:'1px solid var(--green)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-mono)', fontSize:12, fontWeight:700, color:'var(--green)', flexShrink:0 }}>A</div>
        {!collapsed && <span style={{ fontSize:13, fontWeight:500, color:'var(--text-1)', whiteSpace:'nowrap', letterSpacing:'.02em' }}>AIOS</span>}
      </div>

      {/* nav */}
      <nav style={{ flex:1, padding:'8px 0' }}>
        {NAV.map(n => {
          const on = active === n.id;
          return (
            <button key={n.id} onClick={() => setActive(n.id)}
              title={collapsed ? n.label : undefined}
              style={{ width:'100%', display:'flex', alignItems:'center', gap:10, height:38, padding: collapsed ? '0 15px' : '0 14px', border:'none', borderLeft:`2px solid ${on ? 'var(--green)' : 'transparent'}`, background: on ? 'var(--card)' : 'transparent', color: on ? 'var(--text-1)' : 'var(--text-2)', fontSize:13, fontWeight: on ? 500 : 400, cursor:'pointer', transition:'background 100ms, color 100ms', textAlign:'left', whiteSpace:'nowrap' }}
              onMouseEnter={e=>{ if(!on){(e.currentTarget as HTMLElement).style.background='var(--card)';(e.currentTarget as HTMLElement).style.color='var(--text-1)'; }}}
              onMouseLeave={e=>{ if(!on){(e.currentTarget as HTMLElement).style.background='transparent';(e.currentTarget as HTMLElement).style.color='var(--text-2)'; }}}
            >
              <span style={{ fontSize:15, flexShrink:0, opacity: on ? 1 : .7 }}>{n.icon}</span>
              {!collapsed && n.label}
            </button>
          );
        })}
      </nav>

      {/* settings + footer */}
      <div style={{ borderTop:'1px solid var(--border)', padding:'8px 0' }}>
        <button onClick={() => setActive('settings')}
          title={collapsed ? 'Settings' : undefined}
          style={{ width:'100%', display:'flex', alignItems:'center', gap:10, height:38, padding: collapsed ? '0 15px' : '0 14px', border:'none', borderLeft:`2px solid ${active==='settings' ? 'var(--green)' : 'transparent'}`, background: active==='settings' ? 'var(--card)' : 'transparent', color: active==='settings' ? 'var(--text-1)' : 'var(--text-2)', fontSize:13, cursor:'pointer', transition:'background 100ms', textAlign:'left', whiteSpace:'nowrap' }}
          onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.background='var(--card)';(e.currentTarget as HTMLElement).style.color='var(--text-1)'; }}
          onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.background=active==='settings'?'var(--card)':'transparent';(e.currentTarget as HTMLElement).style.color=active==='settings'?'var(--text-1)':'var(--text-2)'; }}
        >
          <span style={{ fontSize:15, flexShrink:0, opacity:.7 }}>⚙</span>
          {!collapsed && 'Settings'}
        </button>
        {!collapsed && (
          <div style={{ padding:'10px 16px 4px', marginTop:4, borderTop:'1px solid var(--border)' }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-3)', lineHeight:1.9 }}>Hermes · online<br/>claude-opus-4-8</div>
          </div>
        )}
      </div>
    </aside>
  );
}
