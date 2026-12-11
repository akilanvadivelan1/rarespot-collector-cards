# RareSpot Collector Cards: Set 01 Genesis waitlist

Scroll-driven 3D launch site built with Vite, React, TypeScript, Tailwind CSS, Framer Motion and three.js (React Three Fiber).

Install with `npm install`, then start the local site with `npm run dev`.

## How it works

- One fixed WebGL canvas (`src/three/Scene.tsx`) sits behind the page. Each page section has a `data-scene` attribute, and the 3D rig eases the cards and foil pack into that scene's layout.
- Card and pack artwork is drawn on 2D canvases in `src/three/textures.ts` (logo, specs, serial stamps) and used as textures with a holographic foil material.
- Pinned step sections (`src/components/StepScenes.tsx`) advance one step per screen of scrolling.
- If WebGL is unavailable, the page falls back to the CSS card components.
- Card artwork: web versions in `src/assets/cards/*.webp` (imported so file names are content-hashed), full-size originals in `design/cards/`.
- The logo is `public/rarespot-logo.png`, cropped from the original `public/rarespot-logo.jpg`.
- Waitlist entries are stored in the visitor's browser (localStorage) only.

Deploy to GitHub Pages: `BASE_PATH=/rarespot-collector-cards/ npm run build`, then publish `dist/` to the `gh-pages` branch.
