import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import heroGoldMirror from '../../assets/hero-gold-mirror.jpg';
import PuzzleIcon from '../../components/common/PuzzleIcon';
import TopBar from '../../components/layout/TopBar';
import { PUZZLE_REGISTRY } from '../../config/puzzleRegistry';
import { getGuideSlugForSelection } from '../../data/guides';
import HomeHeroPreview from './HomeHeroPreview';
import RubikSnakeTitle from './RubikSnakeTitle';

export default function HomePage() {
    const [selectedPuzzleId, setSelectedPuzzleId] = useState<string>('cube');
    const [selectedVariantId, setSelectedVariantId] = useState<string>('3');
    const containerRef = useRef<HTMLDivElement | null>(null);
    const selectSectionRef = useRef<HTMLElement | null>(null);
    const navigate = useNavigate();
    const { t } = useTranslation(['home', 'puzzles', 'guides']);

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

    const handleScrollToTop = () => {
        containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleScrollToSelect = () => {
        selectSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const handleStart = () => {
        navigate(`/play?puzzle=${selectedEntry.id}&size=${selectedVariant.id}`);
    };

    return (
        <div ref={containerRef} className="overlay-container home-page">
            <TopBar
                leftSlot={
                    <button
                        type="button"
                        className="brand-pill"
                        onClick={handleScrollToTop}
                        aria-label={t('home:title')}
                    >
                        <span className="brand-pill__mark" aria-hidden="true">
                            <span className="brand-pill__cell brand-pill__cell--gold" />
                            <span className="brand-pill__cell brand-pill__cell--red" />
                            <span className="brand-pill__cell brand-pill__cell--blue" />
                            <span className="brand-pill__cell brand-pill__cell--green" />
                        </span>
                        <span className="brand-pill__text">RUBIK 3D</span>
                    </button>
                }
                rightSlot={
                    <button
                        type="button"
                        className="nav-pill-btn"
                        onClick={() => navigate('/guides')}
                    >
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                        </svg>
                        <span>{t('guides:nav.guides')}</span>
                    </button>
                }
            />

            {/* SECTION 1: LUXURY MARKETING HERO THEATER */}
            <section className="luxury-hero">
                <div className="luxury-hero__stage">
                    <div className="luxury-hero__backdrop" aria-hidden="true">
                        <img src={heroGoldMirror} alt="" className="luxury-hero__img" />
                        <div className="luxury-hero__scrim" />
                        <div className="luxury-hero__glow" />
                    </div>

                    <div className="luxury-hero__content">
                        <motion.div
                            className="luxury-hero__eyebrow"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="luxury-hero__eyebrow-dot" aria-hidden="true" />
                            <span>{t('home:eyebrow')}</span>
                        </motion.div>

                        <motion.div
                            className="luxury-hero__title-wrap"
                            initial={{ opacity: 0, y: 16, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.65 }}
                        >
                            <RubikSnakeTitle ariaLabel={t('home:title')} />
                        </motion.div>

                        <motion.p
                            className="luxury-hero__subtitle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.14, duration: 0.55 }}
                        >
                            {t('home:subtitle')}
                        </motion.p>

                        <motion.div
                            className="luxury-hero__cta-row"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.24, duration: 0.5 }}
                        >
                            <button
                                type="button"
                                className="play-now-btn"
                                onClick={handleScrollToSelect}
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
                            </button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: SINGLE UNIFIED 2-COLUMN PUZZLE STUDIO */}
            <section ref={selectSectionRef} id="select-section" className="selector-section">
                <div className="selector-card">
                    {/* LEFT: Live 3D Showcase on Golden Pedestal */}
                    <div className="selector-card__left">
                        <HomeHeroPreview
                            puzzleId={selectedEntry.id}
                            variantId={selectedVariant.id}
                        />
                    </div>

                    {/* RIGHT: Precision Puzzle & Variant Configurator */}
                    <div className="selector-card__right">
                        <div className="studio-header">
                            <span className="studio-header__eyebrow">
                                {t('home:studioEyebrow')}
                            </span>
                            <h2 className="studio-header__title">
                                {t(`puzzles:${selectedEntry.nameKey}`)}
                            </h2>
                            <p className="studio-header__summary">
                                {t(`puzzles:${selectedEntry.summaryKey}`)}
                            </p>
                        </div>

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
                                            <PuzzleIcon puzzleId={entry.id} size={15} />
                                            <span>{t(`puzzles:${entry.nameKey}`)}</span>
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
                                            className={`picker-chip picker-chip--variant ${active ? 'is-active' : ''}`}
                                            onClick={() => setSelectedVariantId(variant.id)}
                                        >
                                            <span>{t(`puzzles:${variant.labelKey}`)}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="studio-specs" aria-label={t('home:specs.aria')}>
                            <div className="studio-specs__item">
                                <span className="studio-specs__label">
                                    {t('home:specs.pieces')}
                                </span>
                                <span className="studio-specs__value">
                                    {selectedVariant.pieceCount}
                                </span>
                            </div>
                            <div className="studio-specs__item">
                                <span className="studio-specs__label">{t('home:specs.angle')}</span>
                                <span className="studio-specs__value">
                                    {selectedVariant.turnAngleDeg}°
                                </span>
                            </div>
                            <div className="studio-specs__item">
                                <span className="studio-specs__label">{t('home:specs.style')}</span>
                                <span className="studio-specs__value studio-specs__value--text">
                                    {t(`puzzles:${selectedVariant.descKey}`)}
                                </span>
                            </div>
                        </div>

                        <div className="studio-cta-stack">
                            <button type="button" className="gold-cta-btn" onClick={handleStart}>
                                <span>{t('home:startButton')}</span>
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M5 12h14" />
                                    <path d="m13 6 6 6-6 6" />
                                </svg>
                            </button>

                            <button
                                type="button"
                                className="studio-guide-link-btn"
                                onClick={() =>
                                    navigate(
                                        `/guides/${getGuideSlugForSelection(
                                            selectedEntry.id,
                                            selectedVariant.id
                                        )}`
                                    )
                                }
                            >
                                <svg
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                                </svg>
                                <span>{t('guides:nav.viewGuide')}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
