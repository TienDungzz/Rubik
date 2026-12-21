import { useEffect, useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { RotationSpeedPreset } from '../../config/constants';
import { useSettings } from '../../hooks/useSettings';
import { closeDialogAnimated, isBackdropClick } from '../../utils/dialog';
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
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            dialog.removeAttribute('data-closing');
            if (!dialog.open) {
                dialog.showModal();
            }
        } else if (dialog.open) {
            void closeDialogAnimated(dialog);
        }
    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            className="app-dialog settings-dialog"
            aria-labelledby={titleId}
            {...({ closedby: 'any' } as Record<string, string>)}
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            onClose={() => {
                if (dialogRef.current) {
                    dialogRef.current.returnValue = '';
                }
                if (isOpen) {
                    onClose();
                }
            }}
            onClick={(e) => {
                const dialog = dialogRef.current;
                if (dialog && isBackdropClick(e.nativeEvent, dialog)) {
                    onClose();
                }
            }}
        >
            <div className="settings-dialog__header">
                <div className="settings-dialog__heading-group">
                    <span className="settings-dialog__icon" aria-hidden="true">
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                        </svg>
                    </span>
                    <h1 id={titleId} className="settings-dialog__title">
                        {t('play:settings.title')}
                    </h1>
                </div>

                <button
                    type="button"
                    className="dialog-close-btn"
                    onClick={onClose}
                    aria-label={t('play:settings.close')}
                    title={t('play:settings.close')}
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                    </svg>
                </button>
            </div>

            <div className="settings-dialog__body">
                <div className="settings-dialog__section">
                    <div className="settings-dialog__label">{t('common:theme.label')}</div>
                    <ThemeToggle />
                </div>

                <div className="settings-dialog__section">
                    <div className="settings-dialog__label">{t('common:language.label')}</div>
                    <LanguageSwitcher />
                </div>

                {showGameplaySettings && (
                    <>
                        <div className="settings-dialog__row">
                            <div className="settings-dialog__label-wrap">
                                <div className="settings-dialog__label">
                                    {t('play:settings.autoSnap')}
                                </div>
                                <div className="settings-dialog__desc">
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

                        <div className="settings-dialog__section">
                            <div className="settings-dialog__label">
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
        </dialog>
    );
}
