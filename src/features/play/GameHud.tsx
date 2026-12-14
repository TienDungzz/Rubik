import { useTranslation } from 'react-i18next';

export interface GameHudProps {
    formattedTime: string;
    moveCount: number;
    canUndo: boolean;
    onUndo: () => void;
    onScramble: () => void;
    onReset: () => void;
    onOpenSettings: () => void;
}

export default function GameHud({
    formattedTime,
    moveCount,
    canUndo,
    onUndo,
    onScramble,
    onReset,
    onOpenSettings,
}: GameHudProps) {
    const { t } = useTranslation('play');

    return (
        <div className="game-hud" role="region" aria-label={t('hud.label')}>
            <div className="game-hud__stats">
                <div className="game-hud__stat">
                    <span className="game-hud__stat-label">{t('hud.time')}</span>
                    <span className="game-hud__stat-value">{formattedTime}</span>
                </div>
                <div className="game-hud__divider" aria-hidden="true" />
                <div className="game-hud__stat">
                    <span className="game-hud__stat-label">{t('hud.moves')}</span>
                    <span className="game-hud__stat-value">{moveCount}</span>
                </div>
            </div>

            <div className="game-hud__actions">
                <button
                    type="button"
                    className="hud-btn"
                    disabled={!canUndo}
                    onClick={onUndo}
                    title={t('hud.undo')}
                >
                    {t('hud.undo')}
                </button>
                <button
                    type="button"
                    className="hud-btn"
                    onClick={onScramble}
                    title={t('hud.scramble')}
                >
                    {t('hud.scramble')}
                </button>
                <button
                    type="button"
                    className="hud-btn"
                    onClick={onReset}
                    title={t('hud.reset')}
                >
                    {t('hud.reset')}
                </button>
                <button
                    type="button"
                    className="hud-btn hud-btn--icon"
                    onClick={onOpenSettings}
                    aria-label={t('settings.title')}
                    title={t('settings.title')}
                >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
