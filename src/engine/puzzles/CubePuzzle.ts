import * as THREE from 'three';
import { SCENE_THEMES, type SceneThemeConfig } from '../../config/themes';
import { BasePuzzle } from './BasePuzzle';
import type { AxisName, ControlButtonSpec, PuzzleMove, ViewMoveType } from '../types';
import { CARDINAL_AXES, findClosestVector, snapPositionToGrid } from '../utils/math';

const LOCAL_FACE_NORMALS: readonly THREE.Vector3[] = [
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(0, 0, -1),
];

const CUBE_MOVE_CONTROLS: readonly ControlButtonSpec[] = [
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

export interface CubePuzzleOptions {
    size?: number;
    faceColors?: readonly number[];
    innerPlasticColor?: number;
}

/**
 * Standard NxN Rubik's Cube puzzle implementation (2x2 through 5x5+).
 */
export class CubePuzzle extends BasePuzzle {
    public readonly size: number;
    private faceColors: readonly number[];
    private innerPlasticColor: number;
    private sharedGeometry: THREE.BoxGeometry | null = null;
    private exteriorMaterials: THREE.MeshStandardMaterial[] = [];
    private interiorMaterial: THREE.MeshStandardMaterial | null = null;

    constructor({
        size = 3,
        faceColors = SCENE_THEMES.dark.cubeFaceColors,
        innerPlasticColor = SCENE_THEMES.dark.innerPlasticColor,
    }: CubePuzzleOptions = {}) {
        super();
        this.size = size;
        this.faceColors = faceColors;
        this.innerPlasticColor = innerPlasticColor;
        this.buildPieces();
    }

    getLayerCoordinates(): number[] {
        const offset = (this.size - 1) / 2;
        const coords: number[] = [];
        for (let i = 0; i < this.size; i++) {
            coords.push(i - offset);
        }
        return coords;
    }

    getMoveControls(): readonly ControlButtonSpec[] {
        return CUBE_MOVE_CONTROLS;
    }

    getRecommendedCameraDistance(): number {
        return this.size * 2.1 + 2.2;
    }

    getFloorOffsetY(): number {
        return -this.size * 1.4;
    }

    buildPieces(): void {
        const pieceSize = 0.96;
        this.sharedGeometry = new THREE.BoxGeometry(pieceSize, pieceSize, pieceSize);

        this.exteriorMaterials = this.faceColors.map(
            (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.2, metalness: 0.05 })
        );
        this.interiorMaterial = new THREE.MeshStandardMaterial({
            color: this.innerPlasticColor,
            roughness: 0.8,
        });

        const positions = this.getLayerCoordinates();
        const boundMax = positions[positions.length - 1];
        const boundMin = positions[0];

        for (const x of positions) {
            for (const y of positions) {
                for (const z of positions) {
                    const isExteriorFace = [
                        x === boundMax,
                        x === boundMin,
                        y === boundMax,
                        y === boundMin,
                        z === boundMax,
                        z === boundMin,
                    ];

                    const pieceMaterials = isExteriorFace.map((isExt, faceIdx) =>
                        isExt ? this.exteriorMaterials[faceIdx] : this.interiorMaterial!
                    );

                    const piece = new THREE.Mesh(this.sharedGeometry, pieceMaterials);
                    piece.position.set(x, y, z);
                    piece.userData.initialPosition = new THREE.Vector3(x, y, z);
                    piece.userData.initialQuaternion = piece.quaternion.clone();
                    piece.castShadow = true;
                    piece.receiveShadow = true;
                    this.group.add(piece);
                }
            }
        }
    }

    applyTheme(theme: SceneThemeConfig): void {
        this.faceColors = theme.cubeFaceColors;
        this.innerPlasticColor = theme.innerPlasticColor;

        this.exteriorMaterials.forEach((material, idx) => {
            const nextColor = theme.cubeFaceColors[idx];
            if (nextColor !== undefined) {
                material.color.setHex(nextColor);
            }
        });
        this.interiorMaterial?.color.setHex(theme.innerPlasticColor);
    }

    selectLayerPieces(
        axis: AxisName,
        layerValue: number,
        _axisVec?: [number, number, number],
        layerValues?: readonly number[]
    ): THREE.Object3D[] {
        if (layerValues && layerValues.length > 0) {
            return this.group.children.filter((piece) =>
                layerValues.some((lv) => Math.abs(piece.position[axis] - lv) < 0.1)
            );
        }
        return this.group.children.filter(
            (piece) => Math.abs(piece.position[axis] - layerValue) < 0.1
        );
    }

    getScrambleMoves(count: number = this.size * 10): PuzzleMove[] {
        const axes: readonly AxisName[] = ['x', 'y', 'z'];
        const layers = this.getLayerCoordinates();
        const angles: readonly number[] = [Math.PI / 2, -Math.PI / 2];
        const moves: PuzzleMove[] = [];

        let lastAxis: AxisName | null = null;
        let lastLayer: number | null = null;

        for (let i = 0; i < count; i++) {
            let axis: AxisName;
            let layerValue: number;
            do {
                axis = axes[Math.floor(Math.random() * axes.length)];
                layerValue = layers[Math.floor(Math.random() * layers.length)];
            } while (axes.length > 1 && axis === lastAxis && layerValue === lastLayer);

            const angle = angles[Math.floor(Math.random() * angles.length)];
            moves.push({ axis, layerValue, angle });
            lastAxis = axis;
            lastLayer = layerValue;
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

        let viewVector: THREE.Vector3 | null = null;
        switch (moveType) {
            case 'r':
                viewVector = camRight;
                break;
            case 'l':
                viewVector = camRight.clone().negate();
                break;
            case 'u':
                viewVector = camUp;
                break;
            case 'd':
                viewVector = camUp.clone().negate();
                break;
            case 'f':
                viewVector = camBack;
                break;
            case 'b':
                viewVector = camBack.clone().negate();
                break;
            default:
                return null;
        }

        const bestMatch = findClosestVector(viewVector, CARDINAL_AXES, (entry) => entry.vec);
        if (!bestMatch) return null;

        const offset = (this.size - 1) / 2;
        const isPrime = isPrimeMove ? -1 : 1;
        const layerValue = bestMatch.dir * offset;
        const angle = -(Math.PI / 2) * bestMatch.dir * isPrime;

        return { axis: bestMatch.axis, layerValue, angle };
    }

    resolveDragMove(
        hitPiece: THREE.Object3D,
        faceNormalWorld: THREE.Vector3,
        dragDirWorld: THREE.Vector3
    ): PuzzleMove | null {
        const faceMatch = findClosestVector(faceNormalWorld, CARDINAL_AXES, (e) => e.vec);
        if (!faceMatch) return null;

        const tangent = dragDirWorld
            .clone()
            .addScaledVector(faceMatch.vec, -dragDirWorld.dot(faceMatch.vec));
        if (tangent.lengthSq() < 1e-6) return null;
        tangent.normalize();

        const perpAxes = CARDINAL_AXES.filter((e) => e.axis !== faceMatch.axis);
        const dragMatch = findClosestVector(tangent, perpAxes, (e) => e.vec);
        if (!dragMatch) return null;

        const rotVec = new THREE.Vector3().crossVectors(faceMatch.vec, dragMatch.vec);
        const rotMatch = findClosestVector(rotVec, CARDINAL_AXES, (e) => e.vec);
        if (!rotMatch) return null;

        const layers = this.getLayerCoordinates();
        let layerValue = layers[0];
        let minDist = Infinity;
        for (const coord of layers) {
            const dist = Math.abs(hitPiece.position[rotMatch.axis] - coord);
            if (dist < minDist) {
                minDist = dist;
                layerValue = coord;
            }
        }

        return {
            axis: rotMatch.axis,
            layerValue,
            angle: rotMatch.dir * (Math.PI / 2),
        };
    }

    finalizePositions(): void {
        for (const piece of this.group.children) {
            snapPositionToGrid(piece.position, this.size);
            piece.quaternion.normalize();
        }
    }

    /**
     * Checks whether every exterior face has uniform sticker colors,
     * which correctly handles symmetric inner center pieces on 4x4/5x5 cubes.
     */
    checkSolved(): boolean {
        const pieces = this.group.children;
        if (pieces.length === 0) return false;

        const offset = (this.size - 1) / 2;
        const rotatedNormal = new THREE.Vector3();

        for (const faceAxis of CARDINAL_AXES) {
            const targetCoord = faceAxis.dir * offset;
            let expectedMaterial: THREE.Material | null = null;

            for (const piece of pieces) {
                if (Math.abs(piece.position[faceAxis.axis] - targetCoord) > 0.1) continue;

                const mesh = piece as THREE.Mesh;
                const materials = mesh.material as THREE.Material[];
                let matchedMat: THREE.Material | null = null;

                for (let faceIdx = 0; faceIdx < 6; faceIdx++) {
                    rotatedNormal.copy(LOCAL_FACE_NORMALS[faceIdx]).applyQuaternion(piece.quaternion);
                    if (rotatedNormal.dot(faceAxis.vec) > 0.9) {
                        matchedMat = materials[faceIdx];
                        break;
                    }
                }

                if (!matchedMat || matchedMat === this.interiorMaterial) {
                    return false;
                }

                if (expectedMaterial === null) {
                    expectedMaterial = matchedMat;
                } else if (matchedMat !== expectedMaterial) {
                    return false;
                }
            }

            if (expectedMaterial === null) return false;
        }

        return true;
    }

    protected disposeResources(): void {
        this.sharedGeometry?.dispose();
        this.sharedGeometry = null;
        for (const material of this.exteriorMaterials) {
            material.dispose();
        }
        this.exteriorMaterials = [];
        this.interiorMaterial?.dispose();
        this.interiorMaterial = null;
    }
}
