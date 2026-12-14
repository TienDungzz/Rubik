import * as THREE from 'three';

export interface ConvexPolygon {
    vertices: THREE.Vector3[];
    normal: THREE.Vector3;
    faceId: number;
}

export type ConvexPolyhedron = ConvexPolygon[];

export interface ExteriorStickerRef {
    localNormal: THREE.Vector3;
    materialIndex: number;
}

export interface BuiltPieceGeometry {
    geometry: THREE.BufferGeometry;
    centroid: THREE.Vector3;
    exteriorStickers: ExteriorStickerRef[];
}

const CLIP_EPS = 1e-5;
const MERGE_EPS_SQ = 1e-7;

/**
 * Builds an axis-aligned cube polyhedron centered at origin with outward normals and faceIds 0..5.
 */
export function createBoxPolyhedron(halfExtent: number): ConvexPolyhedron {
    const s = halfExtent;
    return [
        {
            // 0: +X
            faceId: 0,
            normal: new THREE.Vector3(1, 0, 0),
            vertices: [
                new THREE.Vector3(s, -s, s),
                new THREE.Vector3(s, -s, -s),
                new THREE.Vector3(s, s, -s),
                new THREE.Vector3(s, s, s),
            ],
        },
        {
            // 1: -X
            faceId: 1,
            normal: new THREE.Vector3(-1, 0, 0),
            vertices: [
                new THREE.Vector3(-s, -s, -s),
                new THREE.Vector3(-s, -s, s),
                new THREE.Vector3(-s, s, s),
                new THREE.Vector3(-s, s, -s),
            ],
        },
        {
            // 2: +Y
            faceId: 2,
            normal: new THREE.Vector3(0, 1, 0),
            vertices: [
                new THREE.Vector3(-s, s, s),
                new THREE.Vector3(s, s, s),
                new THREE.Vector3(s, s, -s),
                new THREE.Vector3(-s, s, -s),
            ],
        },
        {
            // 3: -Y
            faceId: 3,
            normal: new THREE.Vector3(0, -1, 0),
            vertices: [
                new THREE.Vector3(-s, -s, -s),
                new THREE.Vector3(s, -s, -s),
                new THREE.Vector3(s, -s, s),
                new THREE.Vector3(-s, -s, s),
            ],
        },
        {
            // 4: +Z
            faceId: 4,
            normal: new THREE.Vector3(0, 0, 1),
            vertices: [
                new THREE.Vector3(-s, -s, s),
                new THREE.Vector3(s, -s, s),
                new THREE.Vector3(s, s, s),
                new THREE.Vector3(-s, s, s),
            ],
        },
        {
            // 5: -Z
            faceId: 5,
            normal: new THREE.Vector3(0, 0, -1),
            vertices: [
                new THREE.Vector3(s, -s, -s),
                new THREE.Vector3(-s, -s, -s),
                new THREE.Vector3(-s, s, -s),
                new THREE.Vector3(s, s, -s),
            ],
        },
    ];
}

function deduplicateVertices(vertices: readonly THREE.Vector3[]): THREE.Vector3[] {
    const result: THREE.Vector3[] = [];
    for (const v of vertices) {
        const isDup = result.some((existing) => existing.distanceToSquared(v) < MERGE_EPS_SQ);
        if (!isDup) {
            result.push(v);
        }
    }
    return result;
}

function clipPolygonAgainstHalfSpace(
    vertices: readonly THREE.Vector3[],
    normal: THREE.Vector3,
    offset: number
): THREE.Vector3[] {
    if (vertices.length < 3) return [];

    const output: THREE.Vector3[] = [];
    for (let i = 0; i < vertices.length; i++) {
        const curr = vertices[i];
        const prev = vertices[(i + vertices.length - 1) % vertices.length];

        const currDist = curr.dot(normal) - offset;
        const prevDist = prev.dot(normal) - offset;
        const currInside = currDist <= CLIP_EPS;
        const prevInside = prevDist <= CLIP_EPS;

        if (currInside) {
            if (!prevInside) {
                const t = prevDist / (prevDist - currDist);
                output.push(prev.clone().lerp(curr, t));
            }
            output.push(curr.clone());
        } else if (prevInside) {
            const t = prevDist / (prevDist - currDist);
            output.push(prev.clone().lerp(curr, t));
        }
    }

    return deduplicateVertices(output);
}

function sortVerticesCCW(vertices: readonly THREE.Vector3[], normal: THREE.Vector3): THREE.Vector3[] {
    const center = new THREE.Vector3();
    for (const v of vertices) {
        center.add(v);
    }
    center.divideScalar(vertices.length);

    const ref =
        Math.abs(normal.x) < 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const u = new THREE.Vector3().crossVectors(ref, normal).normalize();
    const v = new THREE.Vector3().crossVectors(normal, u).normalize();

    return [...vertices].sort((a, b) => {
        const da = a.clone().sub(center);
        const db = b.clone().sub(center);
        return Math.atan2(da.dot(v), da.dot(u)) - Math.atan2(db.dot(v), db.dot(u));
    });
}

/**
 * Slices a convex polyhedron by a plane, keeping either the negative (dot <= offset)
 * or positive (dot >= offset) half-space, and capping the cut with `capFaceId`.
 */
export function slicePolyhedronByHalfSpace(
    polyhedron: ConvexPolyhedron,
    planeNormal: THREE.Vector3,
    planeOffset: number,
    { keepPositive = false, capFaceId = -1 } = {}
): ConvexPolyhedron {
    const n = keepPositive
        ? planeNormal.clone().normalize().negate()
        : planeNormal.clone().normalize();
    const d = keepPositive ? -planeOffset : planeOffset;

    const nextPolygons: ConvexPolyhedron = [];
    const capPoints: THREE.Vector3[] = [];

    for (const poly of polyhedron) {
        const clipped = clipPolygonAgainstHalfSpace(poly.vertices, n, d);
        if (clipped.length >= 3) {
            nextPolygons.push({
                vertices: clipped,
                normal: poly.normal.clone(),
                faceId: poly.faceId,
            });
            for (const pt of clipped) {
                if (Math.abs(pt.dot(n) - d) <= 1e-4) {
                    capPoints.push(pt.clone());
                }
            }
        }
    }

    const uniqueCap = deduplicateVertices(capPoints);
    if (uniqueCap.length >= 3) {
        nextPolygons.push({
            vertices: sortVerticesCCW(uniqueCap, n),
            normal: n,
            faceId: capFaceId,
        });
    }

    return nextPolygons;
}

/**
 * Creates a convex polyhedron by intersecting half-spaces around the origin.
 */
export function createPolyhedronFromFaces(
    faces: ReadonlyArray<{ normal: THREE.Vector3; distance: number; faceId: number }>,
    boundingRadius = 10
): ConvexPolyhedron {
    let poly = createBoxPolyhedron(boundingRadius);
    for (const face of faces) {
        poly = slicePolyhedronByHalfSpace(poly, face.normal, face.distance, {
            keepPositive: false,
            capFaceId: face.faceId,
        });
    }
    return poly;
}

/**
 * Converts a tagged ConvexPolyhedron into a grouped Three.js BufferGeometry.
 * Material indices map `faceId >= 0` -> `faceId`, and `faceId === -1` -> `interiorMaterialIndex`.
 */
export function buildPieceGeometry(
    polyhedron: ConvexPolyhedron,
    interiorMaterialIndex: number
): BuiltPieceGeometry | null {
    if (polyhedron.length === 0) return null;

    // Sort polygons by material index so contiguous groups minimize draw calls
    const sorted = [...polyhedron].sort((a, b) => {
        const matA = a.faceId >= 0 ? a.faceId : interiorMaterialIndex;
        const matB = b.faceId >= 0 ? b.faceId : interiorMaterialIndex;
        return matA - matB;
    });

    const positions: number[] = [];
    const normals: number[] = [];
    const groups: Array<{ start: number; count: number; materialIndex: number }> = [];
    const exteriorStickers: ExteriorStickerRef[] = [];
    const seenExteriorFaces = new Set<number>();

    const centroid = new THREE.Vector3();
    let totalVertices = 0;

    for (const poly of sorted) {
        if (poly.vertices.length < 3) continue;
        const matIdx = poly.faceId >= 0 ? poly.faceId : interiorMaterialIndex;

        if (poly.faceId >= 0 && !seenExteriorFaces.has(poly.faceId)) {
            seenExteriorFaces.add(poly.faceId);
            exteriorStickers.push({
                localNormal: poly.normal.clone(),
                materialIndex: poly.faceId,
            });
        }

        const startVertex = positions.length / 3;
        let vertexCount = 0;

        const v0 = poly.vertices[0];
        for (let i = 1; i < poly.vertices.length - 1; i++) {
            const v1 = poly.vertices[i];
            const v2 = poly.vertices[i + 1];

            // Ensure triangle winding matches outward normal
            const e1 = v1.clone().sub(v0);
            const e2 = v2.clone().sub(v0);
            const cross = e1.cross(e2);
            const tri = cross.dot(poly.normal) >= 0 ? [v0, v1, v2] : [v0, v2, v1];

            for (const p of tri) {
                positions.push(p.x, p.y, p.z);
                normals.push(poly.normal.x, poly.normal.y, poly.normal.z);
                centroid.add(p);
                totalVertices++;
                vertexCount++;
            }
        }

        if (vertexCount > 0) {
            const prevGroup = groups[groups.length - 1];
            if (prevGroup && prevGroup.materialIndex === matIdx) {
                prevGroup.count += vertexCount;
            } else {
                groups.push({ start: startVertex, count: vertexCount, materialIndex: matIdx });
            }
        }
    }

    if (positions.length === 0 || totalVertices === 0) return null;
    centroid.divideScalar(totalVertices);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    for (const group of groups) {
        geometry.addGroup(group.start, group.count, group.materialIndex);
    }

    return { geometry, centroid, exteriorStickers };
}

/**
 * Shared solve checker for polyhedral puzzles: verifies that for every exterior face normal,
 * all outward-facing stickers on that face share the same material index.
 */
export function arePolyhedralFacesUniform(
    pieces: readonly THREE.Object3D[],
    faceNormals: readonly THREE.Vector3[]
): boolean {
    if (pieces.length === 0) return false;
    const rotatedNormal = new THREE.Vector3();

    for (const targetNormal of faceNormals) {
        let expectedMaterialIndex: number | null = null;
        let stickerCount = 0;

        for (const piece of pieces) {
            const stickers = piece.userData.exteriorStickers as ExteriorStickerRef[] | undefined;
            if (!stickers) continue;

            for (const sticker of stickers) {
                rotatedNormal.copy(sticker.localNormal).applyQuaternion(piece.quaternion);
                if (rotatedNormal.dot(targetNormal) > 0.92) {
                    stickerCount++;
                    if (expectedMaterialIndex === null) {
                        expectedMaterialIndex = sticker.materialIndex;
                    } else if (sticker.materialIndex !== expectedMaterialIndex) {
                        return false;
                    }
                }
            }
        }

        if (stickerCount === 0) return false;
    }

    return true;
}
