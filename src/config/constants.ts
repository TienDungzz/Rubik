import type { ViewMoveType } from '../engine/types';

export const DEFAULT_PUZZLE_ID = 'cube';
export const DEFAULT_CUBE_SIZE = 3;

export const KEYBOARD_MOVE_MAP: Record<string, ViewMoveType> = {
    u: 'u',
    d: 'd',
    l: 'l',
    r: 'r',
    f: 'f',
    b: 'b',
};

export type RotationSpeedPreset = 'slow' | 'normal' | 'fast';

export const ROTATION_SPEED_RAD_PER_SEC: Record<RotationSpeedPreset, number> = {
    slow: 4.5,
    normal: 7.5,
    fast: 13.0,
};
