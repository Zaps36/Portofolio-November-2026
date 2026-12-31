# Isometric Career Portfolio

An explorable 2.5D isometric portfolio. Visitors walk a small avatar through four rooms (Study, Lab, Gallery, Rooftop Lounge), inspect twelve objects, and unlock each next room as they go. Recruiters can skip the game with **Quick CV View (Mode Ringkas)**, a print-ready text resume.

Built with React 18, Vite 5, Tailwind CSS 3 and Framer Motion 11. All art is inline SVG, so the app uses no image files (about 115 KB gzipped JS).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm run preview
```

## Edit your content

All text, dates, tags and links live in **`src/data/portfolioData.js`**. Keep the room and object `id`s unchanged because they are wired to the SVG props. Replace `public/cv.pdf` with your real CV.

Room colors are in `src/theme/palettes.js`.

## Deploy to GitHub Pages

1. In the repo, open **Settings → Pages** and set **Source** to **Deploy from a branch**, branch **`gh-pages`**, folder **`/ (root)`**.
2. Push to `main`. `.github/workflows/deploy.yml` builds the site and publishes `dist/` to the `gh-pages` branch.

`vite.config.js` uses `base: './'`, so the site works at `https://<user>.github.io/<repo>/` without changes.

## Project structure

```
src/
  data/portfolioData.js        all content
  components/isometric/        RoomStage (grid, walking, depth sort), Avatar, Room1–4, SVG primitives
  components/hud/              HUD, InfoDrawer (side drawer / bottom sheet), QuickCV
  hooks/                       useProgress (localStorage), useMediaQuery
  lib/                         iso math + BFS pathfinding, Web Audio sounds, unlock rules
  App.jsx                      state machine
```

## Controls

- Click the floor to walk; click an object (pulsing ring) to walk to it and open its panel.
- Tab / Enter also reach and open objects; Esc closes panels.
- Bottom bar: jump between unlocked rooms, "Unlock all" for free exploration, sound toggle (off by default), reset progress.
