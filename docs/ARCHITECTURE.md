# Architecture Overview

## Design Principles

1. **Decoupled 3D Engine (`src/engine/`)**: All Three.js scene management, camera controls, animation queuing, and puzzle math live in pure JS modules with zero React imports. This enables deterministic unit testing without WebGL and clean resource disposal under `React.StrictMode`.
2. **Feature-Based UI (`src/features/`)**: React pages and UI components are organized by domain (`home`, `play`, `guides`) and communicate with the 3D engine through `usePuzzleEngine` and `AlgorithmSceneController`.
3. **Config-Driven Puzzles (`src/config/puzzleRegistry.ts`)**: Puzzle metadata, default sizes, and factories are registered centrally so new twisty puzzles can be added without modifying routing or core loop code.

## Module Map

- `src/app/Providers.tsx`: Composes `I18nextProvider` and `ThemeContext` (persisting theme preference, syncing `prefers-color-scheme`, `<meta name="color-scheme">`, and `<html lang>`).
- `src/config/themes.ts`: Defines Light/Dark 3D scene lighting, fog, starfield, and sticker palettes (`SCENE_THEMES`).
- `src/config/puzzleRegistry.ts`: Registers puzzle metadata (`nameKey`, `variants`), default variants, and puzzle factories.
- `src/i18n/index.ts`: Configures `i18next` with namespace-split JSON dictionaries (`common`, `home`, `play`, `puzzles`, `guides`) for `vi` and `en`.
- `src/engine/core/SceneManager.ts`: Owns `THREE.Scene`, `THREE.WebGLRenderer`, lights, starfield, floor shadow plane, runtime `applyTheme()`, and the single `requestAnimationFrame` loop.
- `src/engine/core/AlgorithmSceneController.ts`: Pure Three.js step-by-step algorithm playback controller supporting inverse setup, sticker masking, back-face hint tiles, and deterministic stepping/jumping.
- `src/engine/notation/`: Deterministic WCA notation parser (`algorithmParser.ts`) and 3D sticker masking / Roofpig-style hint generator (`stickerMask.ts`) for all 5 puzzle families.
- `src/engine/core/CameraController.ts`: Wraps `TrackballControls` and isometric corner snapping.
- `src/engine/core/RaycastController.ts`: Maps direct 3D pointer/touch drags on puzzle faces to slice twists while pausing camera orbit.
- `src/engine/core/AnimationQueue.ts`: Sequential, delta-time driven move queue supporting rapid inputs, undo history, and clean cancellation.
- `src/engine/puzzles/BasePuzzle.ts`: Shared interface/base class for twisty puzzles (supporting single-slice, multi-layer wide moves, and whole-puzzle rotations).
- `src/engine/puzzles/CubePuzzle.ts`: `NxN` cube implementation (`2x2`–`5x5` with 6-face sticker uniformity win detection and drag-to-twist).
- `src/engine/puzzles/MirrorCubePuzzle.ts`: `3x3` asymmetric bump cube variant using logical grid tracking.
- `src/engine/puzzles/PyraminxPuzzle.ts`: 4-face tetrahedral puzzle (`120°` body & tip twists) built via `polyhedronSlicer.ts`.
- `src/engine/puzzles/SkewbPuzzle.ts`: Diagonal corner-turning cube (`120°` twists) built via `polyhedronSlicer.ts`.
- `src/engine/puzzles/MegaminxPuzzle.ts`: 12-face regular dodecahedron (`72°` pentagonal twists, 62 pieces sharing 13 materials) built via `polyhedronSlicer.ts`.
- `src/engine/utils/polyhedronSlicer.ts`: Half-space polygon clipping and grouped Three.js geometry generator for arbitrary convex polyhedra.
- `src/data/guides/`: Dedicated per-puzzle guide modules (`cube3x3.ts`, `cube3x3Oll.ts`, `cube3x3Pll.ts`, `cube2x2.ts`, `bigCubes.ts`, `mirrorCube.ts`, `pyraminx.ts`, `skewb.ts`, `megaminx.ts`) and pure-math 2D OLL pattern deriver (`cubePatternDeriver.ts`).
- `src/features/guides/`: Rubik Academy Hub (`GuidesHubPage.tsx`), dedicated guide pages (`PuzzleGuidePage.tsx`), Ruwix-style 3D player (`AlgorithmPlayer3D.tsx`), 2D SVG visualizer (`CasePatternSvg.tsx`), interactive notation playground (`NotationPlayground.tsx`), top-layer preview dialog (`AlgorithmPreviewDialog.tsx`), and in-game side drawer (`QuickGuideDrawer.tsx`).
- `src/features/home/HomeHeroPreview.tsx`: Interactive 3D pedestal showcase reusing `SceneManager` (`previewMode: true`, illuminated metallic pedestal + volumetric light beam).
- `src/features/home/RubikSnakeTitle.tsx`: Photorealistic 3D sculpted Rubik-Snake wordmark (`src/assets/rubik-3d-wordmark.png`) with animated diamond starburst sparkles.
- `src/components/layout/TopBar.tsx` & `src/components/settings/SettingsModal.tsx`: Responsive header and native `<dialog>` settings panel.
- `src/hooks/usePuzzleEngine.ts` & `src/hooks/useGuideProgress.ts`: React bridges for 3D scene lifecycle and `localStorage`-backed learning progress.
