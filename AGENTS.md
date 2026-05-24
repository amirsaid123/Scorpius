<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This project runs **Next.js 16** — APIs, conventions, and file structure may differ from
training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing
Next.js code, and heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Scorpius — agent notes

- **Constitution:** `CLAUDE.md` — read it first.
- **Master plan:** `docs/PROJECT-PLAN.md`. **Current build plan:** `docs/M0-BUILD-PLAN.md`.
- **Stack:** Next.js 16 (App Router, TypeScript), Tailwind v4, Firebase (Firestore, Auth),
  Gemini 2.5 — all LLM calls go through the adapter in `lib/ai/`.
