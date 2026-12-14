import { type RefObject, useCallback, useEffect, useRef, useState } from 'react';
import type { ResolvedTheme } from '../config/themes';
import { SceneManager } from '../engine/core/SceneManager';
import type { ViewMoveType } from '../engine/types';
import { resolvePuzzleSelection } from '../config/puzzleRegistry';

export interface UsePuzzleEngineResult {
    isLoading: boolean;
    isSolved: boolean;
    triggerViewMove: (moveType: ViewMoveType, isPrime?: boolean) => void;
    resetAndScramble: () => void;
}

/**
 * Connects a Three.js SceneManager instance to a React container ref safely under StrictMode.
 * Theme updates are applied in-place without resetting the active puzzle state.
 */
export function usePuzzleEngine(
    containerRef: RefObject<HTMLDivElement | null>,
    puzzleId: string,
    variantId: string,
    resolvedTheme: ResolvedTheme = 'dark'
): UsePuzzleEngineResult {
    const managerRef = useRef<SceneManager | null>(null);
    const scrambleCountRef = useRef<number>(30);
    const themeRef = useRef<ResolvedTheme>(resolvedTheme);
    themeRef.current = resolvedTheme;

    const [isLoading, setIsLoading] = useState(true);
    const [isSolved, setIsSolved] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return undefined;

        setIsLoading(true);
        setIsSolved(false);

        const { puzzleEntry, variantId: safeVariant } = resolvePuzzleSelection(puzzleId, variantId);
        const { puzzle, scrambleMovesCount } = puzzleEntry.createPuzzle(safeVariant);
        scrambleCountRef.current = scrambleMovesCount;

        const manager = new SceneManager(container, {
            initialTheme: themeRef.current,
            onReady: () => setIsLoading(false),
            onSolved: () => setIsSolved(true),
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

    const triggerViewMove = useCallback((moveType: ViewMoveType, isPrime = false) => {
        managerRef.current?.triggerViewMove(moveType, isPrime);
    }, []);

    const resetAndScramble = useCallback(() => {
        setIsSolved(false);
        managerRef.current?.resetAndScramble(scrambleCountRef.current);
    }, []);

    return {
        isLoading,
        isSolved,
        triggerViewMove,
        resetAndScramble,
    };
}
