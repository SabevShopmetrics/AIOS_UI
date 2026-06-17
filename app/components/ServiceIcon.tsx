'use client';

import {
  Mail, Calendar, Package, CreditCard, MessageCircle,
  LayoutGrid, FileText, PenTool, BarChart2, GitBranch,
  Hash, Layers,
} from 'lucide-react';

type LucideIcon = typeof Mail;

const ICONS: Record<string, { Icon: LucideIcon; color: string }> = {
  linear:    { Icon: Layers,        color: '#8B6CFB' },
  notion:    { Icon: FileText,      color: '#e2e2e2' },
  gmail:     { Icon: Mail,          color: '#E8453C' },
  slack:     { Icon: Hash,          color: '#E01E5A' },
  gcal:      { Icon: Calendar,      color: '#4285F4' },
  figma:     { Icon: PenTool,       color: '#F24E1E' },
  hubspot:   { Icon: BarChart2,     color: '#FF7A59' },
  stripe:    { Icon: CreditCard,    color: '#635BFF' },
  atlassian: { Icon: GitBranch,     color: '#2580FF' },
  intercom:  { Icon: MessageCircle, color: '#1F8DED' },
  monday:    { Icon: LayoutGrid,    color: '#FF3D57' },
  box:       { Icon: Package,       color: '#2B8BF0' },
};

export function ServiceIcon({ id, size = 18 }: { id: string; size?: number }) {
  const cfg = ICONS[id] ?? { Icon: Layers, color: 'var(--text-2)' };
  const { Icon, color } = cfg;
  return <Icon size={size} style={{ color }} />;
}

export function serviceColor(id: string): string {
  return ICONS[id]?.color ?? 'var(--text-2)';
}
