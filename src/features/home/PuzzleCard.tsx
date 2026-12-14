import { useTranslation } from 'react-i18next';
import type { PuzzleRegistryEntry } from '../../config/puzzleRegistry';

export interface PuzzleCardProps {
    entry: PuzzleRegistryEntry;
    isSelected: boolean;
    selectedVariantId: string | null;
    onSelectVariant: (puzzleId: string, variantId: string) => void;
}

function PuzzleIcon({ puzzleId }: { puzzleId: string }) {
    switch (puzzleId) {
        case 'pyraminx':
            return (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="12 3 21 19 3 19" />
                    <line x1="7.5" y1="11" x2="16.5" y2="11" />
                    <line x1="12" y1="19" x2="9.75" y2="15" />
                    <line x1="12" y1="19" x2="14.25" y2="15" />
                </svg>
            );
        case 'skewb':
            return (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <polygon points="12 4 20 12 12 20 4 12" />
                </svg>
            );
        case 'megaminx':
            return (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="12 2 21 8.5 17.5 19.5 6.5 19.5 3 8.5" />
                    <polygon points="12 6.5 16.5 10 14.8 15.5 9.2 15.5 7.5 10" />
                </svg>
            );
        case 'mirror':
            return (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="6" height="9" rx="1" />
                    <rect x="11" y="3" width="10" height="6" rx="1" />
                    <rect x="3" y="15" width="9" height="6" rx="1" />
                    <rect x="14" y="11" width="7" height="10" rx="1" />
                </svg>
            );
        default:
            return (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                    <line x1="15" y1="3" x2="15" y2="21" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="3" y1="15" x2="21" y2="15" />
                </svg>
            );
    }
}

export default function PuzzleCard({
    entry,
    isSelected,
    selectedVariantId,
    onSelectVariant,
}: PuzzleCardProps) {
    const { t } = useTranslation('puzzles');

    return (
        <article
            className={`puzzle-card ${isSelected ? 'is-selected' : ''}`}
            onClick={() => {
                if (!isSelected) {
                    onSelectVariant(entry.id, entry.defaultVariant);
                }
            }}
        >
            <div className="puzzle-card__header">
                <div className="puzzle-card__icon">
                    <PuzzleIcon puzzleId={entry.id} />
                </div>
                <div>
                    <h3 className="puzzle-card__title">{t(entry.nameKey)}</h3>
                    <p className="puzzle-card__summary">{t(entry.summaryKey)}</p>
                </div>
            </div>

            <div className="puzzle-card__variants">
                {entry.variants.map((variant) => {
                    const active = isSelected && selectedVariantId === variant.id;
                    return (
                        <button
                            key={variant.id}
                            type="button"
                            className={`variant-chip ${active ? 'is-active' : ''}`}
                            disabled={!variant.enabled}
                            aria-pressed={active}
                            onClick={(e) => {
                                e.stopPropagation();
                                onSelectVariant(entry.id, variant.id);
                            }}
                        >
                            <strong>{t(variant.labelKey)}</strong>
                            <span>{t(variant.descKey)}</span>
                        </button>
                    );
                })}
            </div>
        </article>
    );
}
