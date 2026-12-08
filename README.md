# Frontend UI Showcase

Single-URL Next.js showcase hosting archived and new landing page UI designs.

## Live URL Switching

- `/` — Showcase gallery listing all designs
- `/v5` or `/?ui=v5` — **YesToJoin-Landing-V5**
- `/v4` or `/?ui=v4` — **Hospitalink-Landing-V4-Current**
- `/v3` or `/?ui=v3` — **Hospitalink-Landing-V3** (includes internal V1 / V2 / V3 navbar toggle)
- `/raw` or `/raw.html` — **Static HTML Client Prototype**

Every live design view also includes a collapsible floating switcher bar in the bottom-right corner.

## Adding a New UI Design

### Option A: Plain HTML / CSS / JS
1. Put your file in `public/my-ui.html` (or `public/my-ui/index.html`).
2. Add an entry in `src/designs/registry.ts` with `kind: "html"` and `htmlPath: "/my-ui.html"`.
3. `git push` — live at `/my-ui` (and `/my-ui.html`).

### Option B: React / Next.js Component Folder
1. Drop your design folder into `src/designs/My-New-UI/` (exporting `LandingPage` from `index.ts`).
2. Register its slug in `src/designs/registry.ts` and add its dynamic import to `REACT_COMPONENTS` in `src/components/showcase/DesignRenderer.tsx`.
3. `git push` — live at `/my-new-ui`.
