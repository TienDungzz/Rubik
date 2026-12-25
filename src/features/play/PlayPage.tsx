import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PuzzleIcon from '../../components/common/PuzzleIcon';
import TopBar from '../../components/layout/TopBar';
import { KEYBOARD_MOVE_MAP } from '../../config/constants';
import { resolvePuzzleSelection } from '../../config/puzzleRegistry';
import { getGuideSlugForSelection } from '../../data/guides';
import QuickGuideDrawer from '../guides/QuickGuideDrawer';
import { usePuzzleEngine } from '../../hooks/usePuzzleEngine';
import { useSettings } from '../../hooks/useSettings';
import { useTheme } from '../../hooks/useTheme';
import { useTimer } from '../../hooks/useTimer';
import GameHud from './GameHud';
import MoveControls from './MoveControls';
import SolvedModal from './SolvedModal';

interface PlayLocationState {
    size?: number;
}

export default function PlayPage() {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { resolvedTheme } = useTheme();
    const { autoSnap, rotationSpeed } = useSettings();
    const { t } = useTranslation(['common', 'puzzles', 'guides']);

    const timer = useTimer();
    const [isQuickGuideOpen, setIsQuickGuideOpen] = useState(false);

    const state = location.state as PlayLocationState | null;
    const rawPuzzleId = searchParams.get('puzzle') || 'cube';
    const rawVariantId = searchParams.get('size') || String(state?.size || 3);
    const { puzzleEntry, variantId } = resolvePuzzleSelection(rawPuzzleId, rawVariantId);
    const activeVariant =
        puzzleEntry.variants.find((v) => v.id === variantId) ?? puzzleEntry.variants[0];

    const {
        isLoading,
        isSolved,
        moveCount,
        canUndo,
        controls,
        triggerViewMove,
        undo,
        resetAndScramble,
        resetOnly,
    } = usePuzzleEngine(mountRef, puzzleEntry.id, variantId, {
        resolvedTheme,
        autoSnap,
        rotationSpeed,
        onFirstMove: timer.start,
        onSolvedCallback: timer.stop,
    });

    const handleScramble = useCallback(() => {
        timer.reset();
        resetAndScramble();
    }, [timer, resetAndScramble]);

    const handleReset = useCallback(() => {
        timer.reset();
        resetOnly();
    }, [timer, resetOnly]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (isSolved || document.querySelector('dialog[open]')) {
                return;
            }
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
                e.preventDefault();
                undo();
                return;
            }
            if (e.ctrlKey || e.metaKey || e.altKey) {
                return;
            }
            const moveType = KEYBOARD_MOVE_MAP[e.key.toLowerCase()];
            if (moveType) {
                triggerViewMove(moveType, e.shiftKey);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isSolved, triggerViewMove, undo]);

    return (
        <div className="play-page">
            <div ref={mountRef} className="play-page__canvas" />
            <div className="play-page__vignette" aria-hidden="true" />

            <TopBar
                showGameplaySettings
                leftSlot={
                    <>
                        <button
                            type="button"
                            className="nav-pill-btn"
                            onClick={() => navigate('/')}
                        >
                            <svg
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="m15 18-6-6 6-6" />
                            </svg>
                            <span>{t('common:nav.back')}</span>
                        </button>

                        <div className="active-puzzle-pill">
                            <PuzzleIcon puzzleId={puzzleEntry.id} size={14} />
                            <span className="active-puzzle-pill__name">
                                {t(`puzzles:${puzzleEntry.nameKey}`)}
                            </span>
                            <span className="active-puzzle-pill__variant">
                                {t(`puzzles:${activeVariant.labelKey}`)}
                            </span>
                        </div>
                    </>
                }
                centerSlot={
                    !isLoading ? (
                        <GameHud
                            formattedTime={timer.formattedTime}
                            timerStatus={timer.status}
                            moveCount={moveCount}
                            canUndo={canUndo}
                            onUndo={undo}
                            onScramble={handleScramble}
                            onReset={handleReset}
                        />
                    ) : null
                }
                rightSlot={
                    <button
                        type="button"
                        className="nav-pill-btn"
                        onClick={() => setIsQuickGuideOpen(true)}
                        title={t('guides:nav.viewGuide')}
                    >
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                        </svg>
                        <span className="nav-pill-btn__hide-sm">{t('guides:nav.guides')}</span>
                    </button>
                }
            />

            {isLoading && (
                <div id="loading" className="loading-overlay" role="status">
                    <span className="loading-overlay__cube" aria-hidden="true" />
                    <span className="loading-overlay__label">{t('common:status.loading')}</span>
                </div>
            )}

            {!isLoading && !isSolved && (
                <MoveControls controls={controls} onMove={triggerViewMove} />
            )}

            <SolvedModal
                isOpen={isSolved}
                formattedTime={timer.formattedTime}
                moveCount={moveCount}
                onPlayAgain={handleScramble}
                onBack={() => navigate('/')}
            />

            <QuickGuideDrawer
                isOpen={isQuickGuideOpen}
                guideSlug={getGuideSlugForSelection(puzzleEntry.id, variantId)}
                onClose={() => setIsQuickGuideOpen(false)}
            />
        </div>
    );
}
