import type { ViewMoveType } from '../engine/types';

export const DEFAULT_PUZZLE_ID = 'cube';
export const DEFAULT_CUBE_SIZE = 3;

export const KEYBOARD_MOVE_MAP: Record<string, ViewMoveType> = {
    u: 'u',
    d: 'd',
    l: 'l',
    r: 'r',
};
