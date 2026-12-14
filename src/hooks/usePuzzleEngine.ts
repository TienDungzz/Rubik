import { type RefObject, useCallback, useEffect, useRef, useState } from 'react';
import { ROTATION_SPEED_RAD_PER_SEC, type RotationSpeedPreset } from '../config/constants';
import { resolvePuzzleSelection } from '../config/puzzleRegistry';
import type { ResolvedTheme } from '../config/themes';
import { SceneManager } from '../engine/core/SceneManager';
import type { ControlButtonSpec, ViewMoveType } from '../engine/types';

export interface UsePuzzleEngineOptions {
    resolvedTheme?: ResolvedTheme;
    autoSnap?: boolean;
    rotationSpeed?: RotationSpeedPreset;
    onFirstMove?: () => void;
    onSolvedCallback?: () => void;
}

export interface UsePuzzleEngineResult {
    isLoading: boolean;
    isSolved: boolean;
    moveCount: number;
    canUndo: boolean;
    controls: readonly ControlButtonSpec[];
    triggerViewMove: (moveType: ViewMoveType, isPrime?: boolean) => void;
    undo: () => void;
    resetAndScramble: () => void;
    resetOnly: () => void;
}

/**
 * Connects a Three.js SceneManager instance to a React container ref safely under StrictMode.
 * Theme and control settings apply in-place without resetting the active puzzle state.
 */
export function usePuzzleEngine(
    containerRef: RefObject<HTMLDivElement | null>,
    puzzleId: string,
    variantId: string,
    {
        resolvedTheme = 'dark',
        autoSnap = true,
        rotationSpeed = 'normal',
        onFirstMove,
        onSolvedCallback,
    }: UsePuzzleEngineOptions = {}
): UsePuzzleEngineResult {
    const managerRef = useRef<SceneManager | null>(null);
    const scrambleCountRef = useRef<number>(30);

    const themeRef = useRef<ResolvedTheme>(resolvedTheme);
    themeRef.current = resolvedTheme;
    const autoSnapRef = useRef<boolean>(autoSnap);
    autoSnapRef.current = autoSnap;
    const speedRef = useRef<number>(ROTATION_SPEED_RAD_PER_SEC[rotationSpeed]);
    speedRef.current = ROTATION_SPEED_RAD_PER_SEC[rotationSpeed];
    const onFirstMoveRef = useRef(onFirstMove);
    onFirstMoveRef.current = onFirstMove;
    const onSolvedRef = useRef(onSolvedCallback);
    onSolvedRef.current = onSolvedCallback;

    const hasMovedRef = useRef(false);

    const [isLoading, setIsLoading] = useState(true);
    const [isSolved, setIsSolved] = useState(false);
    const [moveCount, setMoveCount] = useState(0);
    const [controls, setControls] = useState<readonly ControlButtonSpec[]>([]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return undefined;

        setIsLoading(true);
        setIsSolved(false);
        setMoveCount(0);
        hasMovedRef.current = false;

        const { puzzleEntry, variantId: safeVariant } = resolvePuzzleSelection(puzzleId, variantId);
        const { puzzle, scrambleMovesCount } = puzzleEntry.createPuzzle(safeVariant);
        scrambleCountRef.current = scrambleMovesCount;
        setControls(puzzle.getMoveControls());

        const manager = new SceneManager(container, {
            initialTheme: themeRef.current,
            autoSnap: autoSnapRef.current,
            speedRadPerSec: speedRef.current,
            onReady: () => setIsLoading(false),
            onSolved: () => {
                setIsSolved(true);
                onSolvedRef.current?.();
            },
            onHistoryChange: (nextCount) => {
                setMoveCount(nextCount);
                if (nextCount > 0 && !hasMovedRef.current) {
                    hasMovedRef.current = true;
                    onFirstMoveRef.current?.();
                }
            },
        });
        managerRef.current = manager;

        manager.loadPuzzle(puzzle, { scrambleMovesCount });

        return () => {
            manager.dispose();
            managerRef.current = null;
        };
    }, [containerRef, puzzleId, variantId]);

    useEffect(() => {
        managerRef.current?.applyTheme(resolvedTheme);
    }, [resolvedTheme]);

    useEffect(() => {
        managerRef.current?.setAutoSnap(autoSnap);
    }, [autoSnap]);

    useEffect(() => {
        managerRef.current?.setRotationSpeed(ROTATION_SPEED_RAD_PER_SEC[rotationSpeed]);
    }, [rotationSpeed]);

    const triggerViewMove = useCallback((moveType: ViewMoveType, isPrime = false) => {
        managerRef.current?.triggerViewMove(moveType, isPrime);
    }, []);

    const undo = useCallback(() => {
        managerRef.current?.undo();
    }, []);

    const resetAndScramble = useCallback(() => {
        hasMovedRef.current = false;
        setIsSolved(false);
        setMoveCount(0);
        managerRef.current?.resetAndScramble(scrambleCountRef.current);
    }, []);

    const resetOnly = useCallback(() => {
        hasMovedRef.current = false;
        setIsSolved(false);
        setMoveCount(0);
        managerRef.current?.resetOnly();
    }, []);

    return {
        isLoading,
        isSolved,
        moveCount,
        canUndo: moveCount > 0 && !isSolved,
        controls,
        triggerViewMove,
        undo,
        resetAndScramble,
        resetOnly,
    };
}
