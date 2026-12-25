import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PuzzleIcon from '../../components/common/PuzzleIcon';
import TopBar from '../../components/layout/TopBar';
import {
    PUZZLE_GUIDES,
    pickLocalized,
    resolvePuzzleGuide,
    type AlgorithmCase,
    type GuideSlug,
} from '../../data/guides';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import AlgorithmPlayer3D from './AlgorithmPlayer3D';
import AlgorithmPreviewDialog from './AlgorithmPreviewDialog';
import CasePatternSvg from './CasePatternSvg';
import NotationPlayground from './NotationPlayground';

type GuideTabId = 'overview' | 'beginner' | 'advanced';

const SWITCHER_SHORT_LABELS: Record<GuideSlug, string> = {
    '3x3': '3x3',
    '2x2': '2x2',
    'big-cubes': '4x4 & 5x5',
    mirror: 'Mirror',
    pyraminx: 'Pyraminx',
    skewb: 'Skewb',
    megaminx: 'Megaminx',
};

export default function PuzzleGuidePage() {
    const { puzzleSlug } = useParams<{ puzzleSlug: string }>();
    const navigate = useNavigate();
    const { i18n, t } = useTranslation('guides');
    const lang = i18n.resolvedLanguage ?? i18n.language ?? 'en';

    const guide = resolvePuzzleGuide(puzzleSlug);
    const [activeTab, setActiveTab] = useState<GuideTabId>('overview');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedGroup, setSelectedGroup] = useState<string>('all');
    const [onlyUnlearned, setOnlyUnlearned] = useState(false);
    const [previewCase, setPreviewCase] = useState<AlgorithmCase | null>(null);
    const activeSwitcherRef = useRef<HTMLButtonElement | null>(null);
    const {
        isStepDone,
        isCaseLearned,
        toggleStepDone,
        toggleCaseLearned,
        countStepsDone,
        countCasesLearned,
        resetItems,
    } = useGuideProgress();

    useEffect(() => {
        setSearchQuery('');
        setSelectedGroup('all');
        setOnlyUnlearned(false);
        setPreviewCase(null);
        activeSwitcherRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center',
        });
    }, [guide.slug]);

    const guideStepIds = useMemo(() => guide.beginnerSteps.map((s) => s.id), [guide]);
    const guideCaseIds = useMemo(
        () => guide.advancedSections.flatMap((s) => s.cases.map((c) => c.id)),
        [guide]
    );
    const doneStepsCount = countStepsDone(guideStepIds);
    const learnedCasesCount = countCasesLearned(guideCaseIds);

    const allAdvancedGroups = useMemo(() => {
        const map = new Map<string, string>();
        for (const section of guide.advancedSections) {
            for (const c of section.cases) {
                if (!map.has(c.group)) {
                    map.set(c.group, pickLocalized(c.groupLabel, lang));
                }
            }
        }
        return Array.from(map.entries());
    }, [guide, lang]);

    const filteredSections = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return guide.advancedSections
            .map((section) => ({
                ...section,
                cases: section.cases.filter((c) => {
                    if (selectedGroup !== 'all' && c.group !== selectedGroup) {
                        return false;
                    }
                    if (onlyUnlearned && isCaseLearned(c.id)) {
                        return false;
                    }
                    if (!q) return true;
                    const hay = [
                        c.code ?? '',
                        c.name.vi,
                        c.name.en,
                        c.algorithm,
                        c.groupLabel.vi,
                        c.groupLabel.en,
                    ]
                        .join(' ')
                        .toLowerCase();
                    return hay.includes(q);
                }),
            }))
            .filter((section) => section.cases.length > 0);
    }, [guide, searchQuery, selectedGroup, onlyUnlearned, isCaseLearned]);

    return (
        <div className="guide-shell">
            <TopBar
                leftSlot={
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
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                        <span>{t('nav.backToAcademy')}</span>
                    </button>
                }
                rightSlot={
                    <button
                        type="button"
                        className="nav-pill-btn nav-pill-btn--gold"
                        onClick={() =>
                            navigate(
                                `/play?puzzle=${guide.puzzleId}&size=${guide.defaultVariantId}`
                            )
                        }
                    >
                        <span>{t('nav.practice3D')}</span>
                    </button>
                }
            />

            <main className="guide-detail">
                {/* Quick Switcher across all 7 dedicated puzzle guides */}
                <nav className="guide-switcher" aria-label={t('hub.eyebrow')}>
                    {PUZZLE_GUIDES.map((item) => {
                        const active = item.slug === guide.slug;
                        return (
                            <button
                                key={item.slug}
                                ref={active ? activeSwitcherRef : undefined}
                                type="button"
                                className={`picker-chip guide-switcher__chip ${
                                    active ? 'is-active' : ''
                                }`}
                                aria-current={active ? 'page' : undefined}
                                title={pickLocalized(item.title, lang)}
                                onClick={() => navigate(`/guides/${item.slug}`)}
                            >
                                <PuzzleIcon puzzleId={item.puzzleId} size={14} />
                                <span>{SWITCHER_SHORT_LABELS[item.slug]}</span>
                            </button>
                        );
                    })}
                </nav>

                {/* Dedicated Puzzle Header */}
                <header className="guide-detail__header">
                    <div className="guide-detail__header-copy">
                        <div className="guide-detail__badges">
                            <span className={`difficulty-pill difficulty-pill--${guide.difficulty}`}>
                                {t(`difficulty.${guide.difficulty}`)}
                            </span>
                            <span className="guide-detail__spec-chip">
                                {guide.stats.pieces} {t('hub.stats.pieces')} · {guide.stats.turnAngle}
                            </span>
                        </div>
                        <h1 className="guide-detail__title">{pickLocalized(guide.title, lang)}</h1>
                        <p className="guide-detail__tagline">
                            {pickLocalized(guide.tagline, lang)}
                        </p>
                    </div>
                    <div className="guide-detail__header-visual">
                        <CasePatternSvg pattern={guide.hubPattern} size={96} />
                    </div>
                </header>

                {/* 3-Tab Guide Navigation */}
                <div className="guide-tabs" role="tablist" aria-label={pickLocalized(guide.title, lang)}>
                    {(['overview', 'beginner', 'advanced'] as const).map((tab) => {
                        const selected = activeTab === tab;
                        return (
                            <button
                                key={tab}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                className={`guide-tabs__btn ${selected ? 'is-active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {t(`detail.tabs.${tab}`)}
                            </button>
                        );
                    })}
                </div>

                {/* TAB 1: OVERVIEW & INTERACTIVE NOTATION */}
                {activeTab === 'overview' && (
                    <section className="guide-panel" role="tabpanel">
                        <div className="guide-overview-grid">
                            <div className="guide-info-card">
                                <h2>{t('detail.overviewHeading')}</h2>
                                <p>{pickLocalized(guide.overview.intro, lang)}</p>
                                <h3>{t('detail.structureHeading')}</h3>
                                <p>{pickLocalized(guide.overview.structure, lang)}</p>
                            </div>

                            <div className="guide-info-card">
                                <h2>{t('detail.keyFactsHeading')}</h2>
                                <ul className="guide-facts-list">
                                    {guide.overview.keyFacts.map((fact, idx) => (
                                        <li key={idx}>{pickLocalized(fact, lang)}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="guide-section-block">
                            <div className="guide-section-block__head">
                                <h2>{t('detail.notationHeading')}</h2>
                                <p>{pickLocalized(guide.notationIntro, lang)}</p>
                            </div>
                            <NotationPlayground
                                key={guide.slug}
                                puzzleId={guide.puzzleId}
                                defaultVariantId={guide.defaultVariantId}
                                items={guide.notationItems}
                            />
                        </div>
                    </section>
                )}

                {/* TAB 2: BEGINNER'S METHOD */}
                {activeTab === 'beginner' && (
                    <section className="guide-panel" role="tabpanel">
                        <div className="guide-section-block__head guide-section-block__head--row">
                            <div>
                                <h2>{pickLocalized(guide.beginnerTitle, lang)}</h2>
                                <p>{pickLocalized(guide.beginnerIntro, lang)}</p>
                            </div>
                            <div className="guide-progress-summary">
                                <span>
                                    {t('progress.stepsCount', {
                                        done: doneStepsCount,
                                        total: guideStepIds.length,
                                    })}
                                </span>
                                {doneStepsCount > 0 && (
                                    <button
                                        type="button"
                                        className="guide-reset-link"
                                        onClick={() => resetItems(guideStepIds, [])}
                                    >
                                        {t('progress.resetGuide')}
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="beginner-steps">
                            {guide.beginnerSteps.map((step) => {
                                const done = isStepDone(step.id);
                                return (
                                <article
                                    key={step.id}
                                    className={`beginner-step-card ${done ? 'is-completed' : ''}`}
                                >
                                    <div className="beginner-step-card__copy">
                                        <div className="beginner-step-card__top-row">
                                            <span className="beginner-step-card__num">
                                                {t('detail.stepLabel', { num: step.number })}
                                            </span>
                                            <button
                                                type="button"
                                                className={`learned-pill-btn ${
                                                    done ? 'is-learned' : ''
                                                }`}
                                                aria-pressed={done}
                                                onClick={() => toggleStepDone(step.id)}
                                            >
                                                {done ? '✓ ' : ''}
                                                {done
                                                    ? t('progress.completed')
                                                    : t('progress.markStepDone')}
                                            </button>
                                        </div>
                                        <h3 className="beginner-step-card__title">
                                            {pickLocalized(step.title, lang)}
                                        </h3>
                                        <div className="beginner-step-card__goal">
                                            <strong>{t('detail.goalLabel')}:</strong>{' '}
                                            {pickLocalized(step.goal, lang)}
                                        </div>
                                        <p className="beginner-step-card__desc">
                                            {pickLocalized(step.explanation, lang)}
                                        </p>
                                        {step.tips && step.tips.length > 0 && (
                                            <div className="beginner-step-card__tips">
                                                <strong>{t('detail.tipsLabel')}:</strong>
                                                <ul>
                                                    {step.tips.map((tip, idx) => (
                                                        <li key={idx}>{pickLocalized(tip, lang)}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>

                                    {step.cases.length > 0 && (
                                        <div className="beginner-step-card__demos">
                                            {step.cases.map((demo) => (
                                                <AlgorithmPlayer3D
                                                    key={demo.id}
                                                    puzzleId={guide.puzzleId}
                                                    variantId={
                                                        demo.variantId ?? guide.defaultVariantId
                                                    }
                                                    algorithm={demo.algorithm}
                                                    setupAlgorithm={demo.setupAlgorithm}
                                                    startFromSolved={demo.startFromSolved}
                                                    maskPreset={demo.maskPreset}
                                                    orientation={demo.orientation ?? 'yellow-up'}
                                                    showBackHints={demo.showBackHints}
                                                    title={pickLocalized(demo.name, lang)}
                                                    compact
                                                />
                                            ))}
                                        </div>
                                    )}
                                </article>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* TAB 3: ADVANCED ALGORITHMS LIBRARY */}
                {activeTab === 'advanced' && (
                    <section className="guide-panel" role="tabpanel">
                        <div className="alg-toolbar">
                            <div className="alg-toolbar__top">
                                <input
                                    type="search"
                                    className="alg-search-input"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder={t('detail.searchPlaceholder')}
                                    aria-label={t('detail.searchPlaceholder')}
                                />

                                <button
                                    type="button"
                                    className={`picker-chip ${onlyUnlearned ? 'is-active' : ''}`}
                                    aria-pressed={onlyUnlearned}
                                    onClick={() => setOnlyUnlearned((prev) => !prev)}
                                >
                                    {t('progress.unlearnedOnly')}
                                </button>
                            </div>

                            <div className="alg-toolbar__meta">
                                <span className="guide-progress-pill">
                                    {t('progress.algsCount', {
                                        done: learnedCasesCount,
                                        total: guideCaseIds.length,
                                    })}
                                </span>
                                {learnedCasesCount > 0 && (
                                    <button
                                        type="button"
                                        className="guide-reset-link"
                                        onClick={() => resetItems([], guideCaseIds)}
                                    >
                                        {t('progress.resetGuide')}
                                    </button>
                                )}
                            </div>

                            {allAdvancedGroups.length > 1 && (
                                <div className="alg-group-chips" role="group">
                                    <button
                                        type="button"
                                        className={`picker-chip ${
                                            selectedGroup === 'all' ? 'is-active' : ''
                                        }`}
                                        onClick={() => setSelectedGroup('all')}
                                    >
                                        {t('detail.filterAll')}
                                    </button>
                                    {allAdvancedGroups.map(([groupKey, label]) => (
                                        <button
                                            key={groupKey}
                                            type="button"
                                            className={`picker-chip ${
                                                selectedGroup === groupKey ? 'is-active' : ''
                                            }`}
                                            onClick={() => setSelectedGroup(groupKey)}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {filteredSections.length === 0 ? (
                            <p className="alg-empty">{t('detail.noResults')}</p>
                        ) : (
                            filteredSections.map((section) => {
                                const origSection = guide.advancedSections.find(
                                    (s) => s.id === section.id
                                );
                                const sectionIds = (origSection ?? section).cases.map((c) => c.id);
                                const sectionDone = countCasesLearned(sectionIds);

                                return (
                                <div key={section.id} className="alg-section">
                                    <div className="guide-section-block__head guide-section-block__head--row">
                                        <div>
                                            <h2>{pickLocalized(section.title, lang)}</h2>
                                            <p>{pickLocalized(section.subtitle, lang)}</p>
                                        </div>
                                        <span className="guide-progress-pill">
                                            {t('progress.algsCount', {
                                                done: sectionDone,
                                                total: sectionIds.length,
                                            })}
                                        </span>
                                    </div>

                                    <div className="alg-grid">
                                        {section.cases.map((algCase) => {
                                            const learned = isCaseLearned(algCase.id);
                                            return (
                                            <article
                                                key={algCase.id}
                                                className={`alg-case-card ${
                                                    learned ? 'is-learned' : ''
                                                }`}
                                            >
                                                <div className="alg-case-card__head">
                                                    {algCase.pattern && (
                                                        <CasePatternSvg
                                                            pattern={algCase.pattern}
                                                            size={76}
                                                        />
                                                    )}
                                                    <div className="alg-case-card__meta">
                                                        <div className="alg-case-card__tags">
                                                            {algCase.code && (
                                                                <span className="alg-case-card__code">
                                                                    {algCase.code}
                                                                </span>
                                                            )}
                                                            <span className="alg-case-card__group">
                                                                {pickLocalized(
                                                                    algCase.groupLabel,
                                                                    lang
                                                                )}
                                                            </span>
                                                        </div>
                                                        <h3 className="alg-case-card__name">
                                                            {pickLocalized(algCase.name, lang)}
                                                        </h3>
                                                        {algCase.recognition && (
                                                            <p className="alg-case-card__rec">
                                                                {pickLocalized(
                                                                    algCase.recognition,
                                                                    lang
                                                                )}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>

                                                <code className="alg-case-card__formula">
                                                    {algCase.algorithm}
                                                </code>

                                                <div className="alg-case-card__actions">
                                                    <button
                                                        type="button"
                                                        className="alg-case-card__btn"
                                                        onClick={() => setPreviewCase(algCase)}
                                                    >
                                                        <svg
                                                            width="14"
                                                            height="14"
                                                            viewBox="0 0 24 24"
                                                            fill="currentColor"
                                                            aria-hidden="true"
                                                        >
                                                            <polygon points="6 4 20 12 6 20 6 4" />
                                                        </svg>
                                                        <span>{t('detail.view3D')}</span>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className={`learned-pill-btn ${
                                                            learned ? 'is-learned' : ''
                                                        }`}
                                                        aria-pressed={learned}
                                                        onClick={() =>
                                                            toggleCaseLearned(algCase.id)
                                                        }
                                                    >
                                                        {learned ? '✓ ' : ''}
                                                        {learned
                                                            ? t('progress.learned')
                                                            : t('progress.markLearned')}
                                                    </button>
                                                </div>
                                            </article>
                                            );
                                        })}
                                    </div>
                                </div>
                                );
                            })
                        )}
                    </section>
                )}
            </main>

            <AlgorithmPreviewDialog
                activeCase={previewCase}
                puzzleId={guide.puzzleId}
                defaultVariantId={guide.defaultVariantId}
                isLearned={previewCase ? isCaseLearned(previewCase.id) : false}
                onToggleLearned={toggleCaseLearned}
                onClose={() => setPreviewCase(null)}
            />
        </div>
    );
}
