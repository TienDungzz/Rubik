import { useEffect, useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { pickLocalized, type AlgorithmCase } from '../../data/guides';
import type { NotationPuzzleKind } from '../../engine/notation';
import { closeDialogAnimated, isBackdropClick } from '../../utils/dialog';
import AlgorithmPlayer3D from './AlgorithmPlayer3D';

export interface AlgorithmPreviewDialogProps {
    activeCase: AlgorithmCase | null;
    puzzleId: NotationPuzzleKind;
    defaultVariantId: string;
    isLearned?: boolean;
    onToggleLearned?: (caseId: string) => void;
    onClose: () => void;
}

export default function AlgorithmPreviewDialog({
    activeCase,
    puzzleId,
    defaultVariantId,
    isLearned = false,
    onToggleLearned,
    onClose,
}: AlgorithmPreviewDialogProps) {
    const { i18n, t } = useTranslation('guides');
    const lang = i18n.resolvedLanguage ?? i18n.language ?? 'en';
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const titleId = useId();
    const isOpen = activeCase !== null;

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
            className="app-dialog alg-preview-dialog"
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
            {activeCase && (
                <>
                    <div className="alg-preview-dialog__header">
                        <div className="alg-preview-dialog__heading">
                            {activeCase.code && (
                                <span className="alg-preview-dialog__code">{activeCase.code}</span>
                            )}
                            <h1 id={titleId} className="alg-preview-dialog__title">
                                {pickLocalized(activeCase.name, lang)}
                            </h1>
                        </div>

                        <button
                            type="button"
                            className="dialog-close-btn"
                            onClick={onClose}
                            aria-label={t('detail.closeModal')}
                            title={t('detail.closeModal')}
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

                    <div className="alg-preview-dialog__body">
                        <AlgorithmPlayer3D
                            key={activeCase.id}
                            puzzleId={puzzleId}
                            variantId={activeCase.variantId ?? defaultVariantId}
                            algorithm={activeCase.algorithm}
                            setupAlgorithm={activeCase.setupAlgorithm}
                            startFromSolved={activeCase.startFromSolved}
                            maskPreset={activeCase.maskPreset}
                            orientation={activeCase.orientation ?? 'yellow-up'}
                            showBackHints={activeCase.showBackHints}
                            lazy={false}
                        />

                        {activeCase.recognition && (
                            <div className="alg-preview-dialog__recognition">
                                <span className="alg-preview-dialog__rec-label">
                                    {t('detail.recognitionLabel')}:
                                </span>{' '}
                                {pickLocalized(activeCase.recognition, lang)}
                            </div>
                        )}

                        {onToggleLearned && (
                            <button
                                type="button"
                                className={`learned-pill-btn learned-pill-btn--wide ${
                                    isLearned ? 'is-learned' : ''
                                }`}
                                aria-pressed={isLearned}
                                onClick={() => onToggleLearned(activeCase.id)}
                            >
                                {isLearned ? '✓ ' : ''}
                                {isLearned ? t('progress.learned') : t('progress.markLearned')}
                            </button>
                        )}
                    </div>
                </>
            )}
        </dialog>
    );
}
