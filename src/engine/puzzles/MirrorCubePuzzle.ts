import * as THREE from 'three';
import { SCENE_THEMES, type SceneThemeConfig } from '../../config/themes';
import { BasePuzzle } from './BasePuzzle';
import type {
    AxisName,
    ControlButtonSpec,
    LayerRotationContext,
    PuzzleMove,
    ViewMoveType,
} from '../types';
import { CARDINAL_AXES, findClosestVector } from '../utils/math';

const GAP = 0.04;
const AXIS_THICKNESSES = {
    x: [0.6, 0.96, 1.32] as const,
    y: [0.68, 0.96, 1.24] as const,
    z: [0.74, 0.96, 1.18] as const,
};

function computeLayerCenters(sizes: readonly [number, number, number]): [number, number, number] {
    return [
        -(sizes[1] / 2 + GAP + sizes[0] / 2),
        0,
        sizes[1] / 2 + GAP + sizes[2] / 2,
    ];
}

const MIRROR_MOVE_CONTROLS: readonly ControlButtonSpec[] = [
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

export interface MirrorCubePuzzleOptions {
    surfaceColor?: number;
    innerPlasticColor?: number;
}

/**
 * Asymmetric 3x3 Mirror (Bump) Cube puzzle.
 * Solved state is verified by uniform piece orientation (flat cuboid form).
 */
export class MirrorCubePuzzle extends BasePuzzle {
    public readonly size = 3;
    private surfaceColor: number;
    private innerPlasticColor: number;
    private geometries: THREE.BoxGeometry[] = [];
    private surfaceMaterial: THREE.MeshStandardMaterial | null = null;
    private interiorMaterial: THREE.MeshStandardMaterial | null = null;

    constructor({
        surfaceColor = SCENE_THEMES.dark.mirrorSurfaceColor,
        innerPlasticColor = SCENE_THEMES.dark.innerPlasticColor,
    }: MirrorCubePuzzleOptions = {}) {
        super();
        this.surfaceColor = surfaceColor;
        this.innerPlasticColor = innerPlasticColor;
        this.buildPieces();
    }

    getMoveControls(): readonly ControlButtonSpec[] {
        return MIRROR_MOVE_CONTROLS;
    }

    getRecommendedCameraDistance(): number {
        return 8.8;
    }

    getFloorOffsetY(): number {
        return -4.6;
    }

    buildPieces(): void {
        this.surfaceMaterial = new THREE.MeshStandardMaterial({
            color: this.surfaceColor,
            roughness: 0.25,
            metalness: 0.65,
        });
        this.interiorMaterial = new THREE.MeshStandardMaterial({
            color: this.innerPlasticColor,
            roughness: 0.8,
        });

        const centersX = computeLayerCenters(AXIS_THICKNESSES.x);
        const centersY = computeLayerCenters(AXIS_THICKNESSES.y);
        const centersZ = computeLayerCenters(AXIS_THICKNESSES.z);

        for (let ix = 0; ix < 3; ix++) {
            for (let iy = 0; iy < 3; iy++) {
                for (let iz = 0; iz < 3; iz++) {
                    const geometry = new THREE.BoxGeometry(
                        AXIS_THICKNESSES.x[ix],
                        AXIS_THICKNESSES.y[iy],
                        AXIS_THICKNESSES.z[iz]
                    );
                    this.geometries.push(geometry);

                    const isExteriorFace = [
                        ix === 2,
                        ix === 0,
                        iy === 2,
                        iy === 0,
                        iz === 2,
                        iz === 0,
                    ];
                    const materials = isExteriorFace.map((isExt) =>
                        isExt ? this.surfaceMaterial! : this.interiorMaterial!
                    );

                    const piece = new THREE.Mesh(geometry, materials);
                    piece.position.set(centersX[ix], centersY[iy], centersZ[iz]);
                    piece.userData.logicalGrid = new THREE.Vector3(ix - 1, iy - 1, iz - 1);
                    piece.castShadow = true;
                    piece.receiveShadow = true;
                    this.group.add(piece);
                }
            }
        }
    }

    applyTheme(theme: SceneThemeConfig): void {
        this.surfaceColor = theme.mirrorSurfaceColor;
        this.innerPlasticColor = theme.innerPlasticColor;
        this.surfaceMaterial?.color.setHex(theme.mirrorSurfaceColor);
        this.interiorMaterial?.color.setHex(theme.innerPlasticColor);
    }

    selectLayerPieces(
        axis: AxisName,
        layerValue: number,
        _axisVec?: [number, number, number],
        layerValues?: readonly number[]
    ): THREE.Object3D[] {
        return this.group.children.filter((piece) => {
            const logicalGrid = piece.userData.logicalGrid as THREE.Vector3 | undefined;
            if (!logicalGrid) return false;
            if (layerValues && layerValues.length > 0) {
                return layerValues.some((lv) => Math.abs(logicalGrid[axis] - lv) < 0.1);
            }
            return Math.abs(logicalGrid[axis] - layerValue) < 0.1;
        });
    }

    endLayerRotation(move: PuzzleMove, context: LayerRotationContext): void {
        const axisVec = new THREE.Vector3(
            move.axis === 'x' ? 1 : 0,
            move.axis === 'y' ? 1 : 0,
            move.axis === 'z' ? 1 : 0
        );
        const rotQuat = new THREE.Quaternion().setFromAxisAngle(axisVec, move.angle);

        for (const piece of context.activePieces) {
            const logicalGrid = piece.userData.logicalGrid as THREE.Vector3 | undefined;
            if (logicalGrid) {
                logicalGrid.applyQuaternion(rotQuat);
                logicalGrid.set(
                    Math.round(logicalGrid.x),
                    Math.round(logicalGrid.y),
                    Math.round(logicalGrid.z)
                );
            }
        }

        super.endLayerRotation(move, context);
    }

    finalizePositions(): void {
        for (const piece of this.group.children) {
            piece.quaternion.normalize();
        }
    }

    getScrambleMoves(count = 25): PuzzleMove[] {
        const axes: readonly AxisName[] = ['x', 'y', 'z'];
        const layers = [-1, 0, 1];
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
            } while (axis === lastAxis && layerValue === lastLayer);

            moves.push({
                axis,
                layerValue,
                angle: angles[Math.floor(Math.random() * angles.length)],
            });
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

        const isPrime = isPrimeMove ? -1 : 1;
        return {
            axis: bestMatch.axis,
            layerValue: bestMatch.dir,
            angle: -(Math.PI / 2) * bestMatch.dir * isPrime,
        };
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

        const logicalGrid = hitPiece.userData.logicalGrid as THREE.Vector3 | undefined;
        const layerValue = logicalGrid ? logicalGrid[rotMatch.axis] : 0;

        return {
            axis: rotMatch.axis,
            layerValue,
            angle: rotMatch.dir * (Math.PI / 2),
        };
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
        for (const geometry of this.geometries) {
            geometry.dispose();
        }
        this.geometries = [];
        this.surfaceMaterial?.dispose();
        this.surfaceMaterial = null;
        this.interiorMaterial?.dispose();
        this.interiorMaterial = null;
    }
}
