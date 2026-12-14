import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import TopBar from '../../components/layout/TopBar';
import SettingsModal from '../../components/settings/SettingsModal';
import { KEYBOARD_MOVE_MAP } from '../../config/constants';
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
    const { t } = useTranslation('common');
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    const timer = useTimer();

    const state = location.state as PlayLocationState | null;
    const puzzleId = searchParams.get('puzzle') || 'cube';
    const variantId = searchParams.get('size') || String(state?.size || 3);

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
    } = usePuzzleEngine(mountRef, puzzleId, variantId, {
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
            if (isSettingsOpen) return;
            const moveType = KEYBOARD_MOVE_MAP[e.key.toLowerCase()];
            if (moveType) {
                triggerViewMove(moveType, e.shiftKey);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [triggerViewMove, isSettingsOpen]);

    return (
        <div style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative' }}>
            <div ref={mountRef} style={{ width: '100%', height: '100%', display: 'block' }} />

            <TopBar
                leftSlot={
                    <button type="button" className="back-btn" onClick={() => navigate('/')}>
                        &larr; {t('nav.back')}
                    </button>
                }
            />

            {!isLoading && (
                <GameHud
                    formattedTime={timer.formattedTime}
                    moveCount={moveCount}
                    canUndo={canUndo}
                    onUndo={undo}
                    onScramble={handleScramble}
                    onReset={handleReset}
                    onOpenSettings={() => setIsSettingsOpen(true)}
                />
            )}

            {isLoading && <div id="loading">{t('status.loading')}</div>}

            {!isLoading && !isSolved && (
                <MoveControls controls={controls} onMove={triggerViewMove} />
            )}

            {isSolved && (
                <SolvedModal
                    formattedTime={timer.formattedTime}
                    moveCount={moveCount}
                    onPlayAgain={handleScramble}
                    onBack={() => navigate('/')}
                />
            )}

            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </div>
    );
}
