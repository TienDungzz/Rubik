import type * as THREE from 'three';

export type AxisName = 'x' | 'y' | 'z';

export type ViewMoveType = 'u' | 'd' | 'l' | 'r';

export interface PuzzleMove {
    axis: AxisName;
    layerValue: number;
    angle: number;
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
