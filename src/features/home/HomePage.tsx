import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import TopBar from '../../components/layout/TopBar';
import { PUZZLE_CATEGORIES, PUZZLE_REGISTRY } from '../../config/puzzleRegistry';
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
                <motion.h1
                    className="home-title"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {t('home:title')}
                </motion.h1>

                <motion.p
                    className="home-subtitle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.15, duration: 0.6 }}
                >
                    {t('home:subtitle')}
                </motion.p>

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

                <div className="catalog-footer">
                    {selectedEntry && selectedVariant && (
                        <div className="catalog-selection">
                            <span>{t(`puzzles:${selectedEntry.nameKey}`)}</span>
                            <strong>{t(`puzzles:${selectedVariant.labelKey}`)}</strong>
                        </div>
                    )}
                    <motion.button
                        type="button"
                        className={`start-btn ${selectedVariantId ? 'active' : ''}`}
                        onClick={handleStart}
                        whileHover={selectedVariantId ? { scale: 1.04 } : {}}
                        whileTap={selectedVariantId ? { scale: 0.96 } : {}}
                    >
                        {t('home:startButton')}
                    </motion.button>
                </div>
            </main>
        </div>
    );
}
