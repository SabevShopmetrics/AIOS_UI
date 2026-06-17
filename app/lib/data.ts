import type { Agent, Skill, MemoryEntry, Service, CronJob } from './types';

export const AGENTS: Agent[] = [
  { id:'hermes', name:'Hermes', description:'Primary orchestrator. Routes tasks, holds your soul.', soul:'Direct, strategic, never sycophantic. Push back when something is a bad idea.', model:'claude-opus-4-8', color:'#34C47C', status:'idle', skills:['morning-coffee','pulse-check','audit','level-up'], tasksCompleted:247, lastActive:new Date() },
  { id:'scout',  name:'Scout',  description:'Deep research. Parallel background intel.',            soul:'Precise, citation-first. Never states contested claims as settled.',               model:'claude-sonnet-4-6', color:'#4B9FD5', status:'idle', skills:['web-research','summarize','competitive-intel'], tasksCompleted:89, lastActive:new Date(Date.now()-3600000) },
  { id:'quill',  name:'Quill',  description:'Drafts comms, posts, docs. Knows your voice.',        soul:'Matches your register exactly. Pushes back on vague briefs.',                      model:'claude-sonnet-4-6', color:'#E8A93A', status:'idle', skills:['draft-email','linkedin-post','meeting-notes'], tasksCompleted:156, lastActive:new Date(Date.now()-7200000) },
  { id:'forge',  name:'Forge',  description:'Executes tasks, CRM updates, calendar ops.',          soul:'Action-oriented. Confirms before destructive ops. Reports what changed.',           model:'claude-haiku-4-5', color:'#E05555', status:'idle', skills:['task-create','calendar-block','crm-update'], tasksCompleted:412, lastActive:new Date(Date.now()-1800000) },
];

export const SKILLS: Skill[] = [
  { id:'morning-coffee', name:'Morning coffee',  description:'Calendar + tasks + emails → prioritized day plan', triggers:['plan my day','morning coffee','/morning'], type:'manual',   timesRun:47, lastUsed:new Date(Date.now()-86400000) },
  { id:'pulse-check',    name:'Pulse check',     description:'All open projects → status with risks flagged',     triggers:['pulse check','how are we doing','/pulse'],  type:'manual',   timesRun:31 },
  { id:'audit',          name:'Audit',           description:'Scores AIOS on Four C\'s → gaps + next actions',   triggers:['/audit'],                                   type:'manual',   timesRun:8 },
  { id:'level-up',       name:'Level up',        description:'Interviews you → finds next automation wins',       triggers:['/level-up','what should I automate'],       type:'manual',   timesRun:5 },
  { id:'web-research',   name:'Web research',    description:'Parallel search + synthesis on any topic',          triggers:['research','find info','/research'],         type:'auto-gen', timesRun:23, lastUsed:new Date(Date.now()-3600000) },
  { id:'draft-email',    name:'Draft email',     description:'Writes in your voice, knows your history',          triggers:['draft email','write to','/email'],          type:'manual',   timesRun:64 },
  { id:'linkedin-post',  name:'LinkedIn post',   description:'Your LinkedIn voice + content pillars',             triggers:['linkedin','write a post','/linkedin'],      type:'auto-gen', timesRun:12 },
  { id:'summarize',      name:'Summarize',       description:'Condenses any doc, thread, or transcript',          triggers:['summarize','tldr','/sum'],                  type:'auto-gen', timesRun:38 },
];

export const MEMORY: MemoryEntry[] = [
  { id:'1', type:'preference', content:'Prefers direct answers with no filler. Pushes back when an idea is bad.', importance:'high', source:'conversation', timestamp:new Date(Date.now()-86400000*3) },
  { id:'2', type:'fact',       content:'Works at ShopMetrics. Building custom AIOS with Atlas dashboard theme.',   importance:'high', source:'onboarding',   timestamp:new Date(Date.now()-86400000*2) },
  { id:'3', type:'preference', content:'Wants dashboard feel — control panel grid, cards, modal drill-in.',        importance:'high', source:'grilling',      timestamp:new Date(Date.now()-3600000*2) },
  { id:'4', type:'decision',   content:'Chose Hermes + Claude Code hybrid stack with shared GitHub repo.',         importance:'high', source:'conversation',  timestamp:new Date(Date.now()-3600000*8) },
  { id:'5', type:'decision',   content:'Selected Atlas visual theme: dark, green accent, Vercel dashboard energy.',importance:'high', source:'grilling',      timestamp:new Date(Date.now()-3600000*2) },
  { id:'6', type:'task',       content:'Implementing full Next.js AIOS frontend with dashboard layout.',           importance:'medium',source:'conversation', timestamp:new Date(Date.now()-1800000) },
];

export const SERVICES: Service[] = [
  { id:'linear',    name:'Linear',           icon:'◈', category:'tasks',    connected:true,  lastSync:new Date(Date.now()-600000) },
  { id:'notion',    name:'Notion',           icon:'◻', category:'knowledge',connected:true,  lastSync:new Date(Date.now()-1800000) },
  { id:'gmail',     name:'Gmail',            icon:'✉', category:'comms',    connected:true,  lastSync:new Date(Date.now()-300000) },
  { id:'slack',     name:'Slack',            icon:'#', category:'comms',    connected:true,  lastSync:new Date(Date.now()-120000) },
  { id:'gcal',      name:'Google Calendar',  icon:'◷', category:'calendar', connected:true,  lastSync:new Date(Date.now()-900000) },
  { id:'figma',     name:'Figma',            icon:'⬡', category:'knowledge',connected:true,  lastSync:new Date(Date.now()-7200000) },
  { id:'hubspot',   name:'HubSpot',          icon:'◎', category:'data',     connected:false },
  { id:'stripe',    name:'Stripe',           icon:'$', category:'data',     connected:false },
  { id:'atlassian', name:'Atlassian',        icon:'◆', category:'tasks',    connected:false },
  { id:'intercom',  name:'Intercom',         icon:'◉', category:'comms',    connected:false },
  { id:'monday',    name:'Monday',           icon:'▤', category:'tasks',    connected:false },
  { id:'box',       name:'Box',              icon:'□', category:'knowledge',connected:false },
];

export const CRONS: CronJob[] = [
  { id:'1', name:'Morning brief',  skill:'morning-coffee', schedule:'Weekdays 08:00', status:'active', nextRun:new Date(Date.now()+3600000*14), lastRun:new Date(Date.now()-3600000*10) },
  { id:'2', name:'Pulse check',    skill:'pulse-check',    schedule:'Weekdays 14:00', status:'active', nextRun:new Date(Date.now()+3600000*3) },
  { id:'3', name:'Week review',    skill:'week-review',    schedule:'Fridays 17:00',  status:'active', nextRun:new Date(Date.now()+86400000*4) },
  { id:'4', name:'Wiki ingest',    skill:'wiki-ingest',    schedule:'Daily 23:00',    status:'paused', nextRun:new Date(Date.now()+3600000*8) },
];
