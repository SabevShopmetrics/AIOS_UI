'use client';

import { useState, useCallback } from 'react';
import Shell from './components/Shell';
import NexusView from './components/views/NexusView';
import ChatView from './components/views/ChatView';
import AgentsView from './components/views/AgentsView';
import SkillsView from './components/views/SkillsView';
import MemoryView from './components/views/MemoryView';
import ServicesView from './components/views/ServicesView';
import SchedulesView from './components/views/SchedulesView';
import SettingsPanel from './components/SettingsPanel';
import { AGENTS, SKILLS, MEMORY, SERVICES, CRONS } from './lib/data';
import type { NavId } from './lib/nav';
import type { Message } from './lib/types';

export default function Home() {
  const [nav, setNav] = useState<NavId>('dashboard');
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatPrefill, setChatPrefill] = useState<string | undefined>();

  const handleRunSkill = useCallback((trigger: string) => {
    setChatPrefill(trigger);
    setNav('chat');
  }, []);

  const handleExpandChat = useCallback(() => {
    setNav('chat');
  }, []);

  return (
    <Shell
      nav={nav}
      setNav={setNav}
      agents={AGENTS}
      skills={SKILLS}
      crons={CRONS}
      services={SERVICES}
      onExpandChat={handleExpandChat}
      onRunSkill={handleRunSkill}
    >
      {nav === 'dashboard' && (
        <NexusView
          agents={AGENTS}
          skills={SKILLS}
          memory={MEMORY}
          services={SERVICES}
          crons={CRONS}
          onNavigate={setNav}
        />
      )}
      {nav === 'chat' && (
        <ChatView
          key={chatPrefill ?? 'default'}
          agents={AGENTS}
          skills={SKILLS}
          messages={messages}
          setMessages={setMessages}
          initialInput={chatPrefill}
        />
      )}
      {nav === 'agents' && <AgentsView agents={AGENTS} />}
      {nav === 'skills' && (
        <SkillsView skills={SKILLS} onRunSkill={handleRunSkill} />
      )}
      {nav === 'memory' && <MemoryView memory={MEMORY} />}
      {nav === 'services' && <ServicesView services={SERVICES} />}
      {nav === 'schedules' && <SchedulesView crons={CRONS} />}
      {nav === 'settings' && <SettingsPanel />}
    </Shell>
  );
}
