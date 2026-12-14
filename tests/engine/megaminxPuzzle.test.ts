import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { SCENE_THEMES } from '../../src/config/themes';
import { resolvePuzzleSelection } from '../../src/config/puzzleRegistry';
import { MegaminxPuzzle } from '../../src/engine/puzzles/MegaminxPuzzle';

describe('MegaminxPuzzle', () => {
    it('builds 62 dodecahedral pieces (12 centers, 30 edges, 20 corners) and starts solved', () => {
        const megaminx = new MegaminxPuzzle();
        expect(megaminx.group.children).toHaveLength(62);
        expect(megaminx.checkSolved()).toBe(true);

        // Top face slice should contain exactly 11 pieces (1 center + 5 edges + 5 corners)
        const topMove = megaminx.resolveViewMove('u', false, new THREE.Quaternion())!;
        expect(
            megaminx.selectLayerPieces(topMove.axis, topMove.layerValue, topMove.axisVec)
        ).toHaveLength(11);

        megaminx.dispose();
    });

    it('returns to solved state after scramble and inverse 72-degree turns', () => {
        const megaminx = new MegaminxPuzzle();
        const moves = megaminx.getScrambleMoves(20);

        for (const move of moves) {
            megaminx.applyMoveInstant(move);
        }
        expect(megaminx.checkSolved()).toBe(false);

        for (let i = moves.length - 1; i >= 0; i--) {
            const m = moves[i];
            megaminx.applyMoveInstant({
                axis: m.axis,
                axisVec: m.axisVec,
                layerValue: m.layerValue,
                angle: -m.angle,
            });
        }
        expect(megaminx.checkSolved()).toBe(true);
        megaminx.dispose();
    });

    it('resolves view moves, edge drag moves, theme changes, and registry entry', () => {
        const megaminx = new MegaminxPuzzle();
        const move = megaminx.resolveViewMove('f', false, new THREE.Quaternion());
        expect(move).not.toBeNull();
        expect(Math.abs(move!.angle)).toBeCloseTo((2 * Math.PI) / 5);

        // Pick an edge/corner piece near Top-Front (+Y, +Z)
        const target = new THREE.Vector3(0, 1.2, 1.1);
        const edgeOrCorner = megaminx.group.children.reduce((best, curr) =>
            curr.position.distanceTo(target) < best.position.distanceTo(target) ? curr : best
        );
        const dragMove = megaminx.resolveDragMove(
            edgeOrCorner,
            new THREE.Vector3(0, 1 / Math.sqrt(5), 2 / Math.sqrt(5)).normalize(),
            new THREE.Vector3(1, 0, 0),
            edgeOrCorner.position.clone()
        );
        expect(dragMove).not.toBeNull();

        megaminx.applyTheme(SCENE_THEMES.light);
        expect(resolvePuzzleSelection('megaminx', '3').puzzleEntry.id).toBe('megaminx');

        megaminx.dispose();
    });
});
