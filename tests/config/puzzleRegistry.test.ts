import { describe, expect, it } from 'vitest';
import { PUZZLE_REGISTRY, resolvePuzzleSelection } from '../../src/config/puzzleRegistry';

describe('puzzleRegistry', () => {
    it('defines valid pieceCount and turnAngleDeg metadata matching built puzzles', () => {
        for (const entry of Object.values(PUZZLE_REGISTRY)) {
            for (const variant of entry.variants) {
                expect(variant.turnAngleDeg).toBeGreaterThan(0);
                const { puzzle } = entry.createPuzzle(variant.id);
                expect(puzzle.group.children).toHaveLength(variant.pieceCount);
                puzzle.dispose();
            }
        }
    });

    it('falls back gracefully for unknown puzzle or disabled variant', () => {
        expect(resolvePuzzleSelection('unknown', '99').puzzleEntry.id).toBe('cube');
        expect(resolvePuzzleSelection('megaminx', '3').puzzleEntry.id).toBe('megaminx');
    });
});
