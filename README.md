# Rubik 3D

An interactive 3D twisty-puzzle simulator built with **React**, **TypeScript**, **Vite**, and **Three.js**.

## Features

- **3D Interactive Cubes**: Playable `2x2` and `3x3` cubes with smooth delta-time layer rotations and queued move handling.
- **Smart Camera Snapping**: Free `TrackballControls` rotation with automatic isometric snapping so view-relative controls (`U`, `D`, `L`, `R`) stay intuitive.
- **Modular 3D Engine**: Framework-agnostic Three.js engine designed to scale across multiple puzzle geometries, themes, and languages.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking (`tsc -b`)
- `npm test` — Run unit tests with Vitest

## Controls

- **Mouse / Touch Drag**: Rotate camera around the cube.
- **On-screen Buttons / Keyboard**:
  - `U` / `D` / `L` / `R` — Rotate top, bottom, left, or right face relative to the current camera view.
  - Hold `Shift` + key (or tap `'` buttons) — Rotate counter-clockwise (prime move).

## Architecture

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module boundaries and extension points.
