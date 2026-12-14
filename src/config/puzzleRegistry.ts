import type { BasePuzzle } from '../engine/puzzles/BasePuzzle';
import { CubePuzzle } from '../engine/puzzles/CubePuzzle';
import { MirrorCubePuzzle } from '../engine/puzzles/MirrorCubePuzzle';

export interface PuzzleVariantConfig {
    id: string;
    size: number;
    labelKey: string;
    descKey: string;
    enabled: boolean;
}

export interface CreatedPuzzle {
    puzzle: BasePuzzle;
    scrambleMovesCount: number;
}

export interface PuzzleRegistryEntry {
    id: string;
    nameKey: string;
    variants: PuzzleVariantConfig[];
    defaultVariant: string;
    createPuzzle: (variantId: string) => CreatedPuzzle;
}

export const PUZZLE_REGISTRY: Record<string, PuzzleRegistryEntry> = {
    cube: {
        id: 'cube',
        nameKey: 'cube.name',
        variants: [
            { id: '2', size: 2, labelKey: 'cube.variants.2.label', descKey: 'cube.variants.2.desc', enabled: true },
            { id: '3', size: 3, labelKey: 'cube.variants.3.label', descKey: 'cube.variants.3.desc', enabled: true },
            { id: '4', size: 4, labelKey: 'cube.variants.4.label', descKey: 'cube.variants.4.desc', enabled: true },
            { id: '5', size: 5, labelKey: 'cube.variants.5.label', descKey: 'cube.variants.5.desc', enabled: true },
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
        nameKey: 'mirror.name',
        variants: [
            { id: '3', size: 3, labelKey: 'mirror.variants.3.label', descKey: 'mirror.variants.3.desc', enabled: true },
        ],
        defaultVariant: '3',
        createPuzzle: (): CreatedPuzzle => ({
            puzzle: new MirrorCubePuzzle(),
            scrambleMovesCount: 25,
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
