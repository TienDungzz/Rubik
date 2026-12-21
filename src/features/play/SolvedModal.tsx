import { useEffect, useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { closeDialogAnimated } from '../../utils/dialog';

export interface SolvedModalProps {
    isOpen: boolean;
    formattedTime: string;
    moveCount: number;
    onPlayAgain: () => void;
    onBack: () => void;
}

export default function SolvedModal({
    isOpen,
    formattedTime,
    moveCount,
    onPlayAgain,
    onBack,
}: SolvedModalProps) {
    const { t } = useTranslation('play');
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
            className="app-dialog solved-dialog"
            aria-labelledby={titleId}
            onCancel={(e) => {
                // Keep victory modal open unless user selects Play Again or Back
                e.preventDefault();
            }}
        >
            <div className="solved-dialog__emblem" aria-hidden="true">
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                    <path d="M4 22h16" />
                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
            </div>

            <span className="solved-dialog__badge">{t('solved.badge')}</span>
            <h1 id={titleId} className="solved-dialog__title">
                {t('solved.title')}
            </h1>
            <p className="solved-dialog__subtitle">{t('solved.subtitle')}</p>

            <div className="solved-dialog__stats">
                <div className="solved-stat-card">
                    <span className="solved-stat-card__label">{t('hud.time')}</span>
                    <strong className="solved-stat-card__value">{formattedTime}</strong>
                </div>
                <div className="solved-stat-card">
                    <span className="solved-stat-card__label">{t('hud.moves')}</span>
                    <strong className="solved-stat-card__value">{moveCount}</strong>
                </div>
            </div>

            <div className="solved-dialog__actions">
                <button
                    type="button"
                    autoFocus
                    className="solved-dialog__btn solved-dialog__btn--primary"
                    onClick={onPlayAgain}
                >
                    {t('solved.playAgain')}
                </button>
                <button
                    type="button"
                    className="solved-dialog__btn solved-dialog__btn--secondary"
                    onClick={onBack}
                >
                    {t('solved.backHome')}
                </button>
            </div>
        </dialog>
    );
}
