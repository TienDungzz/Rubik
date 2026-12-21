import { useTranslation } from 'react-i18next';
import type { TimerStatus } from '../../hooks/useTimer';

export interface GameHudProps {
    formattedTime: string;
    timerStatus?: TimerStatus;
    moveCount: number;
    canUndo: boolean;
    onUndo: () => void;
    onScramble: () => void;
    onReset: () => void;
}

export default function GameHud({
    formattedTime,
    timerStatus = 'idle',
    moveCount,
    canUndo,
    onUndo,
    onScramble,
    onReset,
}: GameHudProps) {
    const { t } = useTranslation('play');

    return (
        <div className="game-hud" role="region" aria-label={t('hud.label')}>
            <div className="game-hud__stats">
                <div className="game-hud__stat">
                    <span
                        className={`game-hud__dot ${timerStatus === 'running' ? 'is-running' : ''}`}
                        aria-hidden="true"
                    />
                    <span className="game-hud__stat-label">{t('hud.time')}</span>
                    <span className="game-hud__stat-value">{formattedTime}</span>
                </div>
                <div className="game-hud__divider" aria-hidden="true" />
                <div className="game-hud__stat">
                    <span className="game-hud__stat-label">{t('hud.moves')}</span>
                    <span className="game-hud__stat-value">{moveCount}</span>
                </div>
            </div>

            <div className="game-hud__divider" aria-hidden="true" />

            <div className="game-hud__actions">
                <button
                    type="button"
                    className="hud-btn"
                    disabled={!canUndo}
                    onClick={onUndo}
                    aria-label={t('hud.undo')}
                    title={`${t('hud.undo')} (Ctrl+Z)`}
                >
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M9 14 4 9l5-5" />
                        <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11" />
                    </svg>
                    <span className="hud-btn__label">{t('hud.undo')}</span>
                </button>

                <button
                    type="button"
                    className="hud-btn"
                    onClick={onScramble}
                    aria-label={t('hud.scramble')}
                    title={t('hud.scramble')}
                >
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="m16 3 5 5-5 5" />
                        <path d="M4 20 21 3" />
                        <path d="m21 16 0 5-5 0" />
                        <path d="m15 15 6 6" />
                        <path d="M4 4l5 5" />
                    </svg>
                    <span className="hud-btn__label">{t('hud.scramble')}</span>
                </button>

                <button
                    type="button"
                    className="hud-btn"
                    onClick={onReset}
                    aria-label={t('hud.reset')}
                    title={t('hud.reset')}
                >
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                        <path d="M3 3v5h5" />
                    </svg>
                    <span className="hud-btn__label">{t('hud.reset')}</span>
                </button>
            </div>
        </div>
    );
}
