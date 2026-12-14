import type { BasePuzzle } from '../engine/puzzles/BasePuzzle';
import { CubePuzzle } from '../engine/puzzles/CubePuzzle';
import { MirrorCubePuzzle } from '../engine/puzzles/MirrorCubePuzzle';
import { PyraminxPuzzle } from '../engine/puzzles/PyraminxPuzzle';
import { SkewbPuzzle } from '../engine/puzzles/SkewbPuzzle';
import { MegaminxPuzzle } from '../engine/puzzles/MegaminxPuzzle';

export type PuzzleCategory = 'classic' | 'shape' | 'polyhedral';

export interface PuzzleVariantConfig {
    id: string;
    size: number;
    labelKey: string;
    descKey: string;
    pieceCount: number;
    turnAngleDeg: number;
    enabled: boolean;
}

export interface CreatedPuzzle {
    puzzle: BasePuzzle;
    scrambleMovesCount: number;
}

export interface PuzzleRegistryEntry {
    id: string;
    category: PuzzleCategory;
    nameKey: string;
    summaryKey: string;
    variants: PuzzleVariantConfig[];
    defaultVariant: string;
    createPuzzle: (variantId: string) => CreatedPuzzle;
}

export const PUZZLE_CATEGORIES: readonly PuzzleCategory[] = ['classic', 'shape', 'polyhedral'];

export const PUZZLE_REGISTRY: Record<string, PuzzleRegistryEntry> = {
    cube: {
        id: 'cube',
        category: 'classic',
        nameKey: 'cube.name',
        summaryKey: 'cube.summary',
        variants: [
            { id: '2', size: 2, labelKey: 'cube.variants.2.label', descKey: 'cube.variants.2.desc', pieceCount: 8, turnAngleDeg: 90, enabled: true },
            { id: '3', size: 3, labelKey: 'cube.variants.3.label', descKey: 'cube.variants.3.desc', pieceCount: 27, turnAngleDeg: 90, enabled: true },
            { id: '4', size: 4, labelKey: 'cube.variants.4.label', descKey: 'cube.variants.4.desc', pieceCount: 64, turnAngleDeg: 90, enabled: true },
            { id: '5', size: 5, labelKey: 'cube.variants.5.label', descKey: 'cube.variants.5.desc', pieceCount: 125, turnAngleDeg: 90, enabled: true },
        ],
        defaultVariant: '3',
        createPuzzle: (variantId: string): CreatedPuzzle => {
            const parsed = Number.parseInt(variantId, 10);
            const size = parsed >= 2 && parsed <= 5 ? parsed : 3;
            return {
                puzzle: new CubePuzzle({ size }),
                scrambleMovesCount: size * 10,
            };
        },
    },
    mirror: {
        id: 'mirror',
        category: 'shape',
        nameKey: 'mirror.name',
        summaryKey: 'mirror.summary',
        variants: [
            { id: '3', size: 3, labelKey: 'mirror.variants.3.label', descKey: 'mirror.variants.3.desc', pieceCount: 27, turnAngleDeg: 90, enabled: true },
        ],
        defaultVariant: '3',
        createPuzzle: (): CreatedPuzzle => ({
            puzzle: new MirrorCubePuzzle(),
            scrambleMovesCount: 25,
        }),
    },
    pyraminx: {
        id: 'pyraminx',
        category: 'polyhedral',
        nameKey: 'pyraminx.name',
        summaryKey: 'pyraminx.summary',
        variants: [
            { id: '3', size: 3, labelKey: 'pyraminx.variants.3.label', descKey: 'pyraminx.variants.3.desc', pieceCount: 14, turnAngleDeg: 120, enabled: true },
        ],
        defaultVariant: '3',
        createPuzzle: (): CreatedPuzzle => ({
            puzzle: new PyraminxPuzzle(),
            scrambleMovesCount: 16,
        }),
    },
    skewb: {
        id: 'skewb',
        category: 'polyhedral',
        nameKey: 'skewb.name',
        summaryKey: 'skewb.summary',
        variants: [
            { id: '2', size: 2, labelKey: 'skewb.variants.2.label', descKey: 'skewb.variants.2.desc', pieceCount: 14, turnAngleDeg: 120, enabled: true },
        ],
        defaultVariant: '2',
        createPuzzle: (): CreatedPuzzle => ({
            puzzle: new SkewbPuzzle(),
            scrambleMovesCount: 15,
        }),
    },
    megaminx: {
        id: 'megaminx',
        category: 'polyhedral',
        nameKey: 'megaminx.name',
        summaryKey: 'megaminx.summary',
        variants: [
            { id: '3', size: 3, labelKey: 'megaminx.variants.3.label', descKey: 'megaminx.variants.3.desc', pieceCount: 62, turnAngleDeg: 72, enabled: true },
        ],
        defaultVariant: '3',
        createPuzzle: (): CreatedPuzzle => ({
            puzzle: new MegaminxPuzzle(),
            scrambleMovesCount: 24,
        }),
    },
};

export interface ResolvedPuzzleSelection {
    puzzleEntry: PuzzleRegistryEntry;
    variantId: string;
}

export function resolvePuzzleSelection(
    puzzleId: string | null | undefined,
    variantId: string | number | null | undefined
): ResolvedPuzzleSelection {
    const entry = (puzzleId && PUZZLE_REGISTRY[puzzleId]) || PUZZLE_REGISTRY.cube;
    const normalizedVariant = variantId !== null && variantId !== undefined ? String(variantId) : '';
    const validVariant = entry.variants.find((v) => v.id === normalizedVariant && v.enabled);

    return {
        puzzleEntry: entry,
        variantId: validVariant ? validVariant.id : entry.defaultVariant,
    };
}
