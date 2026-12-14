import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { CubePuzzle } from '../../src/engine/puzzles/CubePuzzle';
import { resolvePuzzleSelection } from '../../src/config/puzzleRegistry';

describe('CubePuzzle', () => {
    it('builds the expected number of pieces for 2x2 and 3x3', () => {
        const cube2 = new CubePuzzle({ size: 2 });
        expect(cube2.group.children).toHaveLength(8);
        expect(cube2.checkSolved()).toBe(true);
        cube2.dispose();

        const cube3 = new CubePuzzle({ size: 3 });
        expect(cube3.group.children).toHaveLength(27);
        expect(cube3.checkSolved()).toBe(true);
        cube3.dispose();
    });

    it('returns to solved state after applying a move and its inverse', () => {
        const cube = new CubePuzzle({ size: 3 });
        const moves = cube.getScrambleMoves(15);

        for (const move of moves) {
            cube.applyMoveInstant(move);
        }
        expect(cube.checkSolved()).toBe(false);

        for (let i = moves.length - 1; i >= 0; i--) {
            const m = moves[i];
            cube.applyMoveInstant({ axis: m.axis, layerValue: m.layerValue, angle: -m.angle });
        }
        expect(cube.checkSolved()).toBe(true);
        cube.dispose();
    });

    it('resolves view-relative moves against camera orientation', () => {
        const cube = new CubePuzzle({ size: 3 });
        const identityCamQ = new THREE.Quaternion();

        const rightMove = cube.resolveViewMove('r', false, identityCamQ);
        expect(rightMove).toEqual({ axis: 'x', layerValue: 1, angle: -Math.PI / 2 });

        const rightPrimeMove = cube.resolveViewMove('r', true, identityCamQ);
        expect(rightPrimeMove).toEqual({ axis: 'x', layerValue: 1, angle: Math.PI / 2 });

        cube.dispose();
    });

    it('resolves puzzle registry selections safely with fallback', () => {
        expect(resolvePuzzleSelection('cube', '2').variantId).toBe('2');
        expect(resolvePuzzleSelection('cube', '3').variantId).toBe('3');
        expect(resolvePuzzleSelection('cube', '4').variantId).toBe('3');
        expect(resolvePuzzleSelection('unknown', '99').variantId).toBe('3');
    });
});
