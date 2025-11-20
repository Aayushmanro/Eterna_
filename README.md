# Axiom Trade · Token Discovery Table

Pixel-perfect recreation of the Axiom Trade Pulse table with realtime mock streaming, atomic components, and resilient loading states. Built on Next.js 16 (App Router), TypeScript (strict), Tailwind CSS v4, Redux Toolkit, React Query, and Radix UI.

## Quickstart

```bash
npm install
npm run dev
# http://localhost:3000
```

Lint: `npm run lint` · Build: `npm run build` · Prod server: `npm start`

## Architecture

- **State**: React Query for fetching (`src/lib/services/tokenService.ts`) + Redux Toolkit for complex UI prefs/live overlays (`src/state`). Mock websocket (`src/lib/services/liveSocket.ts`) streams deltas to both caches.
- **UI primitives**: `src/components/ui/*` (buttons, badges, modal, tooltip/popover wrappers, skeletons).
- **Feature layer**: `src/features/tokens` (constants, hooks, tables/rows). Atomic composition keeps pieces reusable across tabs.
- **Error & loading**: Skeleton + shimmer placeholders, progressive row reveal, error boundary + retry, smooth flash transitions on price/change updates.

## Visual + UX notes

- Space Grotesk typography, glass cards over gradient grid background to mirror Axiom Pulse vibe.
- Hover, click, tooltip, popover, and modal interactions across table actions. Sorting chips toggle fields/direction without layout shifts.
- Realtime highlights animate via CSS `flash-up/down` classes; websocket mock pushes deltas ~1.3s.
- Responsive down to 320px (cards stack, grids collapse).

## Deployment + scoring

1. **Vercel**: `vercel` (or push to GitHub, import repo in Vercel Dashboard). Ensure env uses Node 20.
2. **Lighthouse ≥90**: run `npm run build && npm start` then audit with Chrome Lighthouse (mobile/desktop). Gradient backgrounds and memoized rows avoid layout shifts; streaming updates color-fade instead of reflowing.
3. **Video**: record a 1–2 min walkthrough of interactions (tabs, sorting, tooltips, modal, loading/error retry) and publish unlisted on YouTube. Link in repo root/README.
4. **Snapshots**: capture responsive layouts (320px, 768px, 1280px) and attach under `README` once available.

## File map

- `src/app/page.tsx` — main Pulse screen + modal.
- `src/features/tokens/components/TokenTable.tsx` — column head + skeletons + sorting.
- `src/features/tokens/components/TokenRow.tsx` — live cells, popover, hover/press states.
- `src/app/providers.tsx` — Redux + React Query providers/devtools.
- `src/lib/mock/tokens.ts` — curated seed data per column.
- `src/app/globals.css` — theme tokens, gradients, shimmers, flash animations.

## Notes / next steps

- Swap mock socket with real feed by adapting `tokenSocket.subscribe`.
- Tune colors/text against the Axiom Trade reference with a visual regression tool (≤2px tolerance) and commit updated Tailwind tokens if needed.
- Add Jest/RTL or Playwright smoke test around table interactions if CI requires automation.
