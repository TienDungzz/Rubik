import type { BasePuzzle } from '../engine/puzzles/BasePuzzle';
import { CubePuzzle } from '../engine/puzzles/CubePuzzle';

export interface PuzzleVariantConfig {
    id: string;
    size: number;
    label: string;
    desc: string;
    enabled: boolean;
}

export interface CreatedPuzzle {
    puzzle: BasePuzzle;
    scrambleMovesCount: number;
}

export interface PuzzleRegistryEntry {
    id: string;
    name: string;
    variants: PuzzleVariantConfig[];
    defaultVariant: string;
    createPuzzle: (variantId: string) => CreatedPuzzle;
}

export const PUZZLE_REGISTRY: Record<string, PuzzleRegistryEntry> = {
    cube: {
        id: 'cube',
        name: "Rubik's Cube",
        variants: [
            { id: '2', size: 2, label: '2x2', desc: 'Easy', enabled: true },
            { id: '3', size: 3, label: '3x3', desc: 'Classic', enabled: true },
            { id: '4', size: 4, label: '4x4', desc: 'Coming soon', enabled: false },
        ],
        defaultVariant: '3',
        createPuzzle: (variantId: string): CreatedPuzzle => {
            const parsed = Number.parseInt(variantId, 10);
            const size = parsed === 2 || parsed === 3 ? parsed : 3;
            return {
                puzzle: new CubePuzzle({ size }),
                scrambleMovesCount: size * 10,
            };
        },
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
