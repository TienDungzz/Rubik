import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { resolvePuzzleSelection } from '../../config/puzzleRegistry';
import { SceneManager } from '../../engine/core/SceneManager';
import { useTheme } from '../../hooks/useTheme';

export interface HomeHeroPreviewProps {
    puzzleId: string;
    variantId: string;
}

export default function HomeHeroPreview({ puzzleId, variantId }: HomeHeroPreviewProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const managerRef = useRef<SceneManager | null>(null);
    const { resolvedTheme } = useTheme();
    const themeRef = useRef(resolvedTheme);
    themeRef.current = resolvedTheme;
    const { t } = useTranslation('home');

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return undefined;

        const manager = new SceneManager(container, {
            initialTheme: themeRef.current,
            previewMode: true,
            autoRotate: true,
            transparentBackground: true,
        });
        managerRef.current = manager;

        const resizeObserver =
            typeof ResizeObserver !== 'undefined'
                ? new ResizeObserver(() => manager.resize())
                : null;
        resizeObserver?.observe(container);

        return () => {
            resizeObserver?.disconnect();
            manager.dispose();
            managerRef.current = null;
        };
    }, []);

    useEffect(() => {
        const manager = managerRef.current;
        if (!manager) return;

        const { puzzleEntry, variantId: safeVariant } = resolvePuzzleSelection(puzzleId, variantId);
        const { puzzle } = puzzleEntry.createPuzzle(safeVariant);
        manager.loadPuzzle(puzzle, { scrambleMovesCount: 0 });
    }, [puzzleId, variantId]);

    useEffect(() => {
        managerRef.current?.applyTheme(resolvedTheme);
    }, [resolvedTheme]);

    return (
        <div className="preview-stage">
            <div className="preview-stage__badge">
                <span className="preview-stage__dot" aria-hidden="true" />
                <span>{t('preview.liveBadge')}</span>
            </div>

            <div
                ref={containerRef}
                className="preview-stage__canvas"
                aria-label={t('preview.aria')}
            />

            <div className="preview-stage__hint">
                <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
                    <path d="M3 21v-5h5" />
                    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
                    <path d="M21 3v5h-5" />
                </svg>
                <span>{t('preview.dragHint')}</span>
            </div>
        </div>
    );
}
