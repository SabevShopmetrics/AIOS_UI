export type NavId =
  | 'dashboard'
  | 'chat'
  | 'agents'
  | 'skills'
  | 'memory'
  | 'services'
  | 'schedules'
  | 'settings';

export const NAV_ITEMS: {
  id: NavId;
  label: string;
  hint: string;
}[] = [
  { id: 'dashboard', label: 'Nexus', hint: 'System core & overview' },
  { id: 'chat', label: 'Converse', hint: 'Talk to your agents' },
  { id: 'agents', label: 'Agents', hint: 'Your AI swarm' },
  { id: 'skills', label: 'Skills', hint: 'Commands & automations' },
  { id: 'memory', label: 'Memory', hint: 'What AIOS knows' },
  { id: 'services', label: 'Services', hint: 'Connected integrations' },
  { id: 'schedules', label: 'Schedules', hint: 'Autonomous cadence' },
];

export const NAV_LABELS: Record<NavId, string> = {
  dashboard: 'Nexus',
  chat: 'Converse',
  agents: 'Agents',
  skills: 'Skills',
  memory: 'Memory',
  services: 'Services',
  schedules: 'Schedules',
  settings: 'Settings',
};
