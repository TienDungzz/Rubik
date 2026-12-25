import type * as THREE from 'three';
import type { PuzzleMove } from '../types';

export type NotationPuzzleKind = 'cube' | 'mirror' | 'pyraminx' | 'skewb' | 'megaminx';

export type PuzzleOrientation = 'white-up' | 'yellow-up';

export type StickerMaskPreset =
    | 'full'
    | 'cross'
    | 'f2l'
    | 'oll'
    | 'pll'
    | 'last-layer'
    | 'corners'
    | 'edges'
    | 'centers'
    | 'tips';

export interface ParsedMoveStep {
    /** Canonical WCA token text (e.g. "R'", "U2", "Rw", "M2", "x"). */
    token: string;
    /** Deterministic move executed on the puzzle's local coordinate system. */
    move: PuzzleMove;
}

export interface ParseAlgorithmOptions {
    puzzleKind: NotationPuzzleKind;
    /** Cube dimension (2..5) used when puzzleKind is 'cube' or 'mirror'. Defaults to 3. */
    size?: number;
}

export interface StickerMaskOptions {
    preset: StickerMaskPreset;
    orientation?: PuzzleOrientation;
    /** Hex color for muted/irrelevant stickers (defaults to neutral studio grey). */
    maskedColor?: number;
}

export interface AppliedStickerMask {
    maskedMaterial: THREE.MeshStandardMaterial;
    dispose: () => void;
}
