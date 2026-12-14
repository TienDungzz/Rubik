export interface SolvedModalProps {
    onPlayAgain: () => void;
    onBack: () => void;
}

export default function SolvedModal({ onPlayAgain, onBack }: SolvedModalProps) {
    return (
        <div className="solved-modal">
            <h2 className="solved-modal__title">Congratulations!</h2>
            <p className="solved-modal__subtitle">You have solved the cube!</p>
            <div className="solved-modal__actions">
                <button
                    type="button"
                    className="solved-modal__btn solved-modal__btn--primary"
                    onClick={onPlayAgain}
                >
                    Play Again
                </button>
                <button
                    type="button"
                    className="solved-modal__btn solved-modal__btn--secondary"
                    onClick={onBack}
                >
                    Back
                </button>
            </div>
        </div>
    );
}
