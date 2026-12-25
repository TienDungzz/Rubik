import { tokenizeAlgorithm } from '../../engine/notation';
import type { CasePatternSpec } from './types';

type IntVec3 = [number, number, number];

interface StickerState {
    pos: IntVec3;
    normal: IntVec3;
}

function rotX90(v: IntVec3, dir: 1 | -1): IntVec3 {
    const [x, y, z] = v;
    return dir === 1 ? [x, -z, y] : [x, z, -y];
}

function rotY90(v: IntVec3, dir: 1 | -1): IntVec3 {
    const [x, y, z] = v;
    return dir === 1 ? [z, y, -x] : [-z, y, x];
}

function rotZ90(v: IntVec3, dir: 1 | -1): IntVec3 {
    const [x, y, z] = v;
    return dir === 1 ? [-y, x, z] : [y, -x, z];
}

function rotateVec(v: IntVec3, axis: 'x' | 'y' | 'z', quarterTurns: number): IntVec3 {
    const steps = Math.abs(quarterTurns);
    const dir: 1 | -1 = quarterTurns >= 0 ? 1 : -1;
    let cur = v;
    for (let i = 0; i < steps; i++) {
        if (axis === 'x') cur = rotX90(cur, dir);
        else if (axis === 'y') cur = rotY90(cur, dir);
        else cur = rotZ90(cur, dir);
    }
    return cur;
}

interface PureCubeMove {
    axis: 'x' | 'y' | 'z';
    layers: readonly number[];
    quarterTurns: number;
}

const FACE_CFG: Record<string, { axis: 'x' | 'y' | 'z'; side: 1 | -1; cw: 1 | -1 }> = {
    R: { axis: 'x', side: 1, cw: -1 },
    L: { axis: 'x', side: -1, cw: 1 },
    U: { axis: 'y', side: 1, cw: -1 },
    D: { axis: 'y', side: -1, cw: 1 },
    F: { axis: 'z', side: 1, cw: -1 },
    B: { axis: 'z', side: -1, cw: 1 },
};

function parsePureMoves(algorithm: string, size: 2 | 3): PureCubeMove[] {
    const coords = size === 2 ? [-1, 1] : [-1, 0, 1];
    const moves: PureCubeMove[] = [];

    for (const token of tokenizeAlgorithm(algorithm)) {
        const match = /^([2-3])?([UDLRFBudlrfbMESxyz])(w)?(2'|2|')?$/.exec(token);
        if (!match) continue;
        const [, , letter, wideFlag, mod] = match;
        const mult = mod === "'" ? -1 : mod === '2' ? 2 : mod === "2'" ? -2 : 1;

        if (letter === 'x' || letter === 'y' || letter === 'z') {
            moves.push({ axis: letter, layers: coords, quarterTurns: -1 * mult });
            continue;
        }
        if (letter === 'M' || letter === 'E' || letter === 'S') {
            if (size === 3) {
                const axis = letter === 'M' ? 'x' : letter === 'E' ? 'y' : 'z';
                const cw = letter === 'S' ? -1 : 1;
                moves.push({ axis, layers: [0], quarterTurns: cw * mult });
            }
            continue;
        }

        const isLower = letter >= 'a' && letter <= 'z';
        const cfg = FACE_CFG[letter.toUpperCase()];
        if (!cfg) continue;
        const ordered = cfg.side === 1 ? [...coords].reverse() : [...coords];
        const layers = isLower || wideFlag ? ordered.slice(0, 2) : [ordered[0]];
        moves.push({ axis: cfg.axis, layers, quarterTurns: cfg.cw * mult });
    }

    return moves;
}

/**
 * Pure integer-math OLL top-face pattern deriver (zero WebGL / Three.js runtime cost).
 * Simulates the exact inverse of `algorithm` on the top-layer yellow stickers so every
 * 2D SVG OLL card matches its 3D AlgorithmPlayer3D state with 100% mathematical fidelity.
 */
export function deriveCubeOllPattern(algorithm: string, size: 2 | 3 = 3): CasePatternSpec {
    const coords = size === 2 ? [-1, 1] : [-1, 0, 1];
    const stickers: StickerState[] = [];

    for (const z of coords) {
        for (const x of coords) {
            stickers.push({ pos: [x, 1, z], normal: [0, 1, 0] });
        }
    }

    const forward = parsePureMoves(algorithm, size);
    const axisIdx = { x: 0, y: 1, z: 2 } as const;

    // Apply exact inverse of forward moves
    for (let i = forward.length - 1; i >= 0; i--) {
        const m = forward[i];
        const aIdx = axisIdx[m.axis];
        for (const st of stickers) {
            if (m.layers.includes(st.pos[aIdx])) {
                st.pos = rotateVec(st.pos, m.axis, -m.quarterTurns);
                st.normal = rotateVec(st.normal, m.axis, -m.quarterTurns);
            }
        }
    }

    const toIdx = (coord: number) => (size === 2 ? (coord === -1 ? 0 : 1) : coord + 1);
    const top = Array<string>(size * size).fill('G');
    const topEdge = Array<string>(size).fill('.');
    const bottomEdge = Array<string>(size).fill('.');
    const leftEdge = Array<string>(size).fill('.');
    const rightEdge = Array<string>(size).fill('.');

    for (const st of stickers) {
        const [x, y, z] = st.pos;
        if (y !== 1) continue;
        const col = toIdx(x);
        const row = toIdx(z);
        const [nx, ny, nz] = st.normal;

        if (ny === 1) top[row * size + col] = 'Y';
        else if (nz === -1) topEdge[col] = 'Y';
        else if (nz === 1) bottomEdge[col] = 'Y';
        else if (nx === -1) leftEdge[row] = 'Y';
        else if (nx === 1) rightEdge[row] = 'Y';
    }

    return {
        kind: 'cube-top',
        size,
        top,
        topEdge,
        rightEdge,
        bottomEdge,
        leftEdge,
    };
}
