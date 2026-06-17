# AIOS — AI Operating System Interface

Custom Next.js interface for your self-improving multi-agent AIOS. Run locally or Docker.

## Quick start

```bash
cp .env.example .env.local
# add ANTHROPIC_API_KEY to .env.local
npm install && npm run dev
# → http://localhost:3000
```

## Docker

```bash
docker build -t aios .
docker run -p 3000:3000 -e ANTHROPIC_API_KEY=sk-ant-... aios
# or: docker compose up
```

## What's included

- Streaming chat with real agent selection + skill quick-launch
- Agent swarm panel (soul, model, status, skills per agent)
- Skill library (auto-generated + manual, with run counts)
- Memory store viewer (persistent facts, preferences, decisions)
- Service connections dashboard (Linear, Notion, Gmail, Slack, Figma...)
- Cron schedule manager for autonomous background tasks
- Settings panel with Docker deployment snippet

## Connect to Hermes Agent

Add to .env.local:
```
HERMES_HOST=http://your-vps:7799
```

## Extend

- Add agents → lib/data.ts (MOCK_AGENTS)
- Add skills → lib/data.ts (MOCK_SKILLS)  
- Add services → app/api/services/[name]/route.ts
- Connect real memory → read ~/.hermes/memories/MEMORY.md via API route
