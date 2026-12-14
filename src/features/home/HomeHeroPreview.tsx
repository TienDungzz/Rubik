import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { resolvePuzzleSelection } from '../../config/puzzleRegistry';
import { SceneManager } from '../../engine/core/SceneManager';
import { useTheme } from '../../hooks/useTheme';

export interface HomeHeroPreviewProps {
    puzzleId: string;
    variantId: string;
    pieceCount: number;
    turnAngleDeg: number;
}

export default function HomeHeroPreview({
    puzzleId,
    variantId,
    pieceCount,
    turnAngleDeg,
}: HomeHeroPreviewProps) {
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
            <div className="preview-stage__glow" aria-hidden="true" />
            <div
                ref={containerRef}
                className="preview-stage__canvas"
                aria-label={t('preview.aria')}
            />
            <div className="preview-stage__pedestal" aria-hidden="true" />
            <div className="preview-stage__footer">
                <span className="preview-stage__specs">
                    {t('preview.specs', { pieces: pieceCount, angle: turnAngleDeg })}
                </span>
                <span className="preview-stage__hint">{t('preview.dragHint')}</span>
            </div>
        </div>
    );
}
