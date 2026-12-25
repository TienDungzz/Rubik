import * as THREE from 'three';
import {
    MEGAMINX_CUT_DEPTH,
    MEGAMINX_FACE_NORMALS,
    MEGAMINX_TURN_ANGLE,
} from '../puzzles/MegaminxPuzzle';
import {
    PYRAMINX_CUT_MID,
    PYRAMINX_CUT_TIP,
    PYRAMINX_TURN_ANGLE,
    PYRAMINX_VERTEX_AXES,
} from '../puzzles/PyraminxPuzzle';
import { SKEWB_TURN_ANGLE } from '../puzzles/SkewbPuzzle';
import type { AxisName, PuzzleMove } from '../types';
import type { ParseAlgorithmOptions, ParsedMoveStep } from './types';

const QUARTER_TURN = Math.PI / 2;

export class AlgorithmParseError extends Error {
    public readonly token: string;

    constructor(token: string, reason: string) {
        super(`Invalid algorithm token "${token}": ${reason}`);
        this.name = 'AlgorithmParseError';
        this.token = token;
    }
}

function getLayerCoordinates(size: number): number[] {
    const offset = (size - 1) / 2;
    const coords: number[] = [];
    for (let i = 0; i < size; i++) {
        coords.push(i - offset);
    }
    return coords;
}

function modifierToMultiplier(modifier: string | undefined): number {
    switch (modifier) {
        case "'":
            return -1;
        case '2':
            return 2;
        case "2'":
            return -2;
        default:
            return 1;
    }
}

/**
 * Splits a WCA algorithm string into raw move tokens, ignoring parentheses and extra spaces.
 */
export function tokenizeAlgorithm(notation: string): string[] {
    const cleaned = notation
        .replace(/[()[\],]/g, ' ')
        .replace(/’|‘|`/g, "'")
        .trim();
    if (!cleaned) return [];
    return cleaned.split(/\s+/).filter(Boolean);
}

const CUBE_FACE_SPEC: Record<string, { axis: AxisName; side: 1 | -1; cwSign: 1 | -1 }> = {
    R: { axis: 'x', side: 1, cwSign: -1 },
    L: { axis: 'x', side: -1, cwSign: 1 },
    U: { axis: 'y', side: 1, cwSign: -1 },
    D: { axis: 'y', side: -1, cwSign: 1 },
    F: { axis: 'z', side: 1, cwSign: -1 },
    B: { axis: 'z', side: -1, cwSign: 1 },
};

const CUBE_SLICE_SPEC: Record<string, { axis: AxisName; cwSign: 1 | -1 }> = {
    M: { axis: 'x', cwSign: 1 }, // M follows L
    E: { axis: 'y', cwSign: 1 }, // E follows D
    S: { axis: 'z', cwSign: -1 }, // S follows F
};

const CUBE_ROTATION_SPEC: Record<string, { axis: AxisName; cwSign: 1 | -1 }> = {
    x: { axis: 'x', cwSign: -1 }, // x follows R
    y: { axis: 'y', cwSign: -1 }, // y follows U
    z: { axis: 'z', cwSign: -1 }, // z follows F
};

function parseCubeToken(token: string, size: number): ParsedMoveStep {
    const match = /^([2-9])?([UDLRFBudlrfbMESxyz])(w)?(2'|2|')?$/.exec(token);
    if (!match) {
        throw new AlgorithmParseError(token, 'unrecognized cube notation');
    }

    const [, prefixStr, letter, wideFlag, modifier] = match;
    const mult = modifierToMultiplier(modifier);
    const coords = getLayerCoordinates(size);

    // Whole-cube rotations: x, y, z
    if (letter in CUBE_ROTATION_SPEC) {
        if (prefixStr || wideFlag) {
            throw new AlgorithmParseError(token, 'cube rotation cannot take a layer prefix or wide flag');
        }
        const spec = CUBE_ROTATION_SPEC[letter];
        return {
            token,
            move: {
                axis: spec.axis,
                layerValue: 0,
                isWholePuzzle: true,
                angle: spec.cwSign * QUARTER_TURN * mult,
            },
        };
    }

    // Middle slices: M, E, S
    if (letter in CUBE_SLICE_SPEC) {
        if (prefixStr || wideFlag) {
            throw new AlgorithmParseError(token, 'middle slice cannot take a prefix or wide flag');
        }
        const innerLayers = coords.slice(1, -1);
        if (innerLayers.length === 0) {
            throw new AlgorithmParseError(token, `middle slice "${letter}" requires size >= 3`);
        }
        const spec = CUBE_SLICE_SPEC[letter];
        return {
            token,
            move: {
                axis: spec.axis,
                layerValue: innerLayers[0],
                layerValues: innerLayers,
                isMiddleSlice: true,
                angle: spec.cwSign * QUARTER_TURN * mult,
            },
        };
    }

    const isLowerFace = letter >= 'a' && letter <= 'z';
    const upper = letter.toUpperCase();
    const spec = CUBE_FACE_SPEC[upper];
    if (!spec) {
        throw new AlgorithmParseError(token, 'unknown face symbol');
    }

    const isWide = isLowerFace || Boolean(wideFlag);
    const orderedFromSide = spec.side === 1 ? [...coords].reverse() : [...coords];

    if (isWide) {
        const depth = prefixStr ? Number.parseInt(prefixStr, 10) : 2;
        if (depth < 1 || depth > size) {
            throw new AlgorithmParseError(token, `wide depth ${depth} out of bounds for ${size}x${size}`);
        }
        const layerValues = orderedFromSide.slice(0, depth);
        return {
            token,
            move: {
                axis: spec.axis,
                layerValue: layerValues[0],
                layerValues,
                angle: spec.cwSign * QUARTER_TURN * mult,
            },
        };
    }

    // Single outer or inner layer (e.g. R -> index 0, 2R -> index 1)
    const sliceIdx = prefixStr ? Number.parseInt(prefixStr, 10) - 1 : 0;
    if (sliceIdx < 0 || sliceIdx >= size) {
        throw new AlgorithmParseError(token, `layer index ${sliceIdx + 1} out of bounds for ${size}x${size}`);
    }

    const layerValue = orderedFromSide[sliceIdx];
    return {
        token,
        move: {
            axis: spec.axis,
            layerValue,
            angle: spec.cwSign * QUARTER_TURN * mult,
        },
    };
}

const PYRAMINX_AXIS_INDEX: Record<string, number> = {
    U: 0,
    L: 1,
    R: 2,
    B: 3,
};

function parsePyraminxToken(token: string): ParsedMoveStep {
    const match = /^([ULRBulrb])(')?$/.exec(token);
    if (!match) {
        throw new AlgorithmParseError(token, 'expected Pyraminx move U, L, R, B (or tips u, l, r, b)');
    }
    const [, letter, prime] = match;
    const isTip = letter >= 'a' && letter <= 'z';
    const axis = PYRAMINX_VERTEX_AXES[PYRAMINX_AXIS_INDEX[letter.toUpperCase()]];
    const mult = prime ? -1 : 1;

    return {
        token,
        move: {
            axis: 'y',
            axisVec: [axis.x, axis.y, axis.z],
            layerValue: isTip ? PYRAMINX_CUT_TIP : PYRAMINX_CUT_MID,
            angle: -PYRAMINX_TURN_ANGLE * mult,
        },
    };
}

/**
 * Skewb corner-turning axes spanning all 4 independent diagonal axes.
 * With R = URF and L = ULF, Sarah's Sledgehammer (R' L R L') swaps U<->F and R<->L
 * while keeping the solved bottom (D) face completely undisturbed.
 */
const SKEWB_CORNER_MAP: Record<string, THREE.Vector3> = {
    R: new THREE.Vector3(1, 1, 1).normalize(), // URF
    L: new THREE.Vector3(-1, 1, 1).normalize(), // ULF
    U: new THREE.Vector3(1, 1, -1).normalize(), // URB
    B: new THREE.Vector3(-1, 1, -1).normalize(), // ULB
    F: new THREE.Vector3(1, -1, 1).normalize(), // DRF (helper)
};

function parseSkewbToken(token: string): ParsedMoveStep {
    const rotMatch = /^([xyz])(2'|2|')?$/.exec(token);
    if (rotMatch) {
        const [, letter, modifier] = rotMatch;
        const spec = CUBE_ROTATION_SPEC[letter];
        const mult = modifierToMultiplier(modifier);
        return {
            token,
            move: {
                axis: spec.axis,
                layerValue: 0,
                isWholePuzzle: true,
                angle: spec.cwSign * QUARTER_TURN * mult,
            },
        };
    }

    const match = /^([ULRBF])(')?$/.exec(token);
    if (!match) {
        throw new AlgorithmParseError(token, 'expected Skewb corner move U, L, R, B, F or rotation x, y, z');
    }
    const [, letter, prime] = match;
    const corner = SKEWB_CORNER_MAP[letter];
    const mult = prime ? -1 : 1;

    return {
        token,
        move: {
            axis: 'y',
            axisVec: [corner.x, corner.y, corner.z],
            layerValue: 1,
            angle: -SKEWB_TURN_ANGLE * mult,
        },
    };
}

const MEGAMINX_FACE_MAP: Record<string, number> = {
    U: 0,
    D: 1,
    F: 2,
    R: 3,
    BR: 4,
    BL: 5,
    L: 6,
    DR: 7,
    B: 9,
    DL: 11,
};

function parseMegaminxToken(token: string): ParsedMoveStep {
    const match = /^(BR|BL|DR|DL|[UDLRFB])(2'|2|')?$/.exec(token);
    if (!match) {
        throw new AlgorithmParseError(
            token,
            'expected Megaminx face move U, D, F, R, L, B, BR, BL, DR, DL'
        );
    }
    const [, faceKey, modifier] = match;
    const normal = MEGAMINX_FACE_NORMALS[MEGAMINX_FACE_MAP[faceKey]];
    const mult = modifierToMultiplier(modifier);

    return {
        token,
        move: {
            axis: 'y',
            axisVec: [normal.x, normal.y, normal.z],
            layerValue: MEGAMINX_CUT_DEPTH,
            angle: -MEGAMINX_TURN_ANGLE * mult,
        },
    };
}

/**
 * Parses a WCA algorithm notation string into deterministic 1-token-per-step PuzzleMoves.
 */
export function parseAlgorithm(
    notation: string,
    { puzzleKind, size = 3 }: ParseAlgorithmOptions
): ParsedMoveStep[] {
    const tokens = tokenizeAlgorithm(notation);
    const effectiveSize = puzzleKind === 'mirror' ? 3 : size;

    return tokens.map((token) => {
        switch (puzzleKind) {
            case 'cube':
            case 'mirror':
                return parseCubeToken(token, effectiveSize);
            case 'pyraminx':
                return parsePyraminxToken(token);
            case 'skewb':
                return parseSkewbToken(token);
            case 'megaminx':
                return parseMegaminxToken(token);
        }
    });
}

/**
 * Returns the exact inverse move sequence so applying it to a solved puzzle
 * produces the initial unsolved state that `steps` will solve.
 */
export function invertSteps(steps: readonly ParsedMoveStep[]): PuzzleMove[] {
    const inverted: PuzzleMove[] = [];
    for (let i = steps.length - 1; i >= 0; i--) {
        const original = steps[i].move;
        inverted.push({
            ...original,
            angle: -original.angle,
        });
    }
    return inverted;
}
