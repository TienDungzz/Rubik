import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import TopBar from '../../components/layout/TopBar';
import { PUZZLE_CATEGORIES, PUZZLE_REGISTRY } from '../../config/puzzleRegistry';
import HomeHeroPreview from './HomeHeroPreview';
import PuzzleCard from './PuzzleCard';

export default function HomePage() {
    const [selectedPuzzleId, setSelectedPuzzleId] = useState<string>('cube');
    const [selectedVariantId, setSelectedVariantId] = useState<string>('3');
    const navigate = useNavigate();
    const { t } = useTranslation(['home', 'puzzles']);

    const puzzleList = Object.values(PUZZLE_REGISTRY);

    const handleSelectVariant = (puzzleId: string, variantId: string) => {
        setSelectedPuzzleId(puzzleId);
        setSelectedVariantId(variantId);
    };

    const handleStart = () => {
        if (selectedPuzzleId && selectedVariantId) {
            navigate(`/play?puzzle=${selectedPuzzleId}&size=${selectedVariantId}`);
        }
    };

    const selectedEntry = PUZZLE_REGISTRY[selectedPuzzleId];
    const selectedVariant = selectedEntry?.variants.find((v) => v.id === selectedVariantId);

    return (
        <div className="overlay-container">
            <TopBar />

            <main className="catalog-main">
                <section className="hero-banner">
                    <div className="hero-banner__copy">
                        <span className="hero-badge">{t('home:hero.badge')}</span>
                        <motion.h1
                            className="home-title hero-title"
                            initial={{ opacity: 0, y: -24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            {t('home:title')}
                        </motion.h1>
                        <motion.p
                            className="home-subtitle hero-subtitle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.15, duration: 0.6 }}
                        >
                            {t('home:subtitle')}
                        </motion.p>

                        {selectedEntry && selectedVariant && (
                            <div className="hero-selection-card">
                                <div className="hero-selection-card__meta">
                                    <span className="hero-selection-card__name">
                                        {t(`puzzles:${selectedEntry.nameKey}`)} ·{' '}
                                        <strong>{t(`puzzles:${selectedVariant.labelKey}`)}</strong>
                                    </span>
                                    <span className="hero-selection-card__specs">
                                        {t('home:hero.specs', {
                                            pieces: selectedVariant.pieceCount,
                                            angle: selectedVariant.turnAngleDeg,
                                        })}
                                    </span>
                                </div>
                                <motion.button
                                    type="button"
                                    className="start-btn active"
                                    onClick={handleStart}
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                >
                                    {t('home:startButton')}
                                </motion.button>
                            </div>
                        )}
                    </div>

                    <HomeHeroPreview puzzleId={selectedPuzzleId} variantId={selectedVariantId} />
                </section>

                <div className="catalog-sections">
                    {PUZZLE_CATEGORIES.map((category) => {
                        const entries = puzzleList.filter((e) => e.category === category);
                        if (entries.length === 0) return null;

                        return (
                            <section key={category} className="catalog-section">
                                <h2 className="catalog-section__title">
                                    {t(`home:categories.${category}`)}
                                </h2>
                                <div className="catalog-grid">
                                    {entries.map((entry) => (
                                        <PuzzleCard
                                            key={entry.id}
                                            entry={entry}
                                            isSelected={selectedPuzzleId === entry.id}
                                            selectedVariantId={
                                                selectedPuzzleId === entry.id
                                                    ? selectedVariantId
                                                    : null
                                            }
                                            onSelectVariant={handleSelectVariant}
                                        />
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}
