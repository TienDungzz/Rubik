import * as THREE from 'three';
import { SCENE_THEMES, type SceneThemeConfig } from '../../config/themes';
import { BasePuzzle } from './BasePuzzle';
import type { AxisName, ControlButtonSpec, PuzzleMove, ViewMoveType } from '../types';
import { CARDINAL_AXES, findClosestVector } from '../utils/math';
import {
    arePolyhedralFacesUniform,
    buildPieceGeometry,
    createBoxPolyhedron,
    slicePolyhedronByHalfSpace,
} from '../utils/polyhedronSlicer';

const HALF_EXTENT = 1.2;
const GAP = 0.03;
export const SKEWB_TURN_ANGLE = (2 * Math.PI) / 3;
const TURN_ANGLE = SKEWB_TURN_ANGLE;

export const SKEWB_DIAGONAL_AXES: readonly THREE.Vector3[] = [
    new THREE.Vector3(1, 1, 1).normalize(),
    new THREE.Vector3(-1, 1, -1).normalize(),
    new THREE.Vector3(-1, -1, 1).normalize(),
    new THREE.Vector3(1, -1, -1).normalize(),
];
const DIAGONAL_AXES = SKEWB_DIAGONAL_AXES;

const ALL_CORNER_VECTORS: readonly THREE.Vector3[] = [
    ...DIAGONAL_AXES,
    ...DIAGONAL_AXES.map((a) => a.clone().negate()),
];

const FACE_NORMALS: readonly THREE.Vector3[] = CARDINAL_AXES.map((e) => e.vec);

const SKEWB_CONTROLS: readonly ControlButtonSpec[] = [
    { label: 'U', move: 'u', prime: false },
    { label: "U'", move: 'u', prime: true },
    { label: 'L', move: 'l', prime: false },
    { label: "L'", move: 'l', prime: true },
    { label: 'R', move: 'r', prime: false },
    { label: "R'", move: 'r', prime: true },
    { label: 'B', move: 'b', prime: false },
    { label: "B'", move: 'b', prime: true },
];

export interface SkewbPuzzleOptions {
    faceColors?: readonly number[];
    innerPlasticColor?: number;
}

/**
 * Corner-turning Skewb puzzle (8 corners + 6 diamond face centers = 14 pieces).
 */
export class SkewbPuzzle extends BasePuzzle {
    private faceColors: readonly number[];
    private innerPlasticColor: number;
    private geometries: THREE.BufferGeometry[] = [];
    private exteriorMaterials: THREE.MeshStandardMaterial[] = [];
    private interiorMaterial: THREE.MeshStandardMaterial | null = null;

    constructor({
        faceColors = SCENE_THEMES.dark.cubeFaceColors,
        innerPlasticColor = SCENE_THEMES.dark.innerPlasticColor,
    }: SkewbPuzzleOptions = {}) {
        super();
        this.faceColors = faceColors;
        this.innerPlasticColor = innerPlasticColor;
        this.buildPieces();
    }

    getMoveControls(): readonly ControlButtonSpec[] {
        return SKEWB_CONTROLS;
    }

    getRecommendedCameraDistance(): number {
        return 7.8;
    }

    getFloorOffsetY(): number {
        return -3.2;
    }

    buildPieces(): void {
        this.exteriorMaterials = this.faceColors.map(
            (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.2, metalness: 0.05 })
        );
        this.interiorMaterial = new THREE.MeshStandardMaterial({
            color: this.innerPlasticColor,
            roughness: 0.8,
        });
        const allMaterials = [...this.exteriorMaterials, this.interiorMaterial];
        const interiorIndex = this.exteriorMaterials.length;

        const baseBox = createBoxPolyhedron(HALF_EXTENT);
        const signs = [-1, 1];

        for (const s0 of signs) {
            for (const s1 of signs) {
                for (const s2 of signs) {
                    for (const s3 of signs) {
                        const sum = s0 + s1 + s2 + s3;
                        if (Math.abs(sum) === 4) continue; // Impossible half-space combo

                        const signTuple = [s0, s1, s2, s3];
                        let piecePoly = baseBox;

                        for (let k = 0; k < 4; k++) {
                            const keepPos = signTuple[k] > 0;
                            piecePoly = slicePolyhedronByHalfSpace(
                                piecePoly,
                                DIAGONAL_AXES[k],
                                keepPos ? GAP / 2 : -GAP / 2,
                                { keepPositive: keepPos }
                            );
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
            }
        }
    }

    applyTheme(theme: SceneThemeConfig): void {
        this.faceColors = theme.cubeFaceColors;
        this.innerPlasticColor = theme.innerPlasticColor;
        this.exteriorMaterials.forEach((mat, idx) => {
            const next = theme.cubeFaceColors[idx];
            if (next !== undefined) mat.color.setHex(next);
        });
        this.interiorMaterial?.color.setHex(theme.innerPlasticColor);
    }

    selectLayerPieces(
        _axis: AxisName,
        layerValue: number,
        axisVec?: [number, number, number]
    ): THREE.Object3D[] {
        const vec = axisVec ? new THREE.Vector3(...axisVec).normalize() : DIAGONAL_AXES[0];
        return this.group.children.filter((piece) => piece.position.dot(vec) * layerValue > 0);
    }

    getScrambleMoves(count = 15): PuzzleMove[] {
        const angles = [TURN_ANGLE, -TURN_ANGLE];
        const moves: PuzzleMove[] = [];
        let lastAxisIdx = -1;

        for (let i = 0; i < count; i++) {
            let axisIdx: number;
            do {
                axisIdx = Math.floor(Math.random() * ALL_CORNER_VECTORS.length);
            } while (axisIdx % 4 === lastAxisIdx % 4);

            const corner = ALL_CORNER_VECTORS[axisIdx];
            moves.push({
                axis: 'y',
                axisVec: [corner.x, corner.y, corner.z],
                layerValue: 1,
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
        const camBack = camForward.clone().negate();

        // Bias each direction slightly toward the camera so front-facing corners are selected intuitively
        let targetDir: THREE.Vector3 | null = null;
        switch (moveType) {
            case 'u':
                targetDir = camUp.clone().addScaledVector(camBack, 0.5).normalize();
                break;
            case 'l':
                targetDir = camRight.clone().negate().addScaledVector(camBack, 0.5).normalize();
                break;
            case 'r':
                targetDir = camRight.clone().addScaledVector(camBack, 0.5).normalize();
                break;
            case 'b':
                targetDir = camForward;
                break;
            default:
                return null;
        }

        const cornerMatch = findClosestVector(targetDir, ALL_CORNER_VECTORS);
        if (!cornerMatch) return null;

        const isPrime = isPrimeMove ? -1 : 1;
        return {
            axis: 'y',
            axisVec: [cornerMatch.x, cornerMatch.y, cornerMatch.z],
            layerValue: 1,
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

        let bestCorner: THREE.Vector3 | null = null;
        let bestDot = 0;

        for (const baseAxis of DIAGONAL_AXES) {
            const side = hitPiece.position.dot(baseAxis) >= 0 ? 1 : -1;
            const cornerAxis = baseAxis.clone().multiplyScalar(side);

            const tangent = new THREE.Vector3().crossVectors(cornerAxis, refPoint);
            tangent.addScaledVector(faceNormalWorld, -tangent.dot(faceNormalWorld));
            if (tangent.lengthSq() < 1e-6) continue;
            tangent.normalize();

            const dot = dragDirWorld.dot(tangent);
            if (Math.abs(dot) > Math.abs(bestDot)) {
                bestDot = dot;
                bestCorner = cornerAxis;
            }
        }

        if (!bestCorner || Math.abs(bestDot) < 0.15) return null;

        return {
            axis: 'y',
            axisVec: [bestCorner.x, bestCorner.y, bestCorner.z],
            layerValue: 1,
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
