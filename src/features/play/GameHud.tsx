import { useTranslation } from 'react-i18next';

export interface GameHudProps {
    formattedTime: string;
    moveCount: number;
    canUndo: boolean;
    onUndo: () => void;
    onScramble: () => void;
    onReset: () => void;
}

export default function GameHud({
    formattedTime,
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
            </div>
        </div>
    );
}
