import type { ViewMoveType } from '../../engine/types';

interface ControlButton {
    label: string;
    move: ViewMoveType;
    prime: boolean;
}

const CONTROL_BUTTONS: readonly ControlButton[] = [
    { label: 'U', move: 'u', prime: false },
    { label: "U'", move: 'u', prime: true },
    { label: 'D', move: 'd', prime: false },
    { label: "D'", move: 'd', prime: true },
    { label: 'L', move: 'l', prime: false },
    { label: "L'", move: 'l', prime: true },
    { label: 'R', move: 'r', prime: false },
    { label: "R'", move: 'r', prime: true },
];

export interface MoveControlsProps {
    onMove: (move: ViewMoveType, isPrime: boolean) => void;
}

export default function MoveControls({ onMove }: MoveControlsProps) {
    return (
        <div id="ui-container">
            <div className="instruction">Drag to rotate the cube. Use buttons or R,L,U,D keys.</div>
            <div id="controls">
                {CONTROL_BUTTONS.map((btn) => (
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
