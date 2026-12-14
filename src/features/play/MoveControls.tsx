import { useTranslation } from 'react-i18next';
import type { ControlButtonSpec, ViewMoveType } from '../../engine/types';

export interface MoveControlsProps {
    controls: readonly ControlButtonSpec[];
    onMove: (move: ViewMoveType, isPrime: boolean) => void;
}

export default function MoveControls({ controls, onMove }: MoveControlsProps) {
    const { t } = useTranslation('play');

    return (
        <div id="ui-container">
            <div className="instruction">{t('instruction')}</div>
            <div id="controls" className={controls.length > 8 ? 'controls--wide' : ''}>
                {controls.map((btn) => (
                    <button
                        key={btn.label}
                        className="btn"
                        type="button"
                        onClick={() => onMove(btn.move, btn.prime)}
                    >
                        {btn.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
