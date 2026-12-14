import * as THREE from 'three';
import type { CardinalAxis } from '../types';

export const CARDINAL_AXES: CardinalAxis[] = [
    { axis: 'x', dir: 1, vec: new THREE.Vector3(1, 0, 0) },
    { axis: 'x', dir: -1, vec: new THREE.Vector3(-1, 0, 0) },
    { axis: 'y', dir: 1, vec: new THREE.Vector3(0, 1, 0) },
    { axis: 'y', dir: -1, vec: new THREE.Vector3(0, -1, 0) },
    { axis: 'z', dir: 1, vec: new THREE.Vector3(0, 0, 1) },
    { axis: 'z', dir: -1, vec: new THREE.Vector3(0, 0, -1) },
];

export const UP_AXES: THREE.Vector3[] = CARDINAL_AXES.map((entry) => entry.vec);

/**
 * Finds the entry in `candidates` whose vector has the largest dot product with `targetVec`.
 */
export function findClosestVector<T>(
    targetVec: THREE.Vector3,
    candidates: readonly T[],
    getVector: (candidate: T) => THREE.Vector3 = (c) => c as unknown as THREE.Vector3
): T | null {
    let maxDot = -Infinity;
    let bestMatch: T | null = candidates[0] ?? null;

    for (const candidate of candidates) {
        const dot = targetVec.dot(getVector(candidate));
        if (dot > maxDot) {
            maxDot = dot;
            bestMatch = candidate;
        }
    }

    return bestMatch;
}

/**
 * Generates 24 isometric corner viewing directions (3 main-face biases per 8 cube octants).
 */
export function generateCornerAxes(mainWeight = 1.0, sideWeight = 0.35): THREE.Vector3[] {
    const signs: ReadonlyArray<readonly [number, number]> = [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
    ];
    const cornerAxes: THREE.Vector3[] = [];

    for (const [a, b] of signs) {
        cornerAxes.push(new THREE.Vector3(mainWeight, a * sideWeight, b * sideWeight).normalize());
        cornerAxes.push(new THREE.Vector3(-mainWeight, a * sideWeight, b * sideWeight).normalize());
        cornerAxes.push(new THREE.Vector3(a * sideWeight, mainWeight, b * sideWeight).normalize());
        cornerAxes.push(new THREE.Vector3(a * sideWeight, -mainWeight, b * sideWeight).normalize());
        cornerAxes.push(new THREE.Vector3(a * sideWeight, b * sideWeight, mainWeight).normalize());
        cornerAxes.push(new THREE.Vector3(a * sideWeight, b * sideWeight, -mainWeight).normalize());
    }

    return cornerAxes;
}

/**
 * Snaps a cubie's position to the discrete lattice coordinates for a given puzzle size.
 */
export function snapPositionToGrid(position: THREE.Vector3, size: number): void {
    if (size % 2 === 0) {
        position.x = Math.round(position.x - 0.5) + 0.5;
        position.y = Math.round(position.y - 0.5) + 0.5;
        position.z = Math.round(position.z - 0.5) + 0.5;
    } else {
        position.x = Math.round(position.x);
        position.y = Math.round(position.y);
        position.z = Math.round(position.z);
    }
}
