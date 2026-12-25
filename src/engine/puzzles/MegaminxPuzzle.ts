import * as THREE from 'three';
import { SCENE_THEMES, type SceneThemeConfig } from '../../config/themes';
import { BasePuzzle } from './BasePuzzle';
import type { AxisName, ControlButtonSpec, PuzzleMove, ViewMoveType } from '../types';
import { findClosestVector } from '../utils/math';
import {
    arePolyhedralFacesUniform,
    buildPieceGeometry,
    createPolyhedronFromFaces,
    slicePolyhedronByHalfSpace,
} from '../utils/polyhedronSlicer';

const INRADIUS = 1.65;
const CUT_RATIO = 0.72;
export const MEGAMINX_CUT_DEPTH = INRADIUS * CUT_RATIO;
const CUT_DEPTH = MEGAMINX_CUT_DEPTH;
const GAP = 0.025;
export const MEGAMINX_TURN_ANGLE = (2 * Math.PI) / 5;
const TURN_ANGLE = MEGAMINX_TURN_ANGLE;

function createDodecahedronNormals(): THREE.Vector3[] {
    const normals: THREE.Vector3[] = [
        new THREE.Vector3(0, 1, 0), // 0: Top
        new THREE.Vector3(0, -1, 0), // 1: Bottom
    ];

    const y = 1 / Math.sqrt(5);
    const r = 2 / Math.sqrt(5);

    // 5 upper ring faces (indices 2..6)
    for (let k = 0; k < 5; k++) {
        const angle = (k * 2 * Math.PI) / 5;
        normals.push(new THREE.Vector3(r * Math.sin(angle), y, r * Math.cos(angle)).normalize());
    }

    // 5 lower ring faces opposite to upper ring (indices 7..11)
    for (let k = 0; k < 5; k++) {
        const angle = (k * 2 * Math.PI) / 5 + Math.PI / 5;
        normals.push(new THREE.Vector3(r * Math.sin(angle), -y, r * Math.cos(angle)).normalize());
    }

    return normals;
}

export const MEGAMINX_FACE_NORMALS: readonly THREE.Vector3[] = createDodecahedronNormals();
const FACE_NORMALS = MEGAMINX_FACE_NORMALS;

function computeMegaminxMasks(): number[][] {
    const isAdjacent = (a: number, b: number) => a !== b && FACE_NORMALS[a].dot(FACE_NORMALS[b]) > 0.4;
    const masks: number[][] = [];

    // 12 Centers
    for (let i = 0; i < 12; i++) {
        masks.push([i]);
    }

    // 30 Edges
    for (let i = 0; i < 12; i++) {
        for (let j = i + 1; j < 12; j++) {
            if (isAdjacent(i, j)) {
                masks.push([i, j]);
            }
        }
    }

    // 20 Corners
    for (let i = 0; i < 12; i++) {
        for (let j = i + 1; j < 12; j++) {
            if (!isAdjacent(i, j)) continue;
            for (let m = j + 1; m < 12; m++) {
                if (isAdjacent(i, m) && isAdjacent(j, m)) {
                    masks.push([i, j, m]);
                }
            }
        }
    }

    return masks;
}

const PIECE_MASKS: readonly number[][] = computeMegaminxMasks();

const MEGAMINX_CONTROLS: readonly ControlButtonSpec[] = [
    { label: 'U', move: 'u', prime: false },
    { label: "U'", move: 'u', prime: true },
    { label: 'D', move: 'd', prime: false },
    { label: "D'", move: 'd', prime: true },
    { label: 'L', move: 'l', prime: false },
    { label: "L'", move: 'l', prime: true },
    { label: 'R', move: 'r', prime: false },
    { label: "R'", move: 'r', prime: true },
    { label: 'F', move: 'f', prime: false },
    { label: "F'", move: 'f', prime: true },
    { label: 'B', move: 'b', prime: false },
    { label: "B'", move: 'b', prime: true },
];

export interface MegaminxPuzzleOptions {
    faceColors?: readonly number[];
    innerPlasticColor?: number;
}

/**
 * 12-face Regular Dodecahedron (Megaminx) puzzle with 62 exterior pieces
 * (12 pentagonal centers + 30 edges + 20 corners) rotating in 72° increments.
 */
export class MegaminxPuzzle extends BasePuzzle {
    private faceColors: readonly number[];
    private innerPlasticColor: number;
    private geometries: THREE.BufferGeometry[] = [];
    private exteriorMaterials: THREE.MeshStandardMaterial[] = [];
    private interiorMaterial: THREE.MeshStandardMaterial | null = null;

    constructor({
        faceColors = SCENE_THEMES.dark.megaminxFaceColors,
        innerPlasticColor = SCENE_THEMES.dark.innerPlasticColor,
    }: MegaminxPuzzleOptions = {}) {
        super();
        this.faceColors = faceColors;
        this.innerPlasticColor = innerPlasticColor;
        this.buildPieces();
    }

    getMoveControls(): readonly ControlButtonSpec[] {
        return MEGAMINX_CONTROLS;
    }

    getRecommendedCameraDistance(): number {
        return 7.8;
    }

    getFloorOffsetY(): number {
        return -2.8;
    }

    buildPieces(): void {
        this.exteriorMaterials = this.faceColors.map(
            (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.22, metalness: 0.05 })
        );
        this.interiorMaterial = new THREE.MeshStandardMaterial({
            color: this.innerPlasticColor,
            roughness: 0.8,
        });
        const allMaterials = [...this.exteriorMaterials, this.interiorMaterial];
        const interiorIndex = this.exteriorMaterials.length;

        const baseFaces = FACE_NORMALS.map((normal, faceId) => ({
            normal,
            distance: INRADIUS,
            faceId,
        }));
        const baseDodecahedron = createPolyhedronFromFaces(baseFaces, INRADIUS * 3);

        for (const mask of PIECE_MASKS) {
            const maskSet = new Set(mask);
            let piecePoly = baseDodecahedron;

            for (let faceIdx = 0; faceIdx < 12; faceIdx++) {
                const keepPositive = maskSet.has(faceIdx);
                const offset = keepPositive ? CUT_DEPTH + GAP / 2 : CUT_DEPTH - GAP / 2;
                piecePoly = slicePolyhedronByHalfSpace(piecePoly, FACE_NORMALS[faceIdx], offset, {
                    keepPositive,
                });
            }

            const built = buildPieceGeometry(piecePoly, interiorIndex);
            if (!built) continue;

            built.geometry.translate(
                -built.centroid.x,
                -built.centroid.y,
                -built.centroid.z
            );
            this.geometries.push(built.geometry);

            const mesh = new THREE.Mesh(built.geometry, allMaterials);
            mesh.position.copy(built.centroid);
            mesh.userData.exteriorStickers = built.exteriorStickers;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            this.group.add(mesh);
        }
    }

    applyTheme(theme: SceneThemeConfig): void {
        this.faceColors = theme.megaminxFaceColors;
        this.innerPlasticColor = theme.innerPlasticColor;
        this.exteriorMaterials.forEach((mat, idx) => {
            const next = theme.megaminxFaceColors[idx];
            if (next !== undefined) mat.color.setHex(next);
        });
        this.interiorMaterial?.color.setHex(theme.innerPlasticColor);
    }

    selectLayerPieces(
        _axis: AxisName,
        layerValue: number,
        axisVec?: [number, number, number]
    ): THREE.Object3D[] {
        const vec = axisVec ? new THREE.Vector3(...axisVec).normalize() : FACE_NORMALS[0];
        return this.group.children.filter((piece) => piece.position.dot(vec) >= layerValue);
    }

    getScrambleMoves(count = 24): PuzzleMove[] {
        const angles = [TURN_ANGLE, -TURN_ANGLE];
        const moves: PuzzleMove[] = [];
        let lastFaceIdx = -1;

        for (let i = 0; i < count; i++) {
            let faceIdx: number;
            do {
                faceIdx = Math.floor(Math.random() * FACE_NORMALS.length);
            } while (faceIdx === lastFaceIdx);

            const normal = FACE_NORMALS[faceIdx];
            moves.push({
                axis: 'y',
                axisVec: [normal.x, normal.y, normal.z],
                layerValue: CUT_DEPTH,
                angle: angles[Math.floor(Math.random() * angles.length)],
            });
            lastFaceIdx = faceIdx;
        }

        return moves;
    }

    resolveViewMove(
        moveType: ViewMoveType,
        isPrimeMove: boolean,
        cameraQuaternion: THREE.Quaternion
    ): PuzzleMove | null {
        const camRight = new THREE.Vector3(1, 0, 0).applyQuaternion(cameraQuaternion);
        const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(cameraQuaternion);
        const camBack = new THREE.Vector3(0, 0, 1).applyQuaternion(cameraQuaternion);

        let targetDir: THREE.Vector3 | null = null;
        switch (moveType) {
            case 'u':
                targetDir = camUp;
                break;
            case 'd':
                targetDir = camUp.clone().negate();
                break;
            case 'l':
                targetDir = camRight.clone().negate();
                break;
            case 'r':
                targetDir = camRight;
                break;
            case 'f':
                targetDir = camBack;
                break;
            case 'b':
                targetDir = camBack.clone().negate();
                break;
            default:
                return null;
        }

        const faceMatch = findClosestVector(targetDir, FACE_NORMALS);
        if (!faceMatch) return null;

        const isPrime = isPrimeMove ? -1 : 1;
        return {
            axis: 'y',
            axisVec: [faceMatch.x, faceMatch.y, faceMatch.z],
            layerValue: CUT_DEPTH,
            angle: -TURN_ANGLE * isPrime,
        };
    }

    resolveDragMove(
        hitPiece: THREE.Object3D,
        faceNormalWorld: THREE.Vector3,
        dragDirWorld: THREE.Vector3,
        hitPointWorld?: THREE.Vector3
    ): PuzzleMove | null {
        const refPoint = hitPointWorld ?? hitPiece.position;
        let bestFace: THREE.Vector3 | null = null;
        let bestDot = 0;

        for (const faceNormal of FACE_NORMALS) {
            if (hitPiece.position.dot(faceNormal) < CUT_DEPTH) continue;

            const tangent = new THREE.Vector3().crossVectors(faceNormal, refPoint);
            tangent.addScaledVector(faceNormalWorld, -tangent.dot(faceNormalWorld));
            if (tangent.lengthSq() < 1e-6) continue;
            tangent.normalize();

            const dot = dragDirWorld.dot(tangent);
            if (Math.abs(dot) > Math.abs(bestDot)) {
                bestDot = dot;
                bestFace = faceNormal;
            }
        }

        if (!bestFace || Math.abs(bestDot) < 0.15) return null;

        return {
            axis: 'y',
            axisVec: [bestFace.x, bestFace.y, bestFace.z],
            layerValue: CUT_DEPTH,
            angle: Math.sign(bestDot) * TURN_ANGLE,
        };
    }

    finalizePositions(): void {
        for (const piece of this.group.children) {
            piece.quaternion.normalize();
        }
    }

    checkSolved(): boolean {
        return arePolyhedralFacesUniform(this.group.children, FACE_NORMALS);
    }

    protected disposeResources(): void {
        for (const geometry of this.geometries) {
            geometry.dispose();
        }
        this.geometries = [];
        for (const mat of this.exteriorMaterials) {
            mat.dispose();
        }
        this.exteriorMaterials = [];
        this.interiorMaterial?.dispose();
        this.interiorMaterial = null;
    }
}
