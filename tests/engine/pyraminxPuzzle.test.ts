import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { SCENE_THEMES } from '../../src/config/themes';
import { resolvePuzzleSelection } from '../../src/config/puzzleRegistry';
import { PyraminxPuzzle } from '../../src/engine/puzzles/PyraminxPuzzle';

describe('PyraminxPuzzle', () => {
    it('builds 14 tetrahedral pieces (4 tips, 6 edges, 4 axial centers) and starts solved', () => {
        const pyraminx = new PyraminxPuzzle();
        expect(pyraminx.group.children).toHaveLength(14);
        expect(pyraminx.checkSolved()).toBe(true);
        pyraminx.dispose();
    });

    it('returns to solved state after scramble and inverse 120-degree turns', () => {
        const pyraminx = new PyraminxPuzzle();
        const moves = pyraminx.getScrambleMoves(14);

        for (const move of moves) {
            pyraminx.applyMoveInstant(move);
        }
        expect(pyraminx.checkSolved()).toBe(false);

        for (let i = moves.length - 1; i >= 0; i--) {
            const m = moves[i];
            pyraminx.applyMoveInstant({
                axis: m.axis,
                axisVec: m.axisVec,
                layerValue: m.layerValue,
                angle: -m.angle,
            });
        }
        expect(pyraminx.checkSolved()).toBe(true);
        pyraminx.dispose();
    });

    it('resolves view-relative moves, drag moves, theme changes, and registry entry', () => {
        const pyraminx = new PyraminxPuzzle();
        const move = pyraminx.resolveViewMove('u', false, new THREE.Quaternion());
        expect(move).not.toBeNull();
        expect(Math.abs(move!.angle)).toBeCloseTo((2 * Math.PI) / 3);

        const edgePiece = pyraminx.group.children.find((p) => !p.userData.isTip)!;
        const dragMove = pyraminx.resolveDragMove(
            edgePiece,
            new THREE.Vector3(0, 1 / 3, (2 * Math.sqrt(2)) / 3).normalize(),
            new THREE.Vector3(1, 0, 0),
            edgePiece.position.clone().add(new THREE.Vector3(0, 0.2, 0.3))
        );
        expect(dragMove).not.toBeNull();

        pyraminx.applyTheme(SCENE_THEMES.light);
        expect(resolvePuzzleSelection('pyraminx', '3').puzzleEntry.id).toBe('pyraminx');

        pyraminx.dispose();
    });
});
