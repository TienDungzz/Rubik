import { describe, expect, it } from 'vitest';
import {
    AlgorithmParseError,
    invertSteps,
    parseAlgorithm,
    tokenizeAlgorithm,
} from '../../src/engine/notation';
import { CubePuzzle } from '../../src/engine/puzzles/CubePuzzle';
import { MegaminxPuzzle } from '../../src/engine/puzzles/MegaminxPuzzle';
import { MirrorCubePuzzle } from '../../src/engine/puzzles/MirrorCubePuzzle';
import { PyraminxPuzzle } from '../../src/engine/puzzles/PyraminxPuzzle';
import { SkewbPuzzle } from '../../src/engine/puzzles/SkewbPuzzle';

describe('WCA algorithm parser & deterministic playback', () => {
    it('tokenizes algorithms cleanly while ignoring grouping parentheses and smart quotes', () => {
        expect(tokenizeAlgorithm("(R U R’ U') [F2]  M2")).toEqual([
            'R',
            'U',
            "R'",
            "U'",
            'F2',
            'M2',
        ]);
        expect(tokenizeAlgorithm('   ')).toEqual([]);
    });

    it('parses and solves the Ruwix OLL reference algorithm (L\' R U R\' U\' L R\' F R F\') on 3x3', () => {
        const steps = parseAlgorithm("L' R U R' U' L R' F R F'", {
            puzzleKind: 'cube',
            size: 3,
        });
        expect(steps).toHaveLength(10);

        const cube = new CubePuzzle({ size: 3 });
        for (const move of invertSteps(steps)) {
            cube.applyMoveInstant(move);
        }
        expect(cube.checkSolved()).toBe(false);

        for (const step of steps) {
            cube.applyMoveInstant(step.move);
        }
        expect(cube.checkSolved()).toBe(true);
        cube.dispose();
    });

    it('supports middle slices (M/E/S), wide moves (r/Rw), and cube rotations (x/y/z) on 3x3–5x5', () => {
        const cases: Array<{ size: number; alg: string; expectedTokens: number }> = [
            { size: 3, alg: 'M2 U M2 U2 M2 U M2', expectedTokens: 7 }, // H-Perm
            { size: 3, alg: "x R' U R' D2 R U' R' D2 R2 x'", expectedTokens: 11 }, // Aa-Perm
            { size: 3, alg: "r' U2 R U R' U r", expectedTokens: 7 }, // OLL 5 wide
            { size: 2, alg: "R2 U' B2 U2 R2 U' R2", expectedTokens: 7 }, // 2x2 Ortega PBL
            {
                size: 4,
                alg: "Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'",
                expectedTokens: 18,
            }, // 4x4 OLL Parity
            { size: 5, alg: "3Rw U 2R' U' 3Rw' 2R", expectedTokens: 6 }, // 5x5 multi-layer + inner slice
        ];

        for (const tc of cases) {
            const steps = parseAlgorithm(tc.alg, { puzzleKind: 'cube', size: tc.size });
            expect(steps).toHaveLength(tc.expectedTokens);

            const cube = new CubePuzzle({ size: tc.size });
            for (const move of invertSteps(steps)) {
                cube.applyMoveInstant(move);
            }
            expect(cube.checkSolved()).toBe(false);

            for (const step of steps) {
                cube.applyMoveInstant(step.move);
            }
            expect(cube.checkSolved()).toBe(true);
            cube.dispose();
        }
    });

    it('executes T-Perm cleanly on MirrorCubePuzzle including inverse setup', () => {
        const steps = parseAlgorithm("R U R' U' R' F R2 U' R' U' R U R' F'", {
            puzzleKind: 'mirror',
        });
        expect(steps).toHaveLength(14);

        const mirror = new MirrorCubePuzzle();
        for (const move of invertSteps(steps)) {
            mirror.applyMoveInstant(move);
        }
        expect(mirror.checkSolved()).toBe(false);

        for (const step of steps) {
            mirror.applyMoveInstant(step.move);
        }
        expect(mirror.checkSolved()).toBe(true);
        mirror.dispose();
    });

    it('parses and executes Pyraminx body and tip moves deterministically', () => {
        const steps = parseAlgorithm("R' L R L' u l' r b'", { puzzleKind: 'pyraminx' });
        expect(steps).toHaveLength(8);

        const pyraminx = new PyraminxPuzzle();
        for (const move of invertSteps(steps)) {
            pyraminx.applyMoveInstant(move);
        }
        expect(pyraminx.checkSolved()).toBe(false);

        for (const step of steps) {
            pyraminx.applyMoveInstant(step.move);
        }
        expect(pyraminx.checkSolved()).toBe(true);
        pyraminx.dispose();
    });

    it('parses and executes Skewb Sledgehammer (R\' L R L\') with exact order-6 cycle', () => {
        const steps = parseAlgorithm("R' L R L'", { puzzleKind: 'skewb' });
        expect(steps).toHaveLength(4);

        const skewb = new SkewbPuzzle();
        for (const move of invertSteps(steps)) {
            skewb.applyMoveInstant(move);
        }
        expect(skewb.checkSolved()).toBe(false);

        for (const step of steps) {
            skewb.applyMoveInstant(step.move);
        }
        expect(skewb.checkSolved()).toBe(true);

        // Sledgehammer has exact order 6 on a Skewb (lcm(2 center swaps, 3 corner twists) = 6)
        for (let rep = 0; rep < 6; rep++) {
            for (const step of steps) {
                skewb.applyMoveInstant(step.move);
            }
        }
        expect(skewb.checkSolved()).toBe(true);
        skewb.dispose();
    });

    it('parses and executes Megaminx 12-face moves (F, R, U, BR, BL)', () => {
        const steps = parseAlgorithm("F R U R' U' F' BR BL'", { puzzleKind: 'megaminx' });
        expect(steps).toHaveLength(8);

        const megaminx = new MegaminxPuzzle();
        for (const move of invertSteps(steps)) {
            megaminx.applyMoveInstant(move);
        }
        expect(megaminx.checkSolved()).toBe(false);

        for (const step of steps) {
            megaminx.applyMoveInstant(step.move);
        }
        expect(megaminx.checkSolved()).toBe(true);
        megaminx.dispose();
    });

    it('throws AlgorithmParseError for invalid tokens or unsupported layer bounds', () => {
        expect(() => parseAlgorithm('Q', { puzzleKind: 'cube', size: 3 })).toThrow(
            AlgorithmParseError
        );
        expect(() => parseAlgorithm('M', { puzzleKind: 'cube', size: 2 })).toThrow(
            AlgorithmParseError
        );
        expect(() => parseAlgorithm('4Rw', { puzzleKind: 'cube', size: 3 })).toThrow(
            AlgorithmParseError
        );
        expect(() => parseAlgorithm('F', { puzzleKind: 'pyraminx' })).toThrow(AlgorithmParseError);
    });
});
