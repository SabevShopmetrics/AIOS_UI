'use client';
import { useEffect } from 'react';

interface Props {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  width?: number;
}

export default function Modal({ title, subtitle, onClose, children, width = 600 }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{ position:'fixed', inset:0, background:'rgba(7,9,8,.75)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:100, animation:'overlayIn 150ms ease both', backdropFilter:'blur(2px)' }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="modal-in"
        style={{ width, maxWidth:'calc(100vw - 48px)', maxHeight:'calc(100vh - 96px)', background:'var(--card)', border:'1px solid var(--border-act)', borderRadius:'var(--r-xl)', display:'flex', flexDirection:'column', overflow:'hidden' }}
      >
        {/* header */}
        <div style={{ padding:'20px 24px 16px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'flex-start', gap:12, flexShrink:0 }}>
          <div style={{ flex:1 }}>
            <h2 style={{ fontSize:15, fontWeight:500, color:'var(--text-1)', marginBottom: subtitle ? 3 : 0 }}>{title}</h2>
            {subtitle && <p style={{ fontSize:12, color:'var(--text-2)' }}>{subtitle}</p>}
          </div>
          <button onClick={onClose} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-3)', fontSize:18, lineHeight:1, padding:2, borderRadius:6, transition:'color 100ms' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-1)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-3)'}
          >✕</button>
        </div>
        {/* body */}
        <div style={{ flex:1, overflow:'auto', padding:'20px 24px 24px' }}>
          {children}
        </div>
      </div>
    </div>
  );
}
