import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ControlButtonSpec, ViewMoveType } from '../../engine/types';

export interface MoveControlsProps {
    controls: readonly ControlButtonSpec[];
    onMove: (move: ViewMoveType, isPrime: boolean) => void;
}

interface ControlPair {
    key: string;
    cw: ControlButtonSpec;
    ccw?: ControlButtonSpec;
}

function groupControlPairs(controls: readonly ControlButtonSpec[]): ControlPair[] {
    const pairs: ControlPair[] = [];
    let i = 0;
    while (i < controls.length) {
        const current = controls[i];
        const next = controls[i + 1];
        if (next && next.move === current.move && !current.prime && next.prime) {
            pairs.push({
                key: `${current.move}-pair`,
                cw: current,
                ccw: next,
            });
            i += 2;
        } else {
            pairs.push({
                key: current.label,
                cw: current,
            });
            i += 1;
        }
    }
    return pairs;
}

export default function MoveControls({ controls, onMove }: MoveControlsProps) {
    const { t } = useTranslation('play');
    const [isExpanded, setIsExpanded] = useState(true);
    const pairs = useMemo(() => groupControlPairs(controls), [controls]);

    return (
        <div
            id="ui-container"
            className={`control-dock ${!isExpanded ? 'control-dock--collapsed' : ''}`}
        >
            <div className="control-dock__bar">
                <div className="control-dock__hint">
                    <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                        <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
                        <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
                        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                    </svg>
                    <span>{t('dock.hint')}</span>
                    <span className="control-dock__kbd">{t('dock.keysHint')}</span>
                </div>

                <button
                    type="button"
                    className="control-dock__toggle"
                    aria-expanded={isExpanded}
                    onClick={() => setIsExpanded((prev) => !prev)}
                >
                    <span>{isExpanded ? t('dock.hideKeypad') : t('dock.showKeypad')}</span>
                    <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="control-dock__chevron"
                    >
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </button>
            </div>

            {isExpanded && (
                <div
                    id="controls"
                    className={`control-dock__keypad ${
                        pairs.length > 4 ? 'control-dock__keypad--six' : 'control-dock__keypad--four'
                    }`}
                    role="group"
                    aria-label={t('dock.groupLabel')}
                >
                    {pairs.map((pair) => (
                        <div key={pair.key} className="move-capsule">
                            <button
                                type="button"
                                className="move-capsule__btn"
                                onClick={() => onMove(pair.cw.move, pair.cw.prime)}
                                title={`${pair.cw.label} (${pair.cw.move.toUpperCase()})`}
                            >
                                <span>{pair.cw.label}</span>
                                <span className="move-capsule__dir" aria-hidden="true">
                                    ↻
                                </span>
                            </button>
                            {pair.ccw && (
                                <button
                                    type="button"
                                    className="move-capsule__btn move-capsule__btn--prime"
                                    onClick={() => onMove(pair.ccw!.move, pair.ccw!.prime)}
                                    title={`${pair.ccw.label} (Shift+${pair.ccw.move.toUpperCase()})`}
                                >
                                    <span>{pair.ccw.label}</span>
                                    <span className="move-capsule__dir" aria-hidden="true">
                                        ↺
                                    </span>
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
