# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026-12-25

### Added
- **Rubik 3D Solving Academy (`/guides` & `/guides/:puzzleSlug`)**: Complete Ruwix-inspired interactive learning system with 7 dedicated per-puzzle guides (`3x3`, `2x2`, `4x4 & 5x5 Big Cubes`, `Mirror Cube`, `Pyraminx`, `Skewb`, `Megaminx`) in `vi` and `en`.
- **Deterministic WCA Notation Parser & Sticker Masking (`src/engine/notation/`)**:
  - `algorithmParser.ts`: Supports outer faces, middle slices (`M E S`), wide/multi-layer moves (`r/Rw`, `2R`, `3Rw`), whole-cube rotations (`x y z`), Pyraminx body & tips (`U L R B / u l r b`), Skewb diagonal corners, and Megaminx 12-face `72°` turns with automatic `invertSteps()` setup.
  - `stickerMask.ts`: Selective grey sticker masking (`full`, `cross`, `f2l`, `oll`, `pll`, `last-layer`, `corners`, `centers`, `tips`), WCA `yellow-up` orientation, and dynamic Roofpig-style floating back-face hint tiles.
- **Interactive 3D Algorithm Player (`AlgorithmSceneController.ts`, `AlgorithmPlayer3D.tsx`)**: Step-by-step 3D playback (`Reset`, `Prev`, `Next`, `Play/Pause`), clickable notation strip, speed presets (`0.75× / 1× / 1.5×`), and `IntersectionObserver` WebGL context lifecycle protection.
- **Lightweight 2D Pattern Diagrams (`CasePatternSvg.tsx`) & Interactive Notation Playground (`NotationPlayground.tsx`)**: Zero-WebGL SVG visualizers across all 6 geometry families plus mathematically derived 2D OLL patterns (`cubePatternDeriver.ts`).
- **Complete Algorithm Libraries**:
  - `3x3`: 7-step Layer-by-Layer, 8 essential F2L cases, 10 2-Look OLL, **Full 57 OLL**, and **Full 21 PLL**.
  - `2x2`: 3-step LBL + **Full Ortega** (`7 OLL` + `5 PBL`).
  - `4x4 & 5x5`: 4-step Reduction + **4x4 OLL/PLL Parity** & **5x5 Last 2 Edges (L2E)**.
  - `Mirror Cube`: 6-step Shape LBL + 10 Shape OLL/PLL cases on brushed-gold `MirrorCubePuzzle`.
  - `Pyraminx`: 4-step LBL + **Full 5 L3E** + Keyhole & L4E triggers.
  - `Skewb`: **Sarah's Beginner (3 steps)** + **Sarah's Intermediate (7 cases)**.
  - `Megaminx`: 6-stage LBL + **Full 4-Look Last Layer (4LLL)** with pentagonal Niklas.
- **Learning Progress Persistence (`useGuideProgress.ts`) & In-Game `QuickGuideDrawer`**: Track completed steps & learned algorithms in `localStorage` with progress bars, `"Unlearned only"` filter, and a right-side quick lookup drawer inside `PlayPage` that preserves your active 3D solve.
- **3D Mathematical Proof Test Suite**: Added `algorithmParser.test.ts`, `stickerMask.test.ts`, `guideCatalog.test.ts`, `cubeGuidesMath.test.ts`, `specialGuidesMath.test.ts`, and `guideProgress.test.ts` verifying every algorithm across all 7 guides directly on the 3D puzzle engines.

## [1.3.0] - 2026-12-21

### Added
- `PuzzleIcon` component providing geometric vector glyphs for all 5 puzzle families (`Cube`, `Mirror`, `Pyraminx`, `Skewb`, `Megaminx`) across `HomePage` and `PlayPage`.
- Top-layer native `<dialog>` helper (`src/utils/dialog.ts`) with `@starting-style`, `transition-behavior: allow-discrete`, `overlay`, smooth exit fallback, and coordinate-based `closedby="any"` light-dismiss fallback.
- Active puzzle & variant header badge, ambient studio vignette, 3D rotating cube loading overlay, and `Ctrl+Z` / `Cmd+Z` undo keyboard shortcut on `PlayPage`.
- Collapsible dual-turn `MoveControls` dock grouping CW/CCW pairs (`U / U'`, `D / D'`, etc.) with directional cues and keypad show/hide toggle.
- 3-column puzzle specifications strip (pieces, turn angle, difficulty/profile) in the `HomePage` 3D Puzzle Studio.

### Changed
- Unified design language (`Plus Jakarta Sans` & `JetBrains Mono`, warm champagne-gold accent system, pearl-ivory Light Mode & obsidian Dark Mode palettes) across `HomePage`, `PlayPage`, `TopBar`, `GameHud`, `MoveControls`, `SettingsModal`, and `SolvedModal`.
- Upgraded `TopBar` to a responsive 3-slot grid aligning `Back`, active puzzle pill, centered `GameHud`, and `Settings` on one horizontal bar on desktop and cleanly stacking on mobile.
- Converted `SettingsModal` and `SolvedModal` to native modal `<dialog>` elements (`showModal()`), eliminating scroll-offset clipping bugs and blocking background keyboard moves while open.

### Fixed
- Rebuilt `src/assets/rubik-3d-wordmark.png` from raw 3D render via connected-component segmentation so all dark 3D extruded letter walls remain 100% opaque without holes or jagged corner flare artifacts.
- Replaced invalid `light-dark(radial-gradient(...))` CSS declarations with standards-compliant `light-dark(<color>, <color>)` stops inside gradients and framed Light Mode's dark-studio hero theater cleanly without washed-out grey overlays.
- Centered the `(puzzle + pedestal)` 3D ensemble around the origin in `SceneManager` (`previewMode`) so every puzzle size (`2x2`–`5x5` and polyhedra) orbits and frames cleanly above the golden pedestal.

## [1.2.1] - 2026-12-14

### Changed
- Upgraded `RubikSnakeTitle` from flat SVG polygons to the photorealistic 3D sculpted Rubik-Snake wordmark (`src/assets/rubik-3d-wordmark.png`) with animated diamond starburst glints.
- Built a real 3D illuminated metallic pedestal with glowing golden ring, upward volumetric light beam, and warm point light inside `SceneManager` (`previewMode`) to match the mockup 1:1.
- Seamless gradient-masked hero backdrop fading smoothly into the obsidian canvas and recessed split frosted-glass selector card with top-left gold sheen.

## [1.2.0] - 2026-12-14

### Changed
- Redesigned `HomePage` into a two-section luxury landing experience matching the approved mockup:
  - Full-bleed marketing hero featuring the brushed champagne-gold 3D Mirror Cube backdrop (`src/assets/hero-gold-mirror.jpg`) with subtle Ken Burns drift, sparkling multi-color Rubik-Snake `RUBIK 3D` wordmark (`RubikSnakeTitle`), and smooth-scroll `Play Now` CTA.
  - Single unified 2-column selector card below (`HomeHeroPreview` on an illuminated gold pedestal on the left; puzzle type & variant picker + `Start Solving` CTA on the right).
- Moved `ThemeToggle` and `LanguageSwitcher` inside `SettingsModal`, triggered from a single minimalist gear icon in `TopBar` across both `HomePage` and `PlayPage`.

### Removed
- Removed unused `PuzzleCard.tsx` and `PuzzleIllustration.tsx` superseded by the unified 2-column selector.

## [1.1.0] - 2026-12-14

### Added
- Live interactive 3D hero showcase (`HomeHeroPreview`) reusing `SceneManager` in `previewMode` (auto-orbit, transparent backdrop, drag-to-inspect, synced with active Light/Dark theme and selected puzzle variant).
- Vivid multi-color isometric/faceted SVG illustrations (`PuzzleIllustration`) with hover/selection animations on every `PuzzleCard`.
- Piece count and turn-angle specs metadata in `puzzleRegistry.ts` and localized hero labels in `vi`/`en`.

## [1.0.0] - 2026-12-14

### Added
- `MegaminxPuzzle` (12-face regular dodecahedron with 62 pieces — 12 centers, 30 edges, 20 corners — rotating in `72°` pentagonal steps), sharing 13 materials across pieces for smooth rendering.
- 12-color Megaminx palettes for both `dark` and `light` themes in `SCENE_THEMES`.
- Unit tests for `MegaminxPuzzle` (`tests/engine/megaminxPuzzle.test.ts`).
- Complete `README.md` and `docs/ARCHITECTURE.md` documentation for all supported twisty puzzles (`2x2`–`5x5` Cube, `Mirror Cube`, `Pyraminx`, `Skewb`, `Megaminx`).

## [0.6.0] - 2026-12-14

### Added
- Convex polyhedron half-space plane slicer (`src/engine/utils/polyhedronSlicer.ts`) with grouped sticker geometry builder and shared `arePolyhedralFacesUniform()` solve validator.
- `PyraminxPuzzle` (14 pieces: 4 tips, 6 edges, 4 axial centers; `120°` axial and tip twists).
- `SkewbPuzzle` (14 pieces: 8 corners, 6 diamond centers; `120°` diagonal corner turns).
- Categorized Puzzle Catalog on `HomePage` (`Classic Cubes`, `Shape Mods`, `Polyhedral Puzzles`) with `PuzzleCard` geometric icons and localized summaries.
- Direct `hitPointWorld` raycast drag support across polyhedral puzzles.
- Unit tests for `PyraminxPuzzle` and `SkewbPuzzle` (`tests/engine/pyraminxPuzzle.test.ts`, `tests/engine/skewbPuzzle.test.ts`).

## [0.5.0] - 2026-12-14

### Added
- `RaycastController` for direct 3D face dragging (mouse & touch) to twist any outer or inner slice while preserving background orbit rotation.
- Move history & deterministic `Undo` inside `AnimationQueue` and `SceneManager`.
- Expanded `CubePuzzle` support to `4x4` and `5x5` cubes with `F`/`B` view-relative controls and keyboard shortcuts.
- `MirrorCubePuzzle` (`3x3` asymmetric metallic shape-mod variant) registered in `puzzleRegistry` and selectable on `HomePage`.
- In-game `GameHud` (`useTimer`, move counter, `Undo`, `Scramble`, `Reset`) and `SettingsModal` (camera auto-snap toggle & layer turn speed presets).
- Unit tests for `AnimationQueue` undo, `4x4`/`5x5` face-uniformity solve checks, raycast drag resolution, and `MirrorCubePuzzle`.

### Fixed
- Updated `CubePuzzle.checkSolved()` to verify 6-face exterior sticker uniformity so symmetric center pieces on `4x4`/`5x5` cubes evaluate accurately.

## [0.4.0] - 2026-12-14

### Added
- Internationalization (`i18n`) powered by `i18next`, `react-i18next`, and `i18next-browser-languagedetector` with `vi` and `en` translations split by namespace (`common`, `home`, `play`, `puzzles`).
- `LanguageSwitcher` component in `TopBar` with persistent `localStorage` selection and automatic `<html lang>` synchronization.
- Translation-driven puzzle variant labels/descriptions in `puzzleRegistry.ts`.
- Unit tests (`tests/i18n/locales.test.ts`) enforcing 100% key parity between `vi` and `en` across all namespaces.

## [0.3.0] - 2026-12-14

### Added
- Synchronized Light / Dark / System theme support across both UI (`tokens.css`, `themes.css`, `color-scheme` + `light-dark()`) and the Three.js 3D scene (`SCENE_THEMES`, `SceneManager.applyTheme()`, `CubePuzzle.applyTheme()`).
- Anti-FOUC `<meta name="color-scheme">` and inline storage bootstrap in `index.html`.
- `Providers` (`ThemeProvider` with `prefers-color-scheme` and cross-tab `storage` sync) and `useTheme` hook.
- Shared `TopBar` layout component and accessible tri-state `ThemeToggle` (`Auto`, `Light`, `Dark`).
- Unit tests for theme resolution and in-place 3D material theme switching (`tests/theme/themeConfig.test.ts`).

## [0.2.0] - 2026-12-14

### Added
- Migrated entire codebase and Vitest test suite to strict **TypeScript** (`tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `@types/three`, `typescript-eslint`) with `npm run typecheck`.
- Restructured source tree into modular `app/`, `components/`, `config/`, `engine/`, `features/`, `hooks/`, and `styles/` directories.
- Pure Three.js engine modules decoupled from React: `SceneManager`, `CameraController`, `AnimationQueue`, `BasePuzzle`, and `CubePuzzle`.
- `puzzleRegistry` config and `usePuzzleEngine` hook for lifecycle-safe 3D canvas integration (`React.StrictMode` compatible).
- `Vitest` test suite covering `AnimationQueue` and `CubePuzzle` logic.
- Project documentation: `README.md`, `CHANGELOG.md`, and `docs/ARCHITECTURE.md`.
- URL query parameter routing (`/play?puzzle=cube&size=3`) so browser refreshes preserve the selected puzzle.

### Changed
- Replaced `window.rotateLayer` / `window.triggerRotation` globals with `SceneManager` methods and queued animations.
- Replaced `window.location.reload()` on "Play Again" with in-place `resetAndScramble()`.
- Switched layer rotation animation from fixed per-frame steps to delta-time based animation inside `AnimationQueue`.

### Fixed
- Removed leftover single-move test scramble call after full scramble.
- Updated Three.js color space setup from deprecated `THREE.sRGBEncoding` to `THREE.SRGBColorSpace`.
- Added full cleanup for Three.js geometries, materials, `TrackballControls`, and DOM event listeners on unmount.

## [0.1.0] - 2026-12-14

### Added
- Initial React + Vite + Three.js Rubik's Cube prototype with `2x2` and `3x3` cube support.
- Home page size selector (`2x2`, `3x3`, `4x4` placeholder) using `framer-motion`.
- 3D play scene with `TrackballControls`, starfield backdrop, isometric camera snapping, keyboard (`R`, `L`, `U`, `D` + `Shift`) and on-screen button controls.
