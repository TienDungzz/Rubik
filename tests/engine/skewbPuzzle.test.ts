import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { SCENE_THEMES } from '../../src/config/themes';
import { resolvePuzzleSelection } from '../../src/config/puzzleRegistry';
import { SkewbPuzzle } from '../../src/engine/puzzles/SkewbPuzzle';

describe('SkewbPuzzle', () => {
    it('builds 14 pieces (8 corners + 6 diamond face centers) and starts solved', () => {
        const skewb = new SkewbPuzzle();
        expect(skewb.group.children).toHaveLength(14);
        expect(skewb.checkSolved()).toBe(true);
        skewb.dispose();
    });

    it('returns to solved state after scramble and inverse 120-degree diagonal turns', () => {
        const skewb = new SkewbPuzzle();
        const moves = skewb.getScrambleMoves(12);

        for (const move of moves) {
            skewb.applyMoveInstant(move);
        }
        expect(skewb.checkSolved()).toBe(false);

        for (let i = moves.length - 1; i >= 0; i--) {
            const m = moves[i];
            skewb.applyMoveInstant({
                axis: m.axis,
                axisVec: m.axisVec,
                layerValue: m.layerValue,
                angle: -m.angle,
            });
        }
        expect(skewb.checkSolved()).toBe(true);
        skewb.dispose();
    });

    it('resolves view-relative moves, drag moves, theme changes, and registry entry', () => {
        const skewb = new SkewbPuzzle();
        const move = skewb.resolveViewMove('r', false, new THREE.Quaternion());
        expect(move).not.toBeNull();
        expect(Math.abs(move!.angle)).toBeCloseTo((2 * Math.PI) / 3);

        const frontHitPoint = new THREE.Vector3(0, 0, 1.2);
        const frontPiece = skewb.group.children.reduce((best, curr) =>
            curr.position.distanceTo(frontHitPoint) < best.position.distanceTo(frontHitPoint)
                ? curr
                : best
        );
        const dragMove = skewb.resolveDragMove(
            frontPiece,
            new THREE.Vector3(0, 0, 1),
            new THREE.Vector3(1, 1, 0).normalize(),
            frontHitPoint
        );
        expect(dragMove).not.toBeNull();

        skewb.applyTheme(SCENE_THEMES.light);
        expect(resolvePuzzleSelection('skewb', '2').puzzleEntry.id).toBe('skewb');

        skewb.dispose();
    });
});
