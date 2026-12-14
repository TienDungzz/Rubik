import * as THREE from 'three';
import { SCENE_THEMES, type SceneThemeConfig } from '../../config/themes';
import { BasePuzzle } from './BasePuzzle';
import type { AxisName, PuzzleMove, ViewMoveType } from '../types';
import { CARDINAL_AXES, findClosestVector, snapPositionToGrid } from '../utils/math';

export interface CubePuzzleOptions {
    size?: number;
    faceColors?: readonly number[];
    innerPlasticColor?: number;
}

/**
 * Standard NxN Rubik's Cube puzzle implementation.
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

    getRecommendedCameraDistance(): number {
        const initialCamZ = this.size === 2 ? 5 : this.size === 3 ? 6.5 : 8.5;
        return initialCamZ * 1.3;
    }

    getFloorOffsetY(): number {
        return -this.size * 1.5;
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

    selectLayerPieces(axis: AxisName, layerValue: number): THREE.Object3D[] {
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

    finalizePositions(): void {
        for (const piece of this.group.children) {
            snapPositionToGrid(piece.position, this.size);
            piece.quaternion.normalize();
        }
    }

    checkSolved(): boolean {
        const pieces = this.group.children;
        if (pieces.length === 0) return false;

        const baseQ = pieces[0].quaternion;
        for (let i = 1; i < pieces.length; i++) {
            if (Math.abs(baseQ.dot(pieces[i].quaternion)) < 0.99) {
                return false;
            }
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
