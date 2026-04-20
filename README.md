# AI Project Manager

Turn any idea into a structured plan — phases, WBS, effort estimates, Gantt timeline, and risk register — powered by Claude Opus 4.7.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with a custom design system (ink / brand / accent palettes, aurora gradient, glassmorphism)
- **Framer Motion** for animations (tab transitions, Gantt reveal, tree expansion)
- **Recharts** for effort visualizations
- **Zustand** for lightweight client state
- **Anthropic SDK** with adaptive thinking + prompt caching
- **jsPDF** for client-side PDF export (keeps server stateless)

## Getting started

```bash
cp .env.local.example .env.local      # add your ANTHROPIC_API_KEY
npm install
npm run dev                            # http://localhost:3000
```

## Scripts

| Script        | Purpose                        |
| ------------- | ------------------------------ |
| `dev`         | Next.js dev server             |
| `build`       | Production build               |
| `start`       | Run production build           |
| `typecheck`   | `tsc --noEmit`                 |
| `lint`        | `next lint`                    |

## Architecture

```
UI (app/, components/)
   │
   ▼
POST /api/generate  ──▶  lib/claude.ts  ──▶  Anthropic Messages API
                              │                 (adaptive thinking,
                              ▼                  cached system prompt)
                         JSON ProjectPlan
                              │
                              ▼
                     zustand store (client)
                              │
                              ▼
                Dashboard tabs + PDF export
```

## AI prompt design

- **System prompt** is frozen (prompt-cached) and contains the full JSON schema + rules. One text block with `cache_control: ephemeral`.
- **User prompt** is a compact set of `key: value` lines (no filler).
- **Output** must be raw JSON — we strip from first `{` to last `}` to tolerate stray whitespace.
- **Model:** `claude-opus-4-7` with `thinking: {type: "adaptive"}`.

See `lib/prompt.ts` for the full template.

## Deployment

1. Push to GitHub.
2. Import the repo into Vercel.
3. Set `ANTHROPIC_API_KEY` (and optionally `CLAUDE_MODEL`) in Vercel's env vars.
4. Deploy. API route runs on the Node.js runtime with a 60-second timeout.

## Testing strategy

- `npm run typecheck` — strict TypeScript gating.
- Manual: form validation (short description → inline error), happy-path generate, regenerate from dashboard, PDF export round-trip.
- Optional: add `@testing-library/react` + Vitest for component unit tests, and record a sample plan JSON fixture to stub the Claude call in CI.
