# Architecture Overview

## Design Principles

1. **Decoupled 3D Engine (`src/engine/`)**: All Three.js scene management, camera controls, animation queuing, and puzzle math live in pure JS modules with zero React imports. This enables deterministic unit testing without WebGL and clean resource disposal under `React.StrictMode`.
2. **Feature-Based UI (`src/features/`)**: React pages and UI components are organized by domain (`home`, `play`) and communicate with the 3D engine through `usePuzzleEngine`.
3. **Config-Driven Puzzles (`src/config/puzzleRegistry.ts`)**: Puzzle metadata, default sizes, and factories are registered centrally so new twisty puzzles can be added without modifying routing or core loop code.

## Module Map

- `src/app/Providers.tsx`: Composes `I18nextProvider` and `ThemeContext` (persisting theme preference, syncing `prefers-color-scheme`, `<meta name="color-scheme">`, and `<html lang>`).
- `src/config/themes.ts`: Defines Light/Dark 3D scene lighting, fog, starfield, and sticker palettes (`SCENE_THEMES`).
- `src/config/puzzleRegistry.ts`: Registers puzzle metadata (`nameKey`, `variants`), default variants, and puzzle factories.
- `src/i18n/index.ts`: Configures `i18next` with namespace-split JSON dictionaries (`common`, `home`, `play`, `puzzles`) for `vi` and `en`.
- `src/engine/core/SceneManager.ts`: Owns `THREE.Scene`, `THREE.WebGLRenderer`, lights, starfield, floor shadow plane, runtime `applyTheme()`, and the single `requestAnimationFrame` loop.
- `src/engine/core/CameraController.ts`: Wraps `TrackballControls` and isometric corner snapping.
- `src/engine/core/RaycastController.ts`: Maps direct 3D pointer/touch drags on puzzle faces to slice twists while pausing camera orbit.
- `src/engine/core/AnimationQueue.ts`: Sequential, delta-time driven move queue supporting rapid inputs, undo history, and clean cancellation.
- `src/engine/puzzles/BasePuzzle.ts`: Shared interface/base class for twisty puzzles.
- `src/engine/puzzles/CubePuzzle.ts`: `NxN` cube implementation (`2x2`–`5x5` with 6-face sticker uniformity win detection and drag-to-twist).
- `src/engine/puzzles/MirrorCubePuzzle.ts`: `3x3` asymmetric bump cube variant using logical grid tracking.
- `src/engine/puzzles/PyraminxPuzzle.ts`: 4-face tetrahedral puzzle (`120°` body & tip twists) built via `polyhedronSlicer.ts`.
- `src/engine/puzzles/SkewbPuzzle.ts`: Diagonal corner-turning cube (`120°` twists) built via `polyhedronSlicer.ts`.
- `src/engine/puzzles/MegaminxPuzzle.ts`: 12-face regular dodecahedron (`72°` pentagonal twists, 62 pieces sharing 13 materials) built via `polyhedronSlicer.ts`.
- `src/engine/utils/polyhedronSlicer.ts`: Half-space polygon clipping and grouped Three.js geometry generator for arbitrary convex polyhedra.
- `src/features/home/HomeHeroPreview.tsx`: Interactive 3D pedestal showcase reusing `SceneManager` (`previewMode: true`, illuminated metallic pedestal + volumetric light beam).
- `src/features/home/RubikSnakeTitle.tsx`: Photorealistic 3D sculpted Rubik-Snake wordmark (`src/assets/rubik-3d-wordmark.png`) with animated diamond starburst sparkles.
- `src/components/layout/TopBar.tsx` & `src/components/settings/SettingsModal.tsx`: Minimalist header gear button opening unified Theme, Language, and gameplay settings.
- `src/hooks/usePuzzleEngine.ts`: Bridges `SceneManager` lifecycle and callbacks (`onReady`, `onSolved`) to React components.
