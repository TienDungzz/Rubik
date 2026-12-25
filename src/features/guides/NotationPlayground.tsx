import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { pickLocalized, type NotationItem } from '../../data/guides';
import type { NotationPuzzleKind } from '../../engine/notation';
import AlgorithmPlayer3D from './AlgorithmPlayer3D';

export interface NotationPlaygroundProps {
    puzzleId: NotationPuzzleKind;
    defaultVariantId: string;
    items: readonly NotationItem[];
}

export default function NotationPlayground({
    puzzleId,
    defaultVariantId,
    items,
}: NotationPlaygroundProps) {
    const { i18n, t } = useTranslation('guides');
    const lang = i18n.resolvedLanguage ?? i18n.language ?? 'en';
    const [selectedIdx, setSelectedIdx] = useState(0);

    const activeItem = items[selectedIdx] ?? items[0];
    if (!activeItem) return null;

    return (
        <div className="notation-playground">
            <div className="notation-playground__player">
                <AlgorithmPlayer3D
                    key={`${puzzleId}-${activeItem.symbol}`}
                    puzzleId={puzzleId}
                    variantId={activeItem.variantId ?? defaultVariantId}
                    algorithm={activeItem.demoAlg}
                    startFromSolved
                    maskPreset="full"
                    orientation="yellow-up"
                    title={`${activeItem.symbol} — ${pickLocalized(activeItem.title, lang)}`}
                    lazy={false}
                />
            </div>

            <div className="notation-playground__panel">
                <p className="notation-playground__hint">{t('detail.notationHint')}</p>

                <div
                    className="notation-playground__chips"
                    role="radiogroup"
                    aria-label={t('detail.notationHeading')}
                >
                    {items.map((item, idx) => {
                        const active = idx === selectedIdx;
                        return (
                            <button
                                key={item.symbol}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                className={`notation-chip ${active ? 'is-active' : ''}`}
                                onClick={() => setSelectedIdx(idx)}
                            >
                                {item.symbol}
                            </button>
                        );
                    })}
                </div>

                <div className="notation-detail-card">
                    <span className="notation-detail-card__symbol">{activeItem.symbol}</span>
                    <div>
                        <h3 className="notation-detail-card__title">
                            {pickLocalized(activeItem.title, lang)}
                        </h3>
                        <p className="notation-detail-card__desc">
                            {pickLocalized(activeItem.desc, lang)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
