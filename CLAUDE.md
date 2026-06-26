# Creator Dashboard

## Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **UI Components:** Custom components (shadcn/ui pattern, manually set up)
- **Icons:** Lucide React
- **Theme:** Dark mode only, terracotta accent (`#c2410c` base, light `#ea580c`, dark `#9a3412`)

## Folder Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with Sidebar
│   ├── page.tsx            # Overview (home)
│   ├── hook-vault/         # Hook Vault — hooks salvos, transcritos e templatizados
│   ├── analytics/          # Analytics — views, saves, follows, DMs, sparklines, heaters
│   ├── concorrentes/       # Concorrentes — top reels raspados de 5 criadores
│   ├── agendador/          # Agendador — multi-plataforma, legenda auto-gerada
│   ├── calendario/         # Calendário — grade mensal + side panel com roteiro
│   ├── em-alta/            # Em Alta — trending de 12 fontes com potencial de hook
│   └── globals.css         # Theme variables & global styles
├── components/
│   ├── layout/
│   │   └── sidebar.tsx     # Main sidebar navigation
│   └── ui/
│       ├── sparkline.tsx   # SVG sparkline chart component
│       └── stat-card.tsx   # Reusable stat card component
├── data/
│   └── mock.ts             # All mock data (to be replaced by real sources)
└── lib/
    └── utils.ts            # cn() utility
```

## Conventions
- Sidebar fixa com `@digitalbrain.mktt` no topo + navegação pras 7 rotas.
- Todo número vem de `src/data/mock.ts` — nunca hardcode na página.
- Job semanal de raspagem (concorrentes) documentado nos mocks como `lastScrapeAt`/`nextScrapeAt`.
- Digest diário (em alta) configurado em `dailyDigestTime`/`digestChannels` nos mocks.
- Ponto de integração MCP documentado por plataforma em `platformConfigs`.

## Design Decisions
- **Dark-first:** All colors defined as CSS custom properties in globals.css; `dark` class on `<html>`.
- **Terracotta palette:** `--terracotta: #c2410c`, `--terracotta-light: #ea580c`, `--terracotta-dark: #9a3412` used for accents, active states, and badges.
- **No shadcn CLI:** shadcn/ui CLI has auth issues with Tailwind v4; components are created manually following the same patterns (cn utility, CVA, Lucide icons).
- **Mock data first:** All pages use `src/data/mock.ts` — real API/scraping sources will replace these later.
- **Fixed sidebar:** 256px wide, fixed position, with profile info at top and follower count at bottom.
- **Agendador MCP integration:** Each platform has a `via` field (e.g. "Meta Graph API", "TikTok Content API") as integration point for real publishing MCP servers.
- **Calendar grid:** Pure CSS grid, no external calendar library. Side panel overlay for post details.
- **Em Alta auto-tagging:** Items tagged as "potencial de hook", "explicar" or "pular" with hookPotential score 1-10.
- **Sparklines:** Pure SVG, no charting library. Gradient fill + polyline.

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint

## Pages
1. **Overview** (`/`) — Stats grid, heaters, hooks recentes, próximos posts, trending + concorrentes
2. **Hook Vault** (`/hook-vault`) — 12 hooks with search, filter by type/niche/views, "Usar este" button
3. **Analytics** (`/analytics`) — 4 metric cards with sparklines (7/30/90d), heater detection (>2x median), full reels table
4. **Concorrentes** (`/concorrentes`) — 5 tracked creators, 15 scraped reels, expandable transcript/hook/on-screen text, "Salvar no Vault"
5. **Agendador** (`/agendador`) — New post form (hook+angle+CTA), 4 platforms, auto-caption, MCP integration points, status sections
6. **Calendário** (`/calendario`) — Monthly grid with nav, clickable slots, side panel with full caption/platforms/via
7. **Em Alta** (`/em-alta`) — 15 trending items from 12 sources, tag filter, Top 5 hook sidebar, hook suggestions, digest button
