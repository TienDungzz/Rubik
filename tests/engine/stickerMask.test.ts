import { describe, expect, it } from 'vitest';
import type * as THREE from 'three';
import { SCENE_THEMES } from '../../src/config/themes';
import {
    applyStickerMask,
    buildBackFaceHintGroup,
    disposeBackFaceHintGroup,
    getOrientedCubeColors,
    invertSteps,
    parseAlgorithm,
} from '../../src/engine/notation';
import { CubePuzzle } from '../../src/engine/puzzles/CubePuzzle';
import { MegaminxPuzzle } from '../../src/engine/puzzles/MegaminxPuzzle';
import { PyraminxPuzzle } from '../../src/engine/puzzles/PyraminxPuzzle';
import { SkewbPuzzle } from '../../src/engine/puzzles/SkewbPuzzle';

function countVividExteriorStickers(cube: CubePuzzle): number {
    const bound = (cube.size - 1) / 2;
    let vivid = 0;

    for (const piece of cube.group.children) {
        const mesh = piece as THREE.Mesh;
        const materials = mesh.material as THREE.MeshStandardMaterial[];
        const isExt = [
            Math.abs(piece.position.x - bound) < 0.1,
            Math.abs(piece.position.x + bound) < 0.1,
            Math.abs(piece.position.y - bound) < 0.1,
            Math.abs(piece.position.y + bound) < 0.1,
            Math.abs(piece.position.z - bound) < 0.1,
            Math.abs(piece.position.z + bound) < 0.1,
        ];

        for (let i = 0; i < 6; i++) {
            if (isExt[i] && !materials[i].userData.isMaskedSticker) {
                vivid++;
            }
        }
    }
    return vivid;
}

describe('Sticker masking & Roofpig-style back-face hints', () => {
    it('remaps WCA Yellow-on-Top palette correctly without breaking Front/Back orientation', () => {
        const base = SCENE_THEMES.dark.cubeFaceColors;
        const yellowUp = getOrientedCubeColors(base, 'yellow-up');

        expect(yellowUp[2]).toBe(base[3]); // +Y is Yellow
        expect(yellowUp[3]).toBe(base[2]); // -Y is White
        expect(yellowUp[0]).toBe(base[1]); // +X is Orange
        expect(yellowUp[1]).toBe(base[0]); // -X is Red
        expect(yellowUp[4]).toBe(base[4]); // +Z stays Green
        expect(yellowUp[5]).toBe(base[5]); // -Z stays Blue
    });

    it('masks OLL to exactly 9 vivid top stickers and renders back-face hint tile for occluded yellow edge', () => {
        const cube = new CubePuzzle({ size: 3 });
        const mask = applyStickerMask(cube, { preset: 'oll', orientation: 'yellow-up' }, 'dark');

        // Solved 3x3 OLL mask: exactly 9 top (+Y) yellow stickers vivid, 45 other exterior stickers grey
        expect(countVividExteriorStickers(cube)).toBe(9);

        // Apply inverse of the Ruwix OLL reference algorithm (flips Front-Top & Back-Top edges)
        const steps = parseAlgorithm("L' R U R' U' L R' F R F'", {
            puzzleKind: 'cube',
            size: 3,
        });
        for (const move of invertSteps(steps)) {
            cube.applyMoveInstant(move);
        }

        // Back-Top edge now shows yellow on Back (-Z) face -> hint tile should appear!
        const hintsUnsolved = buildBackFaceHintGroup(cube);
        expect(hintsUnsolved.children.length).toBe(1);
        disposeBackFaceHintGroup(hintsUnsolved);

        // Execute algorithm forward -> all 9 yellow stickers return to top (+Y) -> 0 back hints & solved!
        for (const step of steps) {
            cube.applyMoveInstant(step.move);
        }
        const hintsSolved = buildBackFaceHintGroup(cube);
        expect(hintsSolved.children.length).toBe(0);
        disposeBackFaceHintGroup(hintsSolved);
        expect(cube.checkSolved()).toBe(true);

        mask.dispose();
        cube.dispose();
    });

    it('applies distinct sticker counts for PLL, Cross, and F2L presets on 3x3', () => {
        const pllCube = new CubePuzzle({ size: 3 });
        const pllMask = applyStickerMask(pllCube, { preset: 'pll', orientation: 'yellow-up' });
        // Top layer has 9 top stickers + 12 side stickers = 21 vivid exterior stickers
        expect(countVividExteriorStickers(pllCube)).toBe(21);
        pllMask.dispose();
        pllCube.dispose();

        const crossCube = new CubePuzzle({ size: 3 });
        const crossMask = applyStickerMask(crossCube, { preset: 'cross', orientation: 'yellow-up' });
        // 6 centers (6 stickers) + 4 bottom edges (8 stickers) = 14 vivid exterior stickers
        expect(countVividExteriorStickers(crossCube)).toBe(14);
        crossMask.dispose();
        crossCube.dispose();

        const f2lCube = new CubePuzzle({ size: 3 });
        const f2lMask = applyStickerMask(f2lCube, { preset: 'f2l', orientation: 'yellow-up' });
        // All 54 exterior stickers minus top layer's 8 edges/corners (20 stickers) = 34 vivid
        expect(countVividExteriorStickers(f2lCube)).toBe(34);
        f2lMask.dispose();
        f2lCube.dispose();
    });

    it('applies masking cleanly to Pyraminx, Skewb, and Megaminx without throwing', () => {
        const pyraminx = new PyraminxPuzzle();
        const pm = applyStickerMask(pyraminx, { preset: 'tips' });
        pm.dispose();
        pyraminx.dispose();

        const skewb = new SkewbPuzzle();
        const sm = applyStickerMask(skewb, { preset: 'corners' });
        sm.dispose();
        skewb.dispose();

        const megaminx = new MegaminxPuzzle();
        const mm = applyStickerMask(megaminx, { preset: 'last-layer' });
        mm.dispose();
        megaminx.dispose();
    });
});
