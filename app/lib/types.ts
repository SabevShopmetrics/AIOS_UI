export type AgentStatus = 'idle' | 'thinking' | 'running' | 'error';
export type SkillType   = 'manual' | 'auto-gen';
export type Importance  = 'high' | 'medium' | 'low';
export type MemoryType  = 'fact' | 'preference' | 'decision' | 'task';
export type CronStatus  = 'active' | 'paused' | 'error';
export type ModalType   = 'agent' | 'skill' | 'memory' | 'service' | 'schedule' | 'chat' | null;

export interface Agent {
  id: string; name: string; description: string; soul: string;
  model: string; color: string; status: AgentStatus;
  skills: string[]; tasksCompleted: number; lastActive?: Date;
}
export interface Skill {
  id: string; name: string; description: string;
  triggers: string[]; type: SkillType; timesRun: number; lastUsed?: Date;
}
export interface MemoryEntry {
  id: string; type: MemoryType; content: string;
  importance: Importance; source: string; timestamp: Date;
}
export interface Service {
  id: string; name: string; icon: string; category: string;
  connected: boolean; lastSync?: Date;
}
export interface CronJob {
  id: string; name: string; skill: string; schedule: string;
  status: CronStatus; nextRun?: Date; lastRun?: Date;
}
export interface Message {
  id: string; role: 'user' | 'assistant'; content: string;
  timestamp: Date; agentId?: string;
}
