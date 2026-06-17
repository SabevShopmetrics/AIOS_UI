'use client';

import { useState } from 'react';
import ChatInner from '../ChatInner';
import type { Agent, Skill, Message } from '../../lib/types';

interface Props {
  agents: Agent[];
  skills: Skill[];
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  initialInput?: string;
}

export default function ChatView({
  agents,
  skills,
  messages,
  setMessages,
  initialInput,
}: Props) {
  const [prefill] = useState(initialInput);

  return (
    <div className="view-container fade-in flex flex-col min-h-0">
      <div className="view-inner flex flex-col flex-1 min-h-0">
        <header className="view-header shrink-0">
          <h2>Converse</h2>
          <p>
            Your agents share context, memory, and skills — pick one and start
            talking.
          </p>
        </header>

        <div className="flex-1 glass-card p-6 min-h-[420px] flex flex-col">
          <ChatInner
            agents={agents}
            skills={skills}
            messages={messages}
            setMessages={setMessages}
            initialInput={prefill}
            fullHeight
          />
        </div>
      </div>
    </div>
  );
}
