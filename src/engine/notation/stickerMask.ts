import * as THREE from 'three';
import type { ResolvedTheme } from '../../config/themes';
import { SCENE_THEMES } from '../../config/themes';
import type { BasePuzzle } from '../puzzles/BasePuzzle';
import { CubePuzzle } from '../puzzles/CubePuzzle';
import { MegaminxPuzzle } from '../puzzles/MegaminxPuzzle';
import { PyraminxPuzzle } from '../puzzles/PyraminxPuzzle';
import { SkewbPuzzle } from '../puzzles/SkewbPuzzle';
import type { AppliedStickerMask, PuzzleOrientation, StickerMaskOptions } from './types';

export const DEFAULT_MASKED_STICKER_COLOR_DARK = 0x525866;
export const DEFAULT_MASKED_STICKER_COLOR_LIGHT = 0x9aa1b0;

const LOCAL_FACE_NORMALS: readonly THREE.Vector3[] = [
    new THREE.Vector3(1, 0, 0), // 0: +X
    new THREE.Vector3(-1, 0, 0), // 1: -X
    new THREE.Vector3(0, 1, 0), // 2: +Y
    new THREE.Vector3(0, -1, 0), // 3: -Y
    new THREE.Vector3(0, 0, 1), // 4: +Z
    new THREE.Vector3(0, 0, -1), // 5: -Z
];

/**
 * Returns the 6 cube face colors oriented either White-on-Top (standard)
 * or Yellow-on-Top (WCA CFOP orientation: 180° flip around Z keeps Green front).
 */
export function getOrientedCubeColors(
    baseColors: readonly [number, number, number, number, number, number],
    orientation: PuzzleOrientation
): [number, number, number, number, number, number] {
    if (orientation === 'yellow-up') {
        // [+X Orange, -X Red, +Y Yellow, -Y White, +Z Green, -Z Blue]
        return [
            baseColors[1],
            baseColors[0],
            baseColors[3],
            baseColors[2],
            baseColors[4],
            baseColors[5],
        ];
    }
    return [
        baseColors[0],
        baseColors[1],
        baseColors[2],
        baseColors[3],
        baseColors[4],
        baseColors[5],
    ];
}

function isCubeCorner(pos: THREE.Vector3, bound: number): boolean {
    return (
        Math.abs(Math.abs(pos.x) - bound) < 0.1 &&
        Math.abs(Math.abs(pos.y) - bound) < 0.1 &&
        Math.abs(Math.abs(pos.z) - bound) < 0.1
    );
}

function isCubeCenter(pos: THREE.Vector3, bound: number): boolean {
    const onBoundaryCount =
        (Math.abs(Math.abs(pos.x) - bound) < 0.1 ? 1 : 0) +
        (Math.abs(Math.abs(pos.y) - bound) < 0.1 ? 1 : 0) +
        (Math.abs(Math.abs(pos.z) - bound) < 0.1 ? 1 : 0);
    return onBoundaryCount === 1;
}

function isCubeEdge(pos: THREE.Vector3, bound: number): boolean {
    const onBoundaryCount =
        (Math.abs(Math.abs(pos.x) - bound) < 0.1 ? 1 : 0) +
        (Math.abs(Math.abs(pos.y) - bound) < 0.1 ? 1 : 0) +
        (Math.abs(Math.abs(pos.z) - bound) < 0.1 ? 1 : 0);
    return onBoundaryCount === 2;
}

/**
 * Applies a Ruwix/Roofpig-style sticker mask onto a freshly solved puzzle
 * BEFORE inverse setup moves are executed so target stickers remain vivid
 * while irrelevant stickers turn neutral studio grey.
 */
export function applyStickerMask(
    puzzle: BasePuzzle,
    options: StickerMaskOptions,
    resolvedTheme: ResolvedTheme = 'dark'
): AppliedStickerMask {
    const {
        preset,
        orientation = 'white-up',
        maskedColor = resolvedTheme === 'light'
            ? DEFAULT_MASKED_STICKER_COLOR_LIGHT
            : DEFAULT_MASKED_STICKER_COLOR_DARK,
    } = options;

    const maskedMaterial = new THREE.MeshStandardMaterial({
        color: maskedColor,
        roughness: 0.55,
        metalness: 0.04,
    });
    maskedMaterial.userData.isMaskedSticker = true;

    const themeCfg = SCENE_THEMES[resolvedTheme];
    puzzle.applyTheme(themeCfg);

    if (puzzle instanceof CubePuzzle) {
        if (orientation === 'yellow-up') {
            const oriented = getOrientedCubeColors(themeCfg.cubeFaceColors, 'yellow-up');
            puzzle.applyTheme({ ...themeCfg, cubeFaceColors: oriented });
        }

        if (preset !== 'full') {
            const bound = (puzzle.size - 1) / 2;

            for (const piece of puzzle.group.children) {
                const mesh = piece as THREE.Mesh;
                const materials = Array.isArray(mesh.material) ? [...mesh.material] : null;
                if (!materials || materials.length !== 6) continue;

                const pos = piece.position;
                const isTopLayer = Math.abs(pos.y - bound) < 0.1;
                const isBottomLayer = Math.abs(pos.y + bound) < 0.1;
                const isCenter = isCubeCenter(pos, bound);
                const isCorner = isCubeCorner(pos, bound);
                const isEdge = isCubeEdge(pos, bound);

                const isExteriorSlot = [
                    Math.abs(pos.x - bound) < 0.1,
                    Math.abs(pos.x + bound) < 0.1,
                    Math.abs(pos.y - bound) < 0.1,
                    Math.abs(pos.y + bound) < 0.1,
                    Math.abs(pos.z - bound) < 0.1,
                    Math.abs(pos.z + bound) < 0.1,
                ];

                for (let faceIdx = 0; faceIdx < 6; faceIdx++) {
                    if (!isExteriorSlot[faceIdx]) continue;

                    let keepVivid = true;
                    switch (preset) {
                        case 'oll':
                            // Highlight ONLY the top-face (+Y) sticker of top-layer pieces (Ruwix OLL style)
                            keepVivid = isTopLayer && faceIdx === 2;
                            break;
                        case 'pll':
                        case 'last-layer':
                            // Highlight all exterior stickers on the top layer
                            keepVivid = isTopLayer;
                            break;
                        case 'cross':
                            // Highlight all centers + bottom-layer edges (white cross)
                            keepVivid = isCenter || (isBottomLayer && isEdge);
                            break;
                        case 'f2l':
                            // Highlight bottom 2 layers (Cross + F2L pairs) and centers
                            keepVivid = !isTopLayer || isCenter;
                            break;
                        case 'corners':
                            keepVivid = isCorner || isCenter;
                            break;
                        case 'edges':
                            keepVivid = isEdge || isCenter;
                            break;
                        case 'centers':
                            keepVivid = isCenter;
                            break;
                        case 'tips':
                            keepVivid = isCorner;
                            break;
                        default:
                            keepVivid = true;
                    }

                    if (!keepVivid) {
                        materials[faceIdx] = maskedMaterial;
                    }
                }

                mesh.material = materials;
            }
        }
    } else if (
        preset !== 'full' &&
        (puzzle instanceof PyraminxPuzzle ||
            puzzle instanceof SkewbPuzzle ||
            puzzle instanceof MegaminxPuzzle)
    ) {
        for (const piece of puzzle.group.children) {
            const mesh = piece as THREE.Mesh;
            const materials = Array.isArray(mesh.material) ? [...mesh.material] : null;
            if (!materials || materials.length < 2) continue;
            const interiorIdx = materials.length - 1;

            let keepVivid = true;
            if (puzzle instanceof PyraminxPuzzle) {
                const isTip = Boolean(piece.userData.isTip);
                if (preset === 'tips') {
                    keepVivid = isTip;
                } else if (preset === 'last-layer' || preset === 'oll' || preset === 'pll') {
                    keepVivid = piece.position.y > -0.15;
                } else if (preset === 'edges') {
                    keepVivid = !isTip;
                }
            } else if (puzzle instanceof SkewbPuzzle) {
                const isCorner = piece.position.length() > 0.72;
                if (preset === 'corners' || preset === 'oll') {
                    keepVivid = isCorner || piece.position.y > 0.4;
                } else if (preset === 'centers') {
                    keepVivid = !isCorner;
                } else if (preset === 'last-layer' || preset === 'pll') {
                    keepVivid = piece.position.y >= -0.05;
                }
            } else if (puzzle instanceof MegaminxPuzzle) {
                if (preset === 'last-layer' || preset === 'oll' || preset === 'pll') {
                    keepVivid = piece.position.y > 0.65;
                } else if (preset === 'cross') {
                    keepVivid = piece.position.y < -0.65;
                }
            }

            if (!keepVivid) {
                for (let idx = 0; idx < interiorIdx; idx++) {
                    materials[idx] = maskedMaterial;
                }
                mesh.material = materials;
            }
        }
    }

    return {
        maskedMaterial,
        dispose: () => {
            maskedMaterial.dispose();
        },
    };
}

/**
 * Generates crisp floating Roofpig-style hint tiles hovering outside the hidden
 * Back (-Z) and Left (-X) faces of the top layer so occluded OLL/PLL stickers
 * remain immediately readable from a front-right-top isometric view.
 */
export function buildBackFaceHintGroup(puzzle: BasePuzzle): THREE.Group {
    const hintGroup = new THREE.Group();
    if (!(puzzle instanceof CubePuzzle)) {
        return hintGroup;
    }

    const bound = (puzzle.size - 1) / 2;
    const rotatedNormal = new THREE.Vector3();
    const backDir = new THREE.Vector3(0, 0, -1);
    const leftDir = new THREE.Vector3(-1, 0, 0);

    const tileW = 0.74;
    const tileH = 0.22;
    const sharedGeo = new THREE.PlaneGeometry(tileW, tileH);

    for (const piece of puzzle.group.children) {
        if (Math.abs(piece.position.y - bound) > 0.15) continue;

        const mesh = piece as THREE.Mesh;
        const materials = Array.isArray(mesh.material) ? mesh.material : null;
        if (!materials || materials.length !== 6) continue;

        const checks: Array<{
            dir: THREE.Vector3;
            onFace: boolean;
            offset: THREE.Vector3;
            rotY: number;
            rotX: number;
        }> = [
            {
                dir: backDir,
                onFace: Math.abs(piece.position.z + bound) < 0.15,
                offset: new THREE.Vector3(piece.position.x, bound + 0.52, -(bound + 0.72)),
                rotY: 0,
                rotX: -Math.PI / 5,
            },
            {
                dir: leftDir,
                onFace: Math.abs(piece.position.x + bound) < 0.15,
                offset: new THREE.Vector3(-(bound + 0.72), bound + 0.52, piece.position.z),
                rotY: Math.PI / 2,
                rotX: -Math.PI / 5,
            },
        ];

        for (const check of checks) {
            if (!check.onFace) continue;

            for (let faceIdx = 0; faceIdx < 6; faceIdx++) {
                rotatedNormal.copy(LOCAL_FACE_NORMALS[faceIdx]).applyQuaternion(piece.quaternion);
                if (rotatedNormal.dot(check.dir) <= 0.9) continue;

                const mat = materials[faceIdx] as THREE.MeshStandardMaterial | undefined;
                if (!mat || mat.userData.isMaskedSticker) break;

                // Ignore interior dark plastic
                if (mat.roughness > 0.7) break;

                const hintMat = new THREE.MeshBasicMaterial({
                    color: mat.color.getHex(),
                    side: THREE.DoubleSide,
                });
                const tile = new THREE.Mesh(sharedGeo, hintMat);
                tile.position.copy(check.offset);
                tile.rotation.order = 'YXZ';
                tile.rotation.y = check.rotY;
                tile.rotation.x = check.rotX;
                hintGroup.add(tile);
                break;
            }
        }
    }

    if (hintGroup.children.length === 0) {
        sharedGeo.dispose();
    } else {
        hintGroup.userData.sharedGeo = sharedGeo;
    }

    return hintGroup;
}

export function disposeBackFaceHintGroup(hintGroup: THREE.Group): void {
    const sharedGeo = hintGroup.userData.sharedGeo as THREE.BufferGeometry | undefined;
    for (const child of hintGroup.children) {
        if (child instanceof THREE.Mesh) {
            if (Array.isArray(child.material)) {
                child.material.forEach((m) => m.dispose());
            } else {
                child.material.dispose();
            }
        }
    }
    sharedGeo?.dispose();
    hintGroup.clear();
}
