import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import TopBar from '../../components/layout/TopBar';
import { KEYBOARD_MOVE_MAP } from '../../config/constants';
import { usePuzzleEngine } from '../../hooks/usePuzzleEngine';
import { useTheme } from '../../hooks/useTheme';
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
    const { t } = useTranslation('common');

    const state = location.state as PlayLocationState | null;
    const puzzleId = searchParams.get('puzzle') || 'cube';
    const variantId = searchParams.get('size') || String(state?.size || 3);

    const { isLoading, isSolved, triggerViewMove, resetAndScramble } = usePuzzleEngine(
        mountRef,
        puzzleId,
        variantId,
        resolvedTheme
    );

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const moveType = KEYBOARD_MOVE_MAP[e.key.toLowerCase()];
            if (moveType) {
                triggerViewMove(moveType, e.shiftKey);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [triggerViewMove]);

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

            {isLoading && <div id="loading">{t('status.loading')}</div>}

            {!isLoading && !isSolved && <MoveControls onMove={triggerViewMove} />}

            {isSolved && (
                <SolvedModal onPlayAgain={resetAndScramble} onBack={() => navigate('/')} />
            )}
        </div>
    );
}
