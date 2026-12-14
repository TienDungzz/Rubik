import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { RotationSpeedPreset } from '../../config/constants';
import { useSettings } from '../../hooks/useSettings';
import LanguageSwitcher from '../common/LanguageSwitcher';
import ThemeToggle from '../common/ThemeToggle';

export interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    showGameplaySettings?: boolean;
}

const SPEED_OPTIONS: readonly RotationSpeedPreset[] = ['slow', 'normal', 'fast'];

export default function SettingsModal({
    isOpen,
    onClose,
    showGameplaySettings = false,
}: SettingsModalProps) {
    const { t } = useTranslation(['play', 'common']);
    const { autoSnap, rotationSpeed, setAutoSnap, setRotationSpeed } = useSettings();

    useEffect(() => {
        if (!isOpen) return undefined;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div
                className="settings-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="settings-modal-title"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="settings-modal__header">
                    <h2 id="settings-modal-title" className="settings-modal__title">
                        {t('play:settings.title')}
                    </h2>
                    <button
                        type="button"
                        className="hud-btn hud-btn--icon"
                        onClick={onClose}
                        aria-label={t('play:settings.close')}
                    >
                        &times;
                    </button>
                </div>

                <div className="settings-modal__row settings-modal__row--stack">
                    <div className="settings-modal__label">{t('common:theme.label')}</div>
                    <ThemeToggle />
                </div>

                <div className="settings-modal__row settings-modal__row--stack">
                    <div className="settings-modal__label">{t('common:language.label')}</div>
                    <LanguageSwitcher />
                </div>

                {showGameplaySettings && (
                    <>
                        <div className="settings-modal__row">
                            <div>
                                <div className="settings-modal__label">
                                    {t('play:settings.autoSnap')}
                                </div>
                                <div className="settings-modal__desc">
                                    {t('play:settings.autoSnapDesc')}
                                </div>
                            </div>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={autoSnap}
                                className={`switch-btn ${autoSnap ? 'is-on' : ''}`}
                                onClick={() => setAutoSnap(!autoSnap)}
                            >
                                <span className="switch-btn__thumb" />
                            </button>
                        </div>

                        <div className="settings-modal__row settings-modal__row--stack">
                            <div className="settings-modal__label">
                                {t('play:settings.rotationSpeed')}
                            </div>
                            <div
                                className="speed-options"
                                role="group"
                                aria-label={t('play:settings.rotationSpeed')}
                            >
                                {SPEED_OPTIONS.map((preset) => (
                                    <button
                                        key={preset}
                                        type="button"
                                        className="speed-options__btn"
                                        aria-pressed={rotationSpeed === preset}
                                        onClick={() => setRotationSpeed(preset)}
                                    >
                                        {t(`play:settings.speeds.${preset}`)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
