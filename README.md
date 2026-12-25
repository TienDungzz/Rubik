# Rubik 3D

An interactive 3D twisty-puzzle simulator built with **React**, **TypeScript**, **Vite**, and **Three.js**.

## Supported Puzzles

- **Classic Cubes**: `2x2`, `3x3`, `4x4`, `5x5` (`90°` orthogonal turns)
- **Shape Mods**: `Mirror Cube` (`3x3` asymmetric metallic cuboid solved by form)
- **Polyhedral Puzzles**:
  - **Pyraminx**: 4-face regular tetrahedron (`120°` tip & axial turns)
  - **Skewb**: Diagonal corner-turning cube (`120°` corner turns)
  - **Megaminx**: 12-face regular dodecahedron (`72°` pentagonal turns)

## Features

- **Rubik 3D Solving Academy (`/guides`)**: Dedicated bilingual guides for `2x2`, `3x3`, `4x4 & 5x5`, `Mirror Cube`, `Pyraminx`, `Skewb`, and `Megaminx` — featuring interactive Notation Playgrounds, step-by-step beginner flows, complete advanced libraries (Full 57 OLL, Full 21 PLL, 2x2 Ortega, 4x4/5x5 Parity & L2E, L3E/L4E, Sarah's Method, 4LLL), Ruwix-style 3D Algorithm Players with sticker masking, `localStorage` learning progress tracking, and an in-game `QuickGuideDrawer`.
- **Direct 3D Drag-to-Twist (`RaycastController`)**: Drag directly on any puzzle face to twist layers with mouse or touch, or drag the background to orbit freely.
- **In-Game HUD & Controls**: Automatic timer on first move, move counter, deterministic `Undo`, `Scramble`, `Reset`, view-relative buttons, keyboard shortcuts (`U, D, L, R, F, B` + `Shift` for prime), and a Settings modal (camera auto-snap toggle & turn speed).
- **Light / Dark / Auto Mode**: Synchronized CSS `light-dark()` UI tokens and live Three.js scene lighting/background/sticker palettes without losing puzzle progress.
- **Multilingual (`vi` / `en`)**: Powered by `i18next` with namespace-split JSON dictionaries and automatic `<html lang>` syncing.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Type-check and build production bundle (`tsc -b && vite build`)
- `npm run preview` — Preview production build locally
- `npm run typecheck` — Run TypeScript type checking (`tsc -b`)
- `npm run lint` — Run ESLint
- `npm test` — Run unit tests with Vitest

## Architecture

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module boundaries, polyhedron slicing math, and extension points.
