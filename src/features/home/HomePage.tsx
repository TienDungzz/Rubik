import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import TopBar from '../../components/layout/TopBar';
import { PUZZLE_REGISTRY } from '../../config/puzzleRegistry';

export default function HomePage() {
    const puzzleList = Object.values(PUZZLE_REGISTRY);
    const [selectedPuzzleId, setSelectedPuzzleId] = useState<string>('cube');
    const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
    const navigate = useNavigate();
    const { t } = useTranslation(['home', 'puzzles']);

    const activePuzzle = PUZZLE_REGISTRY[selectedPuzzleId] ?? PUZZLE_REGISTRY.cube;

    const handleSelectPuzzle = (puzzleId: string) => {
        setSelectedPuzzleId(puzzleId);
        const entry = PUZZLE_REGISTRY[puzzleId];
        if (entry && entry.variants.length === 1) {
            setSelectedVariantId(entry.variants[0].id);
        } else {
            setSelectedVariantId(null);
        }
    };

    const handleStart = () => {
        if (selectedVariantId) {
            navigate(`/play?puzzle=${activePuzzle.id}&size=${selectedVariantId}`);
        }
    };

    return (
        <div className="overlay-container">
            <TopBar />

            <motion.h1
                className="home-title"
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
            >
                {t('home:title')}
            </motion.h1>

            <motion.p
                className="home-subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.7 }}
            >
                {t('home:subtitle')}
            </motion.p>

            <div className="puzzle-tabs" role="tablist" aria-label={t('home:puzzleTypeLabel')}>
                {puzzleList.map((entry) => (
                    <button
                        key={entry.id}
                        type="button"
                        role="tab"
                        aria-selected={selectedPuzzleId === entry.id}
                        className={`puzzle-tab ${selectedPuzzleId === entry.id ? 'is-active' : ''}`}
                        onClick={() => handleSelectPuzzle(entry.id)}
                    >
                        {t(`puzzles:${entry.nameKey}`)}
                    </button>
                ))}
            </div>

            <motion.div
                key={activePuzzle.id}
                className="size-selector"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
            >
                {activePuzzle.variants.map((variant) => {
                    const isSelected = selectedVariantId === variant.id;
                    return (
                        <button
                            key={variant.id}
                            type="button"
                            className={`size-btn ${isSelected ? 'selected' : ''}`}
                            disabled={!variant.enabled}
                            aria-pressed={isSelected}
                            onClick={() => setSelectedVariantId(variant.id)}
                        >
                            {t(`puzzles:${variant.labelKey}`)}
                            <span>{t(`puzzles:${variant.descKey}`)}</span>
                        </button>
                    );
                })}
            </motion.div>

            <motion.button
                type="button"
                className={`start-btn ${selectedVariantId ? 'active' : ''}`}
                onClick={handleStart}
                initial={{ opacity: 0 }}
                animate={{ opacity: selectedVariantId ? 1 : 0.5 }}
                whileHover={selectedVariantId ? { scale: 1.05 } : {}}
                whileTap={selectedVariantId ? { scale: 0.95 } : {}}
            >
                {t('home:startButton')}
            </motion.button>
        </div>
    );
}
