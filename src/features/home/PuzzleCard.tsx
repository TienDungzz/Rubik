import { useTranslation } from 'react-i18next';
import type { PuzzleRegistryEntry } from '../../config/puzzleRegistry';
import PuzzleIllustration from './PuzzleIllustration';

export interface PuzzleCardProps {
    entry: PuzzleRegistryEntry;
    isSelected: boolean;
    selectedVariantId: string | null;
    onSelectVariant: (puzzleId: string, variantId: string) => void;
}

export default function PuzzleCard({
    entry,
    isSelected,
    selectedVariantId,
    onSelectVariant,
}: PuzzleCardProps) {
    const { t } = useTranslation(['puzzles', 'home']);

    return (
        <article
            className={`puzzle-card ${isSelected ? 'is-selected' : ''}`}
            onClick={() => {
                if (!isSelected) {
                    onSelectVariant(entry.id, entry.defaultVariant);
                }
            }}
        >
            <div className="puzzle-card__visual">
                <PuzzleIllustration puzzleId={entry.id} />
                <span className="puzzle-card__badge">
                    {t(`home:categories.${entry.category}`)}
                </span>
            </div>

            <div className="puzzle-card__body">
                <h3 className="puzzle-card__title">{t(`puzzles:${entry.nameKey}`)}</h3>
                <p className="puzzle-card__summary">{t(`puzzles:${entry.summaryKey}`)}</p>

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
                                <strong>{t(`puzzles:${variant.labelKey}`)}</strong>
                                <span>{t(`puzzles:${variant.descKey}`)}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </article>
    );
}
