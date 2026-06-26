# Creator Dashboard

## Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **UI Components:** Custom components (shadcn/ui pattern, manually set up)
- **Icons:** Lucide React
- **Theme:** Dark mode only, terracotta accent (`#c2410c` base)

## Folder Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with Sidebar
│   ├── page.tsx            # Overview (home)
│   ├── hook-vault/         # Hook Vault page
│   ├── analytics/          # Analytics page
│   ├── concorrentes/       # Competitors page
│   ├── agendador/          # Scheduler page
│   ├── calendario/         # Calendar page
│   ├── em-alta/            # Trending page
│   └── globals.css         # Theme variables & global styles
├── components/
│   ├── layout/
│   │   └── sidebar.tsx     # Main sidebar navigation
│   └── ui/
│       ├── sparkline.tsx   # SVG sparkline chart component
│       └── stat-card.tsx   # Reusable stat card component
├── data/
│   └── mock.ts             # Mock data (to be replaced by real sources)
└── lib/
    └── utils.ts            # cn() utility
```

## Design Decisions
- **Dark-first:** All colors defined as CSS custom properties in globals.css; `dark` class on `<html>`.
- **Terracotta palette:** `--terracotta: #c2410c`, `--terracotta-light: #ea580c`, `--terracotta-dark: #9a3412` used for accents, active states, and badges.
- **No shadcn CLI:** shadcn/ui CLI has auth issues with Tailwind v4; components are created manually following the same patterns (cn utility, CVA, Lucide icons).
- **Mock data first:** All 6 pages use `src/data/mock.ts` — real API/scraping sources will replace these later.
- **Fixed sidebar:** 256px wide, fixed position, with profile info at top and follower count at bottom.

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint

## Pages
1. **Overview** (`/`) — Stats grid, heaters, hooks recentes, próximos posts, trending + concorrentes
2. **Hook Vault** (`/hook-vault`) — Hooks virais salvos, transcritos e templatizados
3. **Analytics** (`/analytics`) — IG views, saves, follows, heaters da semana
4. **Concorrentes** (`/concorrentes`) — Top reels dos criadores seguidos
5. **Agendador** (`/agendador`) — Agendamento multi-plataforma, legenda auto-gerada
6. **Calendário** (`/calendario`) — Auto-preenchido por /script com hooks e ângulos
7. **Em Alta** (`/em-alta`) — Notícias de IA de 12 fontes, potencial de hook
