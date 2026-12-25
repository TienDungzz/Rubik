import { describe, expect, it } from 'vitest';
import { MEGAMINX_GUIDE } from '../../src/data/guides/megaminx';
import { MIRROR_CUBE_GUIDE } from '../../src/data/guides/mirrorCube';
import { PYRAMINX_GUIDE } from '../../src/data/guides/pyraminx';
import { SKEWB_GUIDE } from '../../src/data/guides/skewb';
import type { PuzzleGuideConfig } from '../../src/data/guides/types';
import { invertSteps, parseAlgorithm } from '../../src/engine/notation';
import type { BasePuzzle } from '../../src/engine/puzzles/BasePuzzle';
import { MegaminxPuzzle } from '../../src/engine/puzzles/MegaminxPuzzle';
import { MirrorCubePuzzle } from '../../src/engine/puzzles/MirrorCubePuzzle';
import { PyraminxPuzzle } from '../../src/engine/puzzles/PyraminxPuzzle';
import { SkewbPuzzle } from '../../src/engine/puzzles/SkewbPuzzle';

function verifyAllGuideAlgorithms(guide: PuzzleGuideConfig, createPuzzle: () => BasePuzzle): number {
    const allCases = [
        ...guide.beginnerSteps.flatMap((s) => s.cases),
        ...guide.advancedSections.flatMap((s) => s.cases),
    ];

    for (const algCase of allCases) {
        const steps = parseAlgorithm(algCase.algorithm, {
            puzzleKind: guide.puzzleId,
            size: 3,
        });
        expect(steps.length, `${guide.slug}:${algCase.id} empty steps`).toBeGreaterThan(0);

        const puzzle = createPuzzle();
        for (const move of invertSteps(steps)) {
            puzzle.applyMoveInstant(move);
        }
        expect(puzzle.checkSolved(), `${guide.slug}:${algCase.id} was a no-op`).toBe(false);

        for (const step of steps) {
            puzzle.applyMoveInstant(step.move);
        }
        expect(puzzle.checkSolved(), `${guide.slug}:${algCase.id} failed to solve`).toBe(true);
        puzzle.dispose();
    }

    return allCases.length;
}

describe('3D mathematical verification of Stage 4 special puzzle guides', () => {
    it('verifies Mirror Cube 6 beginner steps and 10 Shape OLL/PLL algorithms on MirrorCubePuzzle', () => {
        expect(MIRROR_CUBE_GUIDE.beginnerSteps).toHaveLength(6);
        const advCount = MIRROR_CUBE_GUIDE.advancedSections.reduce(
            (sum, s) => sum + s.cases.length,
            0
        );
        expect(advCount).toBe(10);

        const verified = verifyAllGuideAlgorithms(MIRROR_CUBE_GUIDE, () => new MirrorCubePuzzle());
        expect(verified).toBeGreaterThanOrEqual(16);
    });

    it('verifies Pyraminx 4 beginner steps and 9 L3E/L4E/Keyhole algorithms on PyraminxPuzzle', () => {
        expect(PYRAMINX_GUIDE.beginnerSteps).toHaveLength(4);
        const advCount = PYRAMINX_GUIDE.advancedSections.reduce(
            (sum, s) => sum + s.cases.length,
            0
        );
        expect(advCount).toBe(9);

        const verified = verifyAllGuideAlgorithms(PYRAMINX_GUIDE, () => new PyraminxPuzzle());
        expect(verified).toBeGreaterThanOrEqual(14);
    });

    it('verifies Skewb Sarah Beginner (3 steps) & Intermediate (7 cases) on SkewbPuzzle', () => {
        expect(SKEWB_GUIDE.beginnerSteps).toHaveLength(3);
        const advCount = SKEWB_GUIDE.advancedSections.reduce((sum, s) => sum + s.cases.length, 0);
        expect(advCount).toBe(7);

        const verified = verifyAllGuideAlgorithms(SKEWB_GUIDE, () => new SkewbPuzzle());
        expect(verified).toBeGreaterThanOrEqual(10);
    });

    it('verifies Megaminx 6 beginner stages and 10 4LLL algorithms on MegaminxPuzzle', () => {
        expect(MEGAMINX_GUIDE.beginnerSteps).toHaveLength(6);
        const advCount = MEGAMINX_GUIDE.advancedSections.reduce(
            (sum, s) => sum + s.cases.length,
            0
        );
        expect(advCount).toBe(10);

        const verified = verifyAllGuideAlgorithms(MEGAMINX_GUIDE, () => new MegaminxPuzzle());
        expect(verified).toBeGreaterThanOrEqual(14);
    });
});
