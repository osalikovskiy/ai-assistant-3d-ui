<div align="center">

# AI Tools Hub — Monochrome Neural Directory

**A cinematic, 3D-rendered directory for discovering, comparing and orchestrating AI agents.**

Built with React 19, react-three-fiber, Framer Motion and Tailwind CSS.

<!-- Replace the # below with your deployed URL once it's live (see "Deployment"). -->
[**Live Demo →**](#) · [Report a bug](../../issues) · [Request a feature](../../issues)

![AI Tools Hub — hero](docs/hero.png)

</div>

---

## Overview

AI Tools Hub is a concept product for browsing a curated catalog of AI agents (chat, image,
video, code and productivity tools). It pairs a searchable, filterable directory with a
guided assistant that recommends the right agents for a given task — all wrapped in a
monochrome, glassmorphic interface with a real-time 3D background.

The project is a front-end showcase focused on **motion design, 3D on the web, and
component architecture**.

## Features

- 🎬 **Cinematic 3D background** — a live `react-three-fiber` scene with a glowing "neural
  presence" figure, orbiting halo, floating panels, a distance-faded grid floor and drifting
  particles, finished with Bloom, Vignette and Depth-of-Field post-processing.
- 🖱️ **Pointer parallax** — the camera drifts on an orbit and responds subtly to the cursor.
- 🗂️ **Living directory** — search by name, description or tag, plus category and pricing
  filters, with animated card entrances and progressive "show more" loading.
- 🃏 **3D tilt cards** — agent cards react to the pointer with a spring-based perspective tilt,
  and carry per-category line icons.
- 💬 **Real AI assistant** — a streaming chat backed by the OpenAI API through a serverless
  function (the key stays server-side). It answers questions and recommends agents from the
  catalog by name. Falls back to a built-in recommendation engine when no key is configured,
  so the UI always works.
- 📑 **Detail drawer** — a slide-in panel with capabilities, use cases and copy-link support.
- 🔗 **Deep-linkable views** — each screen has its own URL hash (`#/directory`, `#/assistant`)
  so a specific view can be shared or bookmarked.
- 📱 **Responsive & performance-aware** — the 3D bundle is code-split and lazy-loaded, swapped
  for a lightweight gradient on mobile, and skipped entirely when the OS requests reduced
  motion. A bottom-sheet replaces the sidebar filters on small screens.
- ⚡ **Animated everywhere** — page transitions, shared-layout tab indicator and micro-
  interactions powered by Framer Motion.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [React 19](https://react.dev/) + [Vite 7](https://vite.dev/) |
| 3D / WebGL | [three.js](https://threejs.org/), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), [@react-three/drei](https://github.com/pmndrs/drei), [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| AI | [OpenAI API](https://platform.openai.com/) via a Vercel serverless function |
| Styling | [Tailwind CSS](https://tailwindcss.com/) + Space Grotesk |
| Tooling | ESLint (flat config), PostCSS, Autoprefixer |

## Screenshots

| Directory | Assistant |
| --- | --- |
| ![Directory](docs/dashboard.png) | ![Assistant](docs/assistant.png) |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview

# Lint
npm run lint
```

Requires Node.js 18+.

## AI assistant (OpenAI)

The assistant streams responses from the OpenAI API through the serverless function in
[`api/chat.js`](api/chat.js). **Your API key stays on the server** — it's read from the
`OPENAI_API_KEY` environment variable and is never bundled into the client.

**In production (Vercel):** add `OPENAI_API_KEY` under *Settings → Environment Variables*.
That's it — the `/api/chat` function is deployed automatically.

**Locally:** the plain `npm run dev` (Vite) doesn't run the serverless function, so the
assistant transparently falls back to a built-in recommendation engine. To exercise the real
OpenAI path locally, run it through Vercel:

```bash
cp .env.example .env.local        # then paste your key into .env.local
npm i -g vercel
vercel dev                        # serves the app + /api/chat together
```

The model defaults to `gpt-4o-mini` (cheap and fast); change it in `api/chat.js` if you like.

## Project structure

```
api/
└── chat.js                     # Serverless OpenAI endpoint (streaming; key stays server-side)
src/
├── App.jsx                     # Top-level view router + hash deep-linking
├── components/
│   ├── layout/                 # LayoutShell (lazy-loads 3D), Header
│   ├── pages/                  # HeroPage, DashboardPage, AssistantPage
│   ├── agents/                 # AgentCard, AgentDetailDrawer, CategoryIcon
│   ├── filters/                # SidebarFilters
│   └── three/                  # 3D scene: SceneContent, Mannequin, GroundGrid,
│                               #   Particles, ThreeBackground
├── data/
│   └── agents.js               # The AI agent catalog (single source of truth)
└── index.css                   # Tailwind entry + base styles
```

State is intentionally kept simple and colocated in `App.jsx` (no external state library) —
the app is small enough that lifted `useState` is the clearest approach.

## Deployment

The app is a static SPA and deploys to any static host.

**Vercel (recommended):** import the repo, framework preset **Vite**. The build (`npm run
build` → `dist`) and the `/api` function are detected automatically via `vercel.json`. Add
the `OPENAI_API_KEY` environment variable to enable the live assistant.

**Netlify / GitHub Pages:** the static front-end deploys as-is (`npm run build` → `dist`),
but the `/api/chat` function is Vercel-specific — on those hosts the assistant uses its
built-in fallback engine unless you provide your own endpoint.

After deploying, update the **Live Demo** link at the top of this README and the
`og:image` / meta URLs in `index.html`.

## Notes & roadmap

The agent catalog is static data and the assistant recommends from it. Natural next steps:

- [x] Wire the assistant to a real LLM backend (OpenAI)
- [x] Deep-linkable views (URL hash routing)
- [x] Code-split the 3D bundle for a faster first paint
- [ ] Deep-link individual agents (`#/agent/:id`)
- [ ] Persist favourites / comparisons
- [ ] Swap the static catalog for a live data source

## License

Released under the MIT License — free to use as a reference or starting point.

<div align="center">

Built by <a href="https://github.com/osalikovskiy">osalikovskiy</a>

</div>
