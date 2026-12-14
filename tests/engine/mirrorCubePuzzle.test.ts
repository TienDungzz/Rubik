import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { SCENE_THEMES } from '../../src/config/themes';
import { MirrorCubePuzzle } from '../../src/engine/puzzles/MirrorCubePuzzle';

describe('MirrorCubePuzzle', () => {
    it('builds 27 pieces and checks solved state accurately across scramble and inverse', () => {
        const mirror = new MirrorCubePuzzle();
        expect(mirror.group.children).toHaveLength(27);
        expect(mirror.checkSolved()).toBe(true);

        const moves = mirror.getScrambleMoves(12);
        for (const move of moves) {
            mirror.applyMoveInstant(move);
        }
        expect(mirror.checkSolved()).toBe(false);

        for (let i = moves.length - 1; i >= 0; i--) {
            const m = moves[i];
            mirror.applyMoveInstant({ axis: m.axis, layerValue: m.layerValue, angle: -m.angle });
        }
        expect(mirror.checkSolved()).toBe(true);
        mirror.dispose();
    });

    it('updates logical grid on layer turns so subsequent slice selections remain accurate', () => {
        const mirror = new MirrorCubePuzzle();
        const rightMove = { axis: 'x' as const, layerValue: 1, angle: -Math.PI / 2 };
        mirror.applyMoveInstant(rightMove);

        // Middle slice along Y (layer 0) should still contain exactly 9 pieces
        expect(mirror.selectLayerPieces('y', 0)).toHaveLength(9);

        const hitPiece = mirror.group.children[0];
        const dragMove = mirror.resolveDragMove(
            hitPiece,
            new THREE.Vector3(0, 0, 1),
            new THREE.Vector3(1, 0, 0)
        );
        expect(dragMove).not.toBeNull();

        mirror.applyTheme(SCENE_THEMES.light);
        mirror.dispose();
    });
});
