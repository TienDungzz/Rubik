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

export const PYRAMINX_RADIUS = 2.2;
const RADIUS = PYRAMINX_RADIUS;
const GAP = 0.035;
export const PYRAMINX_CUT_MID = RADIUS / 9;
export const PYRAMINX_CUT_TIP = (5 * RADIUS) / 9;
export const PYRAMINX_TURN_ANGLE = (2 * Math.PI) / 3;
const CUT_MID = PYRAMINX_CUT_MID;
const CUT_TIP = PYRAMINX_CUT_TIP;
const TURN_ANGLE = PYRAMINX_TURN_ANGLE;

export const PYRAMINX_VERTEX_AXES: readonly THREE.Vector3[] = [
    new THREE.Vector3(0, 1, 0), // 0: Top (U)
    new THREE.Vector3(-Math.sqrt(6) / 3, -1 / 3, Math.sqrt(2) / 3).normalize(), // 1: Left-Front (L)
    new THREE.Vector3(Math.sqrt(6) / 3, -1 / 3, Math.sqrt(2) / 3).normalize(), // 2: Right-Front (R)
    new THREE.Vector3(0, -1 / 3, (-2 * Math.sqrt(2)) / 3).normalize(), // 3: Back (B)
];
const VERTEX_AXES = PYRAMINX_VERTEX_AXES;

const FACE_NORMALS: readonly THREE.Vector3[] = VERTEX_AXES.map((v) => v.clone().negate());

const PYRAMINX_CONTROLS: readonly ControlButtonSpec[] = [
    { label: 'U', move: 'u', prime: false },
    { label: "U'", move: 'u', prime: true },
    { label: 'L', move: 'l', prime: false },
    { label: "L'", move: 'l', prime: true },
    { label: 'R', move: 'r', prime: false },
    { label: "R'", move: 'r', prime: true },
    { label: 'B', move: 'b', prime: false },
    { label: "B'", move: 'b', prime: true },
];

export interface PyraminxPuzzleOptions {
    faceColors?: readonly number[];
    innerPlasticColor?: number;
}

/**
 * Regular Tetrahedron (Pyraminx) puzzle with 4 axial body layers + 4 corner tips (14 pieces total).
 */
export class PyraminxPuzzle extends BasePuzzle {
    private faceColors: readonly number[];
    private innerPlasticColor: number;
    private geometries: THREE.BufferGeometry[] = [];
    private exteriorMaterials: THREE.MeshStandardMaterial[] = [];
    private interiorMaterial: THREE.MeshStandardMaterial | null = null;

    constructor({
        faceColors = SCENE_THEMES.dark.pyraminxFaceColors,
        innerPlasticColor = SCENE_THEMES.dark.innerPlasticColor,
    }: PyraminxPuzzleOptions = {}) {
        super();
        this.faceColors = faceColors;
        this.innerPlasticColor = innerPlasticColor;
        this.buildPieces();
    }

    getMoveControls(): readonly ControlButtonSpec[] {
        return PYRAMINX_CONTROLS;
    }

    getRecommendedCameraDistance(): number {
        return 7.4;
    }

    getFloorOffsetY(): number {
        return -2.4;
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
            distance: RADIUS / 3,
            faceId,
        }));
        const baseTetra = createPolyhedronFromFaces(baseFaces, RADIUS * 2);

        // Band tuples (b0..b3 in {0,1,2}): sum === 1 (4 axial centers) or sum === 2 (4 tips + 6 edges)
        for (let b0 = 0; b0 <= 2; b0++) {
            for (let b1 = 0; b1 <= 2; b1++) {
                for (let b2 = 0; b2 <= 2; b2++) {
                    for (let b3 = 0; b3 <= 2; b3++) {
                        const sum = b0 + b1 + b2 + b3;
                        if (sum !== 1 && sum !== 2) continue;

                        const bands = [b0, b1, b2, b3];
                        let piecePoly = baseTetra;

                        for (let k = 0; k < 4; k++) {
                            const band = bands[k];
                            const axis = VERTEX_AXES[k];
                            if (band === 2) {
                                piecePoly = slicePolyhedronByHalfSpace(
                                    piecePoly,
                                    axis,
                                    CUT_TIP + GAP / 2,
                                    { keepPositive: true }
                                );
                            } else if (band === 1) {
                                piecePoly = slicePolyhedronByHalfSpace(
                                    piecePoly,
                                    axis,
                                    CUT_MID + GAP / 2,
                                    { keepPositive: true }
                                );
                                piecePoly = slicePolyhedronByHalfSpace(
                                    piecePoly,
                                    axis,
                                    CUT_TIP - GAP / 2,
                                    { keepPositive: false }
                                );
                            } else {
                                piecePoly = slicePolyhedronByHalfSpace(
                                    piecePoly,
                                    axis,
                                    CUT_MID - GAP / 2,
                                    { keepPositive: false }
                                );
                            }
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
                        mesh.userData.isTip = bands.includes(2);
                        mesh.castShadow = true;
                        mesh.receiveShadow = true;
                        this.group.add(mesh);
                    }
                }
            }
        }
    }

    applyTheme(theme: SceneThemeConfig): void {
        this.faceColors = theme.pyraminxFaceColors;
        this.innerPlasticColor = theme.innerPlasticColor;
        this.exteriorMaterials.forEach((mat, idx) => {
            const next = theme.pyraminxFaceColors[idx];
            if (next !== undefined) mat.color.setHex(next);
        });
        this.interiorMaterial?.color.setHex(theme.innerPlasticColor);
    }

    selectLayerPieces(
        _axis: AxisName,
        layerValue: number,
        axisVec?: [number, number, number]
    ): THREE.Object3D[] {
        const vec = axisVec ? new THREE.Vector3(...axisVec).normalize() : VERTEX_AXES[0];
        return this.group.children.filter((piece) => piece.position.dot(vec) >= layerValue);
    }

    getScrambleMoves(count = 16): PuzzleMove[] {
        const angles = [TURN_ANGLE, -TURN_ANGLE];
        const moves: PuzzleMove[] = [];
        let lastAxisIdx = -1;

        for (let i = 0; i < count; i++) {
            let axisIdx: number;
            do {
                axisIdx = Math.floor(Math.random() * VERTEX_AXES.length);
            } while (axisIdx === lastAxisIdx);

            const v = VERTEX_AXES[axisIdx];
            const layerValue = i < 4 ? CUT_TIP : CUT_MID;
            moves.push({
                axis: 'y',
                axisVec: [v.x, v.y, v.z],
                layerValue,
                angle: angles[Math.floor(Math.random() * angles.length)],
            });
            lastAxisIdx = axisIdx;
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
        const camForward = new THREE.Vector3(0, 0, -1).applyQuaternion(cameraQuaternion);

        let targetDir: THREE.Vector3 | null = null;
        switch (moveType) {
            case 'u':
                targetDir = camUp;
                break;
            case 'l':
                targetDir = camRight.clone().negate();
                break;
            case 'r':
                targetDir = camRight;
                break;
            case 'b':
                targetDir = camForward;
                break;
            default:
                return null;
        }

        const axisMatch = findClosestVector(targetDir, VERTEX_AXES);
        if (!axisMatch) return null;

        const isPrime = isPrimeMove ? -1 : 1;
        return {
            axis: 'y',
            axisVec: [axisMatch.x, axisMatch.y, axisMatch.z],
            layerValue: CUT_MID,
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
        const isTipPiece = Boolean(hitPiece.userData.isTip);

        let bestAxis: THREE.Vector3 | null = null;
        let bestThreshold = CUT_MID;
        let bestDot = 0;

        for (const axis of VERTEX_AXES) {
            const proj = hitPiece.position.dot(axis);
            if (proj < CUT_MID) continue;

            const threshold = isTipPiece && proj >= CUT_TIP ? CUT_TIP : CUT_MID;
            const tangent = new THREE.Vector3().crossVectors(axis, refPoint);
            // Project tangent onto the hit face plane
            tangent.addScaledVector(faceNormalWorld, -tangent.dot(faceNormalWorld));
            if (tangent.lengthSq() < 1e-6) continue;
            tangent.normalize();

            const dot = dragDirWorld.dot(tangent);
            if (Math.abs(dot) > Math.abs(bestDot)) {
                bestDot = dot;
                bestAxis = axis;
                bestThreshold = threshold;
            }
        }

        if (!bestAxis || Math.abs(bestDot) < 0.15) return null;

        return {
            axis: 'y',
            axisVec: [bestAxis.x, bestAxis.y, bestAxis.z],
            layerValue: bestThreshold,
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
