import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { RotationSpeedPreset } from '../../config/constants';
import { useSettings } from '../../hooks/useSettings';

export interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const SPEED_OPTIONS: readonly RotationSpeedPreset[] = ['slow', 'normal', 'fast'];

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
    const { t } = useTranslation('play');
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
                        {t('settings.title')}
                    </h2>
                    <button
                        type="button"
                        className="hud-btn hud-btn--icon"
                        onClick={onClose}
                        aria-label={t('settings.close')}
                    >
                        &times;
                    </button>
                </div>

                <div className="settings-modal__row">
                    <div>
                        <div className="settings-modal__label">{t('settings.autoSnap')}</div>
                        <div className="settings-modal__desc">{t('settings.autoSnapDesc')}</div>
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
                    <div className="settings-modal__label">{t('settings.rotationSpeed')}</div>
                    <div className="speed-options" role="group" aria-label={t('settings.rotationSpeed')}>
                        {SPEED_OPTIONS.map((preset) => (
                            <button
                                key={preset}
                                type="button"
                                className="speed-options__btn"
                                aria-pressed={rotationSpeed === preset}
                                onClick={() => setRotationSpeed(preset)}
                            >
                                {t(`settings.speeds.${preset}`)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
