import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { BIG_CUBES_GUIDE } from '../../src/data/guides/bigCubes';
import { CUBE_2X2_GUIDE } from '../../src/data/guides/cube2x2';
import { CUBE_3X3_GUIDE } from '../../src/data/guides/cube3x3';
import { FULL_OLL_57_CASES, TWO_LOOK_OLL_CASES } from '../../src/data/guides/cube3x3Oll';
import { FULL_PLL_21_CASES } from '../../src/data/guides/cube3x3Pll';
import { invertSteps, parseAlgorithm } from '../../src/engine/notation';
import { CubePuzzle } from '../../src/engine/puzzles/CubePuzzle';

const LOCAL_NORMALS: readonly THREE.Vector3[] = [
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(0, 0, -1),
];

function getFaceMaterialOnWorldDir(
    piece: THREE.Object3D,
    worldDir: THREE.Vector3
): THREE.Material | null {
    const mesh = piece as THREE.Mesh;
    const materials = mesh.material as THREE.Material[];
    const rotated = new THREE.Vector3();
    for (let i = 0; i < 6; i++) {
        rotated.copy(LOCAL_NORMALS[i]).applyQuaternion(piece.quaternion);
        if (rotated.dot(worldDir) > 0.9) {
            return materials[i];
        }
    }
    return null;
}

function isF2LIntact(cube: CubePuzzle): boolean {
    const bound = (cube.size - 1) / 2;

    // Every piece whose home position is strictly below top layer (y < bound)
    // must remain at its exact initial position & solved orientation (note: center
    // pieces on faces have symmetric 90° spin; check their exterior stickers match home face).
    for (const piece of cube.group.children) {
        const initPos = piece.userData.initialPosition as THREE.Vector3 | undefined;
        const initQuat = piece.userData.initialQuaternion as THREE.Quaternion | undefined;
        if (!initPos || !initQuat) return false;
        if (initPos.y >= bound - 0.1) continue;

        if (piece.position.distanceTo(initPos) > 0.05) {
            return false;
        }
        // Center pieces (only 1 coord at ±bound) are allowed axial center-spin around their own normal
        const onBoundCount =
            (Math.abs(Math.abs(initPos.x) - bound) < 0.1 ? 1 : 0) +
            (Math.abs(Math.abs(initPos.y) - bound) < 0.1 ? 1 : 0) +
            (Math.abs(Math.abs(initPos.z) - bound) < 0.1 ? 1 : 0);
        if (onBoundCount === 1) {
            // Check center's exterior normal still points along its home face
            const dir = initPos.clone().normalize();
            const mat = getFaceMaterialOnWorldDir(piece, dir);
            const expectedIdx =
                dir.x > 0.9
                    ? 0
                    : dir.x < -0.9
                      ? 1
                      : dir.y > 0.9
                        ? 2
                        : dir.y < -0.9
                          ? 3
                          : dir.z > 0.9
                            ? 4
                            : 5;
            const materials = (piece as THREE.Mesh).material as THREE.Material[];
            if (mat !== materials[expectedIdx]) return false;
        } else if (Math.abs(piece.quaternion.dot(initQuat)) < 0.99) {
            return false;
        }
    }
    return true;
}

function isTopFaceUniform(cube: CubePuzzle): boolean {
    const bound = (cube.size - 1) / 2;
    const up = new THREE.Vector3(0, 1, 0);
    let expected: THREE.Material | null = null;

    for (const piece of cube.group.children) {
        if (Math.abs(piece.position.y - bound) > 0.1) continue;
        const mat = getFaceMaterialOnWorldDir(piece, up);
        if (!mat) return false;
        if (expected === null) expected = mat;
        else if (mat !== expected) return false;
    }
    return expected !== null;
}

describe('Mathematical verification of all Stage 3 Cube algorithms', () => {
    it('contains all 57 unique OLL cases (OLL 1..57) and 10 2-Look OLL cases', () => {
        expect(FULL_OLL_57_CASES).toHaveLength(57);
        expect(TWO_LOOK_OLL_CASES).toHaveLength(10);

        const nums = FULL_OLL_57_CASES.map((c) => Number(c.code?.replace('OLL ', ''))).sort(
            (a, b) => a - b
        );
        expect(nums).toEqual(Array.from({ length: 57 }, (_, i) => i + 1));
    });

    it('mathematically proves all 57 OLL algorithms preserve F2L, orient top face, and match 2D SVG patterns', () => {
        for (const ollCase of FULL_OLL_57_CASES) {
            const steps = parseAlgorithm(ollCase.algorithm, { puzzleKind: 'cube', size: 3 });
            const cube = new CubePuzzle({ size: 3 });

            for (const move of invertSteps(steps)) {
                cube.applyMoveInstant(move);
            }

            // Must preserve bottom 2 layers (F2L) completely intact!
            expect(isF2LIntact(cube), `${ollCase.code} (${ollCase.algorithm}) disturbed F2L`).toBe(
                true
            );
            // Must actually un-orient top face!
            expect(
                isTopFaceUniform(cube),
                `${ollCase.code} (${ollCase.algorithm}) did not flip any top sticker`
            ).toBe(false);

            // Verify 2D SVG pattern matches exact 3D cube top stickers
            expect(ollCase.pattern?.kind).toBe('cube-top');
            if (ollCase.pattern?.kind === 'cube-top') {
                const up = new THREE.Vector3(0, 1, 0);
                const centerPiece = cube.group.children.find(
                    (p) =>
                        Math.abs(p.position.x) < 0.1 &&
                        Math.abs(p.position.y - 1) < 0.1 &&
                        Math.abs(p.position.z) < 0.1
                );
                expect(centerPiece).toBeDefined();
                const topMat = getFaceMaterialOnWorldDir(centerPiece!, up);

                for (let row = 0; row < 3; row++) {
                    for (let col = 0; col < 3; col++) {
                        const x = col - 1;
                        const z = row - 1;
                        const p = cube.group.children.find(
                            (piece) =>
                                Math.abs(piece.position.x - x) < 0.1 &&
                                Math.abs(piece.position.y - 1) < 0.1 &&
                                Math.abs(piece.position.z - z) < 0.1
                        );
                        expect(p).toBeDefined();
                        const actualUpMat = getFaceMaterialOnWorldDir(p!, up);
                        const expectedCode = actualUpMat === topMat ? 'Y' : 'G';
                        expect(
                            ollCase.pattern.top[row * 3 + col],
                            `${ollCase.code} 2D mismatch at (${col},${row})`
                        ).toBe(expectedCode);
                    }
                }
            }

            // Executing forward solves the entire cube!
            for (const step of steps) {
                cube.applyMoveInstant(step.move);
            }
            expect(cube.checkSolved(), `${ollCase.code} failed to solve`).toBe(true);
            cube.dispose();
        }
    });

    it('mathematically proves all 21 PLL algorithms preserve F2L + top orientation and solve 3x3', () => {
        expect(FULL_PLL_21_CASES).toHaveLength(21);

        for (const pllCase of FULL_PLL_21_CASES) {
            const steps = parseAlgorithm(pllCase.algorithm, { puzzleKind: 'cube', size: 3 });
            const cube = new CubePuzzle({ size: 3 });

            for (const move of invertSteps(steps)) {
                cube.applyMoveInstant(move);
            }

            // Must preserve bottom 2 layers (F2L) AND keep entire top face uniformly yellow!
            expect(isF2LIntact(cube), `${pllCase.code} (${pllCase.algorithm}) disturbed F2L`).toBe(
                true
            );
            expect(
                isTopFaceUniform(cube),
                `${pllCase.code} (${pllCase.algorithm}) broke top face orientation`
            ).toBe(true);
            expect(cube.checkSolved(), `${pllCase.code} was a no-op`).toBe(false);

            for (const step of steps) {
                cube.applyMoveInstant(step.move);
            }
            expect(cube.checkSolved(), `${pllCase.code} failed to solve`).toBe(true);
            cube.dispose();
        }
    });

    it('verifies all 2x2 Ortega (7 OLL + 5 PBL) algorithms on 2x2 CubePuzzle', () => {
        const ollSection = CUBE_2X2_GUIDE.advancedSections.find((s) => s.id === '2x2-ortega-oll');
        const pblSection = CUBE_2X2_GUIDE.advancedSections.find((s) => s.id === '2x2-ortega-pbl');
        expect(ollSection?.cases).toHaveLength(7);
        expect(pblSection?.cases).toHaveLength(5);

        for (const c of ollSection!.cases) {
            const steps = parseAlgorithm(c.algorithm, { puzzleKind: 'cube', size: 2 });
            const cube = new CubePuzzle({ size: 2 });
            for (const move of invertSteps(steps)) cube.applyMoveInstant(move);
            expect(isF2LIntact(cube), `${c.code} disturbed 2x2 bottom layer`).toBe(true);
            expect(isTopFaceUniform(cube), `${c.code} did not flip top face`).toBe(false);
            for (const step of steps) cube.applyMoveInstant(step.move);
            expect(cube.checkSolved()).toBe(true);
            cube.dispose();
        }

        for (const c of pblSection!.cases) {
            const steps = parseAlgorithm(c.algorithm, { puzzleKind: 'cube', size: 2 });
            const cube = new CubePuzzle({ size: 2 });
            for (const move of invertSteps(steps)) cube.applyMoveInstant(move);
            expect(isTopFaceUniform(cube), `${c.code} broke top face yellow`).toBe(true);
            expect(cube.checkSolved()).toBe(false);
            for (const step of steps) cube.applyMoveInstant(step.move);
            expect(cube.checkSolved()).toBe(true);
            cube.dispose();
        }
    });

    it('verifies all 4x4 Parity, 5x5 L2E, and 3x3 7-step beginner algorithms', () => {
        expect(CUBE_3X3_GUIDE.beginnerSteps).toHaveLength(7);

        for (const section of BIG_CUBES_GUIDE.advancedSections) {
            for (const c of section.cases) {
                const size = Number(c.variantId ?? 4);
                const steps = parseAlgorithm(c.algorithm, { puzzleKind: 'cube', size });
                const cube = new CubePuzzle({ size });
                for (const move of invertSteps(steps)) cube.applyMoveInstant(move);
                expect(cube.checkSolved(), `${c.code} was a no-op`).toBe(false);
                for (const step of steps) cube.applyMoveInstant(step.move);
                expect(cube.checkSolved(), `${c.code} failed to solve`).toBe(true);
                cube.dispose();
            }
        }
    });
});
