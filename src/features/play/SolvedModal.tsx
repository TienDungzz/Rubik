import { useTranslation } from 'react-i18next';

export interface SolvedModalProps {
    onPlayAgain: () => void;
    onBack: () => void;
}

export default function SolvedModal({ onPlayAgain, onBack }: SolvedModalProps) {
    const { t } = useTranslation('play');

    return (
        <div className="solved-modal">
            <h2 className="solved-modal__title">{t('solved.title')}</h2>
            <p className="solved-modal__subtitle">{t('solved.subtitle')}</p>
            <div className="solved-modal__actions">
                <button
                    type="button"
                    className="solved-modal__btn solved-modal__btn--primary"
                    onClick={onPlayAgain}
                >
                    {t('solved.playAgain')}
                </button>
                <button
                    type="button"
                    className="solved-modal__btn solved-modal__btn--secondary"
                    onClick={onBack}
                >
                    {t('solved.backHome')}
                </button>
            </div>
        </div>
    );
}
