import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PuzzleIcon from '../../components/common/PuzzleIcon';
import TopBar from '../../components/layout/TopBar';
import { PUZZLE_GUIDES, pickLocalized, type GuideCategory } from '../../data/guides';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import CasePatternSvg from './CasePatternSvg';

type FilterValue = 'all' | GuideCategory;

export default function GuidesHubPage() {
    const navigate = useNavigate();
    const { i18n, t } = useTranslation(['guides', 'common']);
    const lang = i18n.resolvedLanguage ?? i18n.language ?? 'en';
    const [filter, setFilter] = useState<FilterValue>('all');
    const { countStepsDone, countCasesLearned } = useGuideProgress();

    const visibleGuides = useMemo(
        () =>
            filter === 'all'
                ? PUZZLE_GUIDES
                : PUZZLE_GUIDES.filter((guide) => guide.category === filter),
        [filter]
    );

    return (
        <div className="guide-shell">
            <TopBar
                leftSlot={
                    <button
                        type="button"
                        className="nav-pill-btn"
                        onClick={() => navigate('/')}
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
                        <span>{t('common:nav.back')}</span>
                    </button>
                }
            />

            <main className="guide-hub">
                <section className="guide-hub__hero">
                    <span className="guide-eyebrow">{t('guides:hub.eyebrow')}</span>
                    <h1 className="guide-hub__title">{t('guides:hub.title')}</h1>
                    <p className="guide-hub__subtitle">{t('guides:hub.subtitle')}</p>

                    <div
                        className="guide-filter-row"
                        role="radiogroup"
                        aria-label={t('guides:hub.eyebrow')}
                    >
                        {(['all', 'cubes', 'special'] as const).map((key) => {
                            const active = filter === key;
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    role="radio"
                                    aria-checked={active}
                                    className={`picker-chip ${active ? 'is-active' : ''}`}
                                    onClick={() => setFilter(key)}
                                >
                                    {t(`guides:hub.filters.${key}`)}
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section className="guide-hub__grid">
                    {visibleGuides.map((guide) => {
                        const stepIds = guide.beginnerSteps.map((s) => s.id);
                        const caseIds = guide.advancedSections.flatMap((s) =>
                            s.cases.map((c) => c.id)
                        );
                        const totalItems = stepIds.length + caseIds.length;
                        const doneItems =
                            countStepsDone(stepIds) + countCasesLearned(caseIds);
                        const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

                        return (
                        <article key={guide.slug} className="guide-card">
                            <div className="guide-card__top">
                                <div className="guide-card__pattern">
                                    <CasePatternSvg pattern={guide.hubPattern} size={82} />
                                </div>
                                <div className="guide-card__meta">
                                    <div className="guide-card__badges">
                                        <span className="guide-card__icon-badge">
                                            <PuzzleIcon puzzleId={guide.puzzleId} size={14} />
                                        </span>
                                        <span
                                            className={`difficulty-pill difficulty-pill--${guide.difficulty}`}
                                        >
                                            {t(`guides:difficulty.${guide.difficulty}`)}
                                        </span>
                                    </div>
                                    <h2 className="guide-card__title">
                                        {pickLocalized(guide.title, lang)}
                                    </h2>
                                    <p className="guide-card__tagline">
                                        {pickLocalized(guide.tagline, lang)}
                                    </p>
                                </div>
                            </div>

                            <div className="guide-card__stats">
                                <div>
                                    <span>{t('guides:hub.stats.pieces')}</span>
                                    <strong>{guide.stats.pieces}</strong>
                                </div>
                                <div>
                                    <span>{t('guides:hub.stats.angle')}</span>
                                    <strong>{guide.stats.turnAngle}</strong>
                                </div>
                                <div>
                                    <span>{t('guides:hub.stats.methods')}</span>
                                    <strong>{guide.stats.methodsCount}</strong>
                                </div>
                            </div>

                            <div className="guide-progress-bar">
                                <div className="guide-progress-bar__row">
                                    <span>
                                        {t('guides:progress.hubSummary', {
                                            done: doneItems,
                                            total: totalItems,
                                        })}
                                    </span>
                                    <strong>{pct}%</strong>
                                </div>
                                <div className="guide-progress-bar__track" aria-hidden="true">
                                    <div
                                        className="guide-progress-bar__fill"
                                        style={{ width: `${pct}%` }}
                                    />
                                </div>
                            </div>

                            <div className="guide-card__actions">
                                <button
                                    type="button"
                                    className="guide-card__primary-btn"
                                    onClick={() => navigate(`/guides/${guide.slug}`)}
                                >
                                    <span>{t('guides:hub.openGuide')}</span>
                                    <svg
                                        width="15"
                                        height="15"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.3"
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
                                    className="guide-card__secondary-btn"
                                    onClick={() =>
                                        navigate(
                                            `/play?puzzle=${guide.puzzleId}&size=${guide.defaultVariantId}`
                                        )
                                    }
                                >
                                    {t('guides:nav.practice3D')}
                                </button>
                            </div>
                        </article>
                        );
                    })}
                </section>
            </main>
        </div>
    );
}
