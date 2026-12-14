import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { CubePuzzle } from '../../src/engine/puzzles/CubePuzzle';
import { resolvePuzzleSelection } from '../../src/config/puzzleRegistry';

describe('CubePuzzle', () => {
    it('builds the expected number of pieces for 2x2 through 5x5', () => {
        for (const size of [2, 3, 4, 5]) {
            const cube = new CubePuzzle({ size });
            expect(cube.group.children).toHaveLength(size * size * size);
            expect(cube.checkSolved()).toBe(true);
            cube.dispose();
        }
    });

    it('returns to solved state after scramble and inverse moves on 3x3, 4x4, and 5x5', () => {
        for (const size of [3, 4, 5]) {
            const cube = new CubePuzzle({ size });
            const moves = cube.getScrambleMoves(16);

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
        }
    });

    it('treats 4x4 as solved even if an inner center piece is rotated in place', () => {
        const cube = new CubePuzzle({ size: 4 });
        // Rotate a front-face center piece (+Z = 1.5, x = 0.5, y = 0.5) by 90° around Z
        const centerPiece = cube.group.children.find(
            (p) =>
                Math.abs(p.position.z - 1.5) < 0.01 &&
                Math.abs(p.position.x - 0.5) < 0.01 &&
                Math.abs(p.position.y - 0.5) < 0.01
        )!;
        centerPiece.rotateZ(Math.PI / 2);

        expect(cube.checkSolved()).toBe(true);
        cube.dispose();
    });

    it('resolves view-relative moves including F and B against camera orientation', () => {
        const cube = new CubePuzzle({ size: 3 });
        const identityCamQ = new THREE.Quaternion();

        expect(cube.resolveViewMove('r', false, identityCamQ)).toEqual({
            axis: 'x',
            layerValue: 1,
            angle: -Math.PI / 2,
        });
        expect(cube.resolveViewMove('f', false, identityCamQ)).toEqual({
            axis: 'z',
            layerValue: 1,
            angle: -Math.PI / 2,
        });
        expect(cube.resolveViewMove('b', false, identityCamQ)).toEqual({
            axis: 'z',
            layerValue: -1,
            angle: Math.PI / 2,
        });

        cube.dispose();
    });

    it('resolves direct 3D face drag into the matching slice rotation', () => {
        const cube = new CubePuzzle({ size: 3 });
        // Pick piece on front-right-top (1, 1, 1)
        const hitPiece = cube.group.children.find(
            (p) => p.position.x === 1 && p.position.y === 1 && p.position.z === 1
        )!;

        // Dragging UP (+Y) on the Front face (+Z) rotates the Right slice (x = 1) around -X (angle = -PI/2 on +X)
        const move = cube.resolveDragMove(
            hitPiece,
            new THREE.Vector3(0, 0, 1),
            new THREE.Vector3(0, 1, 0)
        );
        expect(move).toEqual({ axis: 'x', layerValue: 1, angle: -Math.PI / 2 });

        cube.dispose();
    });

    it('resolves puzzle registry selections for 2x2-5x5 and mirror cube', () => {
        expect(resolvePuzzleSelection('cube', '2').variantId).toBe('2');
        expect(resolvePuzzleSelection('cube', '4').variantId).toBe('4');
        expect(resolvePuzzleSelection('cube', '5').variantId).toBe('5');
        expect(resolvePuzzleSelection('mirror', '3').puzzleEntry.id).toBe('mirror');
        expect(resolvePuzzleSelection('unknown', '99').variantId).toBe('3');
    });
});
