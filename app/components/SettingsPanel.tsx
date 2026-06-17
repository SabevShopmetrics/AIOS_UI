'use client';

const FIELDS = [
  {
    key: 'ANTHROPIC_API_KEY',
    label: 'Anthropic API key',
    placeholder: 'sk-ant-...',
    type: 'password',
    note: 'Required. Powers Claude Opus (orchestrator) and Sonnet (workers).',
  },
  {
    key: 'PRIMARY_MODEL',
    label: 'Primary model',
    placeholder: 'claude-opus-4-8',
    type: 'text',
    note: 'Orchestrator model.',
  },
  {
    key: 'WORKER_MODEL',
    label: 'Worker model',
    placeholder: 'claude-sonnet-4-6',
    type: 'text',
    note: 'Subagent model. Faster, cheaper.',
  },
  {
    key: 'HERMES_HOST',
    label: 'Hermes VPS host',
    placeholder: 'http://your-vps:7799',
    type: 'text',
    note: 'Optional. If Hermes Agent runs separately.',
  },
];

export default function SettingsPanel() {
  return (
    <div className="view-container fade-in">
      <div className="view-inner">
        <header className="view-header">
          <h2>Settings</h2>
          <p>
            Configure in{' '}
            <code className="font-mono text-xs text-[var(--accent)]">
              .env.local
            </code>
          </p>
        </header>

        <div className="view-grid gap-5 max-w-xl">
          {FIELDS.map((f, i) => (
            <div key={f.key} className={`fade-in stagger-${Math.min(i + 1, 6)}`}>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-2">
                {f.label}
              </label>
              <input
                type={f.type}
                placeholder={f.placeholder}
                className="w-full px-4 py-3 rounded-xl border border-[var(--border-act)] bg-[var(--surface)] text-[var(--text-1)] text-sm outline-none focus:border-[var(--accent)]/50 transition-colors font-mono"
              />
              {f.note && (
                <p className="text-[11px] text-[var(--text-3)] mt-2 leading-relaxed">
                  {f.note}
                </p>
              )}
            </div>
          ))}

          <div className="glass-card p-5 fade-in stagger-5 col-span-full">
            <div className="label-mono mb-4">Docker</div>
            <pre className="font-mono text-[11px] text-[var(--text-2)] leading-relaxed overflow-x-auto">
              {`docker build -t aios .
docker run -p 3000:3000 \\
  -e ANTHROPIC_API_KEY=sk-ant-... \\
  aios`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
