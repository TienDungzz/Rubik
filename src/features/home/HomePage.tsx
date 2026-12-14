import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import TopBar from '../../components/layout/TopBar';
import { PUZZLE_REGISTRY } from '../../config/puzzleRegistry';

export default function HomePage() {
    const [selectedSize, setSelectedSize] = useState<number | null>(null);
    const navigate = useNavigate();
    const { t } = useTranslation(['home', 'puzzles']);
    const cubeVariants = PUZZLE_REGISTRY.cube.variants;

    const handleStart = () => {
        if (selectedSize) {
            navigate(`/play?puzzle=cube&size=${selectedSize}`);
        }
    };

    return (
        <div className="overlay-container">
            <TopBar />

            <motion.h1
                className="home-title"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                {t('home:title')}
            </motion.h1>

            <motion.p
                className="home-subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
            >
                {t('home:subtitle')}
            </motion.p>

            <motion.div
                className="size-selector"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
            >
                {cubeVariants.map((variant) => {
                    const isSelected = selectedSize === variant.size;
                    return (
                        <button
                            key={variant.id}
                            type="button"
                            className={`size-btn ${isSelected ? 'selected' : ''}`}
                            disabled={!variant.enabled}
                            aria-pressed={isSelected}
                            onClick={() => setSelectedSize(variant.size)}
                        >
                            {t(`puzzles:${variant.labelKey}`)}
                            <span>{t(`puzzles:${variant.descKey}`)}</span>
                        </button>
                    );
                })}
            </motion.div>

            <motion.button
                type="button"
                className={`start-btn ${selectedSize ? 'active' : ''}`}
                onClick={handleStart}
                initial={{ opacity: 0 }}
                animate={{ opacity: selectedSize ? 1 : 0.5 }}
                whileHover={selectedSize ? { scale: 1.05 } : {}}
                whileTap={selectedSize ? { scale: 0.95 } : {}}
            >
                {t('home:startButton')}
            </motion.button>
        </div>
    );
}
