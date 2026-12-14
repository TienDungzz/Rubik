import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import heroGoldMirror from '../../assets/hero-gold-mirror.jpg';
import TopBar from '../../components/layout/TopBar';
import { PUZZLE_REGISTRY } from '../../config/puzzleRegistry';
import HomeHeroPreview from './HomeHeroPreview';
import RubikSnakeTitle from './RubikSnakeTitle';

export default function HomePage() {
    const [selectedPuzzleId, setSelectedPuzzleId] = useState<string>('cube');
    const [selectedVariantId, setSelectedVariantId] = useState<string>('3');
    const selectSectionRef = useRef<HTMLElement | null>(null);
    const navigate = useNavigate();
    const { t } = useTranslation(['home', 'puzzles']);

    const puzzleList = Object.values(PUZZLE_REGISTRY);
    const selectedEntry = PUZZLE_REGISTRY[selectedPuzzleId] ?? PUZZLE_REGISTRY.cube;
    const selectedVariant =
        selectedEntry.variants.find((v) => v.id === selectedVariantId) ??
        selectedEntry.variants[0];

    const handleSelectPuzzle = (puzzleId: string) => {
        setSelectedPuzzleId(puzzleId);
        const entry = PUZZLE_REGISTRY[puzzleId];
        if (entry) {
            setSelectedVariantId(entry.defaultVariant);
        }
    };

    const handleScrollToSelect = () => {
        selectSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const handleStart = () => {
        navigate(`/play?puzzle=${selectedEntry.id}&size=${selectedVariant.id}`);
    };

    return (
        <div className="overlay-container home-page">
            <TopBar />

            {/* SECTION 1: MARKETING HERO */}
            <section className="luxury-hero">
                <div className="luxury-hero__backdrop" aria-hidden="true">
                    <img
                        src={heroGoldMirror}
                        alt=""
                        className="luxury-hero__img"
                    />
                    <div className="luxury-hero__scrim" />
                </div>

                <div className="luxury-hero__content">
                    <motion.div
                        className="luxury-hero__title-wrap"
                        initial={{ opacity: 0, y: -20, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.65 }}
                    >
                        <RubikSnakeTitle ariaLabel={t('home:title')} />
                    </motion.div>

                    <motion.p
                        className="luxury-hero__subtitle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15, duration: 0.6 }}
                    >
                        {t('home:subtitle')}
                    </motion.p>

                    <motion.button
                        type="button"
                        className="play-now-btn"
                        onClick={handleScrollToSelect}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25, duration: 0.5 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                    >
                        <span>{t('home:playNow')}</span>
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M12 5v14" />
                            <path d="m19 12-7 7-7-7" />
                        </svg>
                    </motion.button>
                </div>
            </section>

            {/* SECTION 2: SINGLE UNIFIED 2-COLUMN SELECTION CARD */}
            <section ref={selectSectionRef} id="select-section" className="selector-section">
                <div className="selector-card">
                    {/* LEFT: 3D Preview on Pedestal */}
                    <div className="selector-card__left">
                        <HomeHeroPreview
                            puzzleId={selectedEntry.id}
                            variantId={selectedVariant.id}
                            pieceCount={selectedVariant.pieceCount}
                            turnAngleDeg={selectedVariant.turnAngleDeg}
                        />
                    </div>

                    {/* RIGHT: Puzzle & Size Picker */}
                    <div className="selector-card__right">
                        <div className="picker-group">
                            <div className="picker-group__label">{t('home:picker.typeLabel')}</div>
                            <div
                                className="picker-chips"
                                role="radiogroup"
                                aria-label={t('home:picker.typeLabel')}
                            >
                                {puzzleList.map((entry) => {
                                    const active = selectedEntry.id === entry.id;
                                    return (
                                        <button
                                            key={entry.id}
                                            type="button"
                                            role="radio"
                                            aria-checked={active}
                                            className={`picker-chip ${active ? 'is-active' : ''}`}
                                            onClick={() => handleSelectPuzzle(entry.id)}
                                        >
                                            {t(`puzzles:${entry.nameKey}`)}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="picker-group">
                            <div className="picker-group__label">
                                {t('home:picker.variantLabel')}
                            </div>
                            <div
                                className="picker-chips"
                                role="radiogroup"
                                aria-label={t('home:picker.variantLabel')}
                            >
                                {selectedEntry.variants.map((variant) => {
                                    const active = selectedVariant.id === variant.id;
                                    return (
                                        <button
                                            key={variant.id}
                                            type="button"
                                            role="radio"
                                            aria-checked={active}
                                            disabled={!variant.enabled}
                                            className={`picker-chip ${active ? 'is-active' : ''}`}
                                            onClick={() => setSelectedVariantId(variant.id)}
                                        >
                                            {t(`puzzles:${variant.labelKey}`)}
                                        </button>
                                    );
                                })}
                            </div>
                            <p className="picker-summary">
                                {t(`puzzles:${selectedEntry.summaryKey}`)} —{' '}
                                <span>{t(`puzzles:${selectedVariant.descKey}`)}</span>
                            </p>
                        </div>

                        <motion.button
                            type="button"
                            className="gold-cta-btn"
                            onClick={handleStart}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {t('home:startButton')}
                        </motion.button>
                    </div>
                </div>
            </section>
        </div>
    );
}
