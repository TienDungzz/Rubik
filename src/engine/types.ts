import type * as THREE from 'three';

export type AxisName = 'x' | 'y' | 'z';

export type ViewMoveType = 'u' | 'd' | 'l' | 'r' | 'f' | 'b';

export interface PuzzleMove {
    axis: AxisName;
    axisVec?: [number, number, number];
    layerValue: number;
    /** Explicit list of layer coordinates for multi-layer wide turns (e.g. Rw, 3Rw). */
    layerValues?: readonly number[];
    /** Rotates every piece in the puzzle (whole-puzzle rotations x, y, z). */
    isWholePuzzle?: boolean;
    angle: number;
    isMiddleSlice?: boolean;
}

export interface CardinalAxis {
    axis: AxisName;
    dir: 1 | -1;
    vec: THREE.Vector3;
}

export interface LayerRotationContext {
    pivot: THREE.Group;
    activePieces: THREE.Object3D[];
}

export interface ControlButtonSpec {
    label: string;
    move: ViewMoveType;
    prime: boolean;
}
