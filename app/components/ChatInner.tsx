'use client';

import { useRef, useEffect, useState } from 'react';
import { Zap, ArrowUp, Sparkles } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Agent, Skill, Message } from '../lib/types';

interface Props {
  agents: Agent[];
  skills: Skill[];
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  initialInput?: string;
  fullHeight?: boolean;
}

export default function ChatInner({
  agents,
  skills,
  messages,
  setMessages,
  initialInput,
  fullHeight,
}: Props) {
  const [input, setInput] = useState(initialInput ?? '');
  const [streaming, setStreaming] = useState(false);
  const [streamContent, setStreamContent] = useState('');
  const [agent, setAgent] = useState(agents[0]);
  const [showSkills, setShowSkills] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initialInput) {
      setInput(initialInput);
      inputRef.current?.focus();
    }
  }, [initialInput]);

  const initMessages: Message[] =
    messages.length === 0
      ? [
          {
            id: 'welcome',
            role: 'assistant',
            content:
              'AIOS online. Hermes here.\nSay something, pick an agent, or launch a skill.',
            timestamp: new Date(),
          },
        ]
      : messages;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamContent]);

  const send = async () => {
    if (!input.trim() || streaming) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };
    const history = [...initMessages, userMsg];
    setMessages(history);
    setInput('');
    setStreaming(true);
    setStreamContent('');
    setShowSkills(false);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.content })),
          agentId: agent.id,
          soul: agent.soul,
          skills: agent.skills,
        }),
      });
      if (!res.body) throw new Error();
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let full = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        full += dec.decode(value);
        setStreamContent(full);
      }
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'assistant',
          content: full,
          timestamp: new Date(),
          agentId: agent.id,
        },
      ]);
      setStreamContent('');
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'API error. Check ANTHROPIC_API_KEY in .env.local.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setStreaming(false);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const displayMsgs = messages.length === 0 ? initMessages : messages;

  return (
    <div
      className={cn(
        'flex flex-col',
        fullHeight ? 'flex-1 min-h-0' : 'h-[65vh]'
      )}
    >
      {/* Agent picker */}
      <div className="flex gap-2 mb-4 flex-wrap shrink-0">
        {agents.map((a) => {
          const selected = agent.id === a.id;
          return (
            <button
              key={a.id}
              onClick={() => setAgent(a)}
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
                selected
                  ? 'border'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:border-[var(--border-act)]'
              )}
              style={
                selected
                  ? {
                      borderColor: `${a.color}55`,
                      background: `${a.color}14`,
                      color: a.color,
                    }
                  : undefined
              }
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: a.color }}
              />
              {a.name}
            </button>
          );
        })}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-auto mb-4 min-h-0 pr-1">
        {displayMsgs.map((m) => {
          const isUser = m.role === 'user';
          const msgAgent = agents.find((a) => a.id === m.agentId) ?? agent;

          return (
            <div
              key={m.id}
              className={cn(
                'flex gap-3 mb-4 fade-in',
                isUser ? 'flex-row-reverse' : 'flex-row'
              )}
            >
              {!isUser && (
                <div
                  className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-mono text-[10px] font-bold"
                  style={{
                    background: `${msgAgent.color}18`,
                    border: `1px solid ${msgAgent.color}44`,
                    color: msgAgent.color,
                  }}
                >
                  {msgAgent.name[0]}
                </div>
              )}
              <div
                className={cn(
                  'max-w-[78%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words',
                  isUser
                    ? 'rounded-2xl rounded-br-md bg-[var(--accent-dim)] border border-[var(--accent)]/20 text-[var(--text-1)]'
                    : 'rounded-2xl rounded-bl-md bg-[var(--surface)] border border-[var(--border)] text-[var(--text-1)]'
                )}
              >
                {m.content}
              </div>
            </div>
          );
        })}

        {streaming && streamContent && (
          <div className="flex gap-3 mb-4 fade-in">
            <div
              className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-mono text-[10px] font-bold"
              style={{
                background: `${agent.color}18`,
                border: `1px solid ${agent.color}44`,
                color: agent.color,
              }}
            >
              {agent.name[0]}
            </div>
            <div className="max-w-[78%] px-4 py-3 rounded-2xl rounded-bl-md bg-[var(--surface)] border border-[var(--border)] text-sm leading-relaxed whitespace-pre-wrap break-words text-[var(--text-1)]">
              {streamContent}
              <span className="inline-block w-0.5 h-3.5 bg-[var(--accent)] ml-0.5 align-middle blink" />
            </div>
          </div>
        )}

        {streaming && !streamContent && (
          <div className="flex gap-3 mb-4 items-start">
            <div
              className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-mono text-[10px] font-bold"
              style={{
                background: `${agent.color}18`,
                border: `1px solid ${agent.color}44`,
                color: agent.color,
              }}
            >
              {agent.name[0]}
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-[var(--surface)] border border-[var(--border)] flex gap-1.5">
              {[0, 150, 300].map((d, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                  style={{
                    animation: `thinking 1.2s ${d}ms ease-in-out infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Skills tray */}
      {showSkills && (
        <div className="flex gap-2 flex-wrap mb-3 pt-3 border-t border-[var(--border)] fade-in shrink-0">
          {skills.map((sk) => (
            <button
              key={sk.id}
              onClick={() => {
                setInput(sk.triggers[0]);
                setShowSkills(false);
                inputRef.current?.focus();
              }}
              className={cn(
                'px-2.5 py-1 rounded-full text-[11px] font-mono transition-transform active:scale-95',
                sk.type === 'auto-gen'
                  ? 'bg-[var(--sky-dim)] text-[var(--sky)] border border-[var(--sky)]/25'
                  : 'bg-[var(--accent-dim)] text-[var(--accent)] border border-[var(--accent)]/25'
              )}
            >
              {sk.name}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2 items-end shrink-0">
        <button
          onClick={() => setShowSkills((v) => !v)}
          className={cn(
            'w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors',
            showSkills
              ? 'bg-[var(--accent-dim)] border-[var(--accent)]/30 text-[var(--accent)]'
              : 'bg-[var(--surface)] border-[var(--border-act)] text-[var(--text-3)] hover:text-[var(--text-2)]'
          )}
          aria-label="Toggle skills"
        >
          <Zap size={16} />
        </button>

        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            placeholder="Message your agent…"
            rows={1}
            className={cn(
              'w-full px-4 py-3 rounded-xl resize-none outline-none text-sm',
              'bg-[var(--surface)] border border-[var(--border-act)] text-[var(--text-1)]',
              'placeholder:text-[var(--text-3)] leading-normal max-h-[100px]',
              'focus:border-[var(--accent)]/50 transition-colors'
            )}
          />
        </div>

        <button
          onClick={send}
          disabled={!input.trim() || streaming}
          className={cn(
            'w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all',
            input.trim() && !streaming
              ? 'bg-[var(--accent)] text-[#030304] hover:brightness-110'
              : 'bg-[var(--surface)] text-[var(--text-3)]'
          )}
          aria-label="Send message"
        >
          {streaming ? (
            <Sparkles size={16} className="pulse" />
          ) : (
            <ArrowUp size={16} strokeWidth={2.5} />
          )}
        </button>
      </div>
    </div>
  );
}
