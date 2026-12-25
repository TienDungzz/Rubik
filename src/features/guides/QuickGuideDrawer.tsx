import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PuzzleIcon from '../../components/common/PuzzleIcon';
import { pickLocalized, resolvePuzzleGuide, type GuideSlug } from '../../data/guides';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { closeDialogAnimated, isBackdropClick } from '../../utils/dialog';
import AlgorithmPlayer3D from './AlgorithmPlayer3D';
import CasePatternSvg from './CasePatternSvg';

export interface QuickGuideDrawerProps {
    isOpen: boolean;
    guideSlug: GuideSlug;
    onClose: () => void;
}

type DrawerTab = 'beginner' | 'advanced';

export default function QuickGuideDrawer({
    isOpen,
    guideSlug,
    onClose,
}: QuickGuideDrawerProps) {
    const navigate = useNavigate();
    const { i18n, t } = useTranslation('guides');
    const lang = i18n.resolvedLanguage ?? i18n.language ?? 'en';
    const guide = resolvePuzzleGuide(guideSlug);
    const { isCaseLearned, toggleCaseLearned } = useGuideProgress();

    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const titleId = useId();
    const [tab, setTab] = useState<DrawerTab>('advanced');
    const [query, setQuery] = useState('');
    const [expandedDemoId, setExpandedDemoId] = useState<string | null>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            dialog.removeAttribute('data-closing');
            if (!dialog.open) {
                dialog.showModal();
            }
        } else {
            setExpandedDemoId(null);
            if (dialog.open) {
                void closeDialogAnimated(dialog);
            }
        }
    }, [isOpen]);

    useEffect(() => {
        setQuery('');
        setExpandedDemoId(null);
    }, [guide.slug]);

    const filteredAdvanced = useMemo(() => {
        const q = query.trim().toLowerCase();
        const flat = guide.advancedSections.flatMap((s) => s.cases);
        if (!q) return flat;
        return flat.filter((c) =>
            [c.code ?? '', c.name.vi, c.name.en, c.algorithm, c.groupLabel.vi, c.groupLabel.en]
                .join(' ')
                .toLowerCase()
                .includes(q)
        );
    }, [guide, query]);

    return (
        <dialog
            ref={dialogRef}
            className="app-dialog quick-guide-drawer"
            aria-labelledby={titleId}
            {...({ closedby: 'any' } as Record<string, string>)}
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            onClose={() => {
                if (dialogRef.current) {
                    dialogRef.current.returnValue = '';
                }
                if (isOpen) {
                    onClose();
                }
            }}
            onClick={(e) => {
                const dialog = dialogRef.current;
                if (dialog && isBackdropClick(e.nativeEvent, dialog)) {
                    onClose();
                }
            }}
        >
            <div className="quick-guide-drawer__header">
                <div className="quick-guide-drawer__heading">
                    <span className="quick-guide-drawer__icon">
                        <PuzzleIcon puzzleId={guide.puzzleId} size={16} />
                    </span>
                    <div>
                        <h1 id={titleId} className="quick-guide-drawer__title">
                            {t('drawer.title')} · {pickLocalized(guide.title, lang)}
                        </h1>
                        <p className="quick-guide-drawer__subtitle">{t('drawer.subtitle')}</p>
                    </div>
                </div>

                <button
                    type="button"
                    className="dialog-close-btn"
                    onClick={onClose}
                    aria-label={t('drawer.close')}
                    title={t('drawer.close')}
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                    </svg>
                </button>
            </div>

            <div className="quick-guide-drawer__controls">
                <div className="quick-guide-drawer__tabs" role="tablist">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={tab === 'beginner'}
                        className={`quick-guide-drawer__tab ${tab === 'beginner' ? 'is-active' : ''}`}
                        onClick={() => {
                            setTab('beginner');
                            setExpandedDemoId(null);
                        }}
                    >
                        {t('drawer.tabBeginner')} ({guide.beginnerSteps.length})
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={tab === 'advanced'}
                        className={`quick-guide-drawer__tab ${tab === 'advanced' ? 'is-active' : ''}`}
                        onClick={() => {
                            setTab('advanced');
                            setExpandedDemoId(null);
                        }}
                    >
                        {t('drawer.tabAdvanced')}
                    </button>
                </div>

                {tab === 'advanced' && (
                    <input
                        type="search"
                        className="alg-search-input alg-search-input--compact"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t('drawer.searchPlaceholder')}
                        aria-label={t('drawer.searchPlaceholder')}
                    />
                )}
            </div>

            <div className="quick-guide-drawer__body">
                {tab === 'beginner' ? (
                    <div className="quick-guide-list">
                        {guide.beginnerSteps.map((step) => (
                            <article key={step.id} className="quick-guide-item">
                                <span className="beginner-step-card__num">
                                    {t('detail.stepLabel', { num: step.number })}
                                </span>
                                <h2 className="quick-guide-item__title">
                                    {pickLocalized(step.title, lang)}
                                </h2>
                                <p className="quick-guide-item__desc">
                                    {pickLocalized(step.goal, lang)}
                                </p>
                                {step.cases.map((demo) => {
                                    const expanded = expandedDemoId === demo.id;
                                    return (
                                        <div key={demo.id} className="quick-guide-alg-block">
                                            <div className="quick-guide-alg-block__row">
                                                <code className="quick-guide-alg-block__code">
                                                    {demo.algorithm}
                                                </code>
                                                <button
                                                    type="button"
                                                    className="quick-guide-demo-btn"
                                                    onClick={() =>
                                                        setExpandedDemoId(expanded ? null : demo.id)
                                                    }
                                                >
                                                    {expanded
                                                        ? t('drawer.hideDemo')
                                                        : t('drawer.showDemo')}
                                                </button>
                                            </div>
                                            {expanded && isOpen && (
                                                <div className="quick-guide-alg-block__player">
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
                                                        compact
                                                        lazy={false}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="quick-guide-list">
                        {filteredAdvanced.length === 0 ? (
                            <p className="alg-empty">{t('detail.noResults')}</p>
                        ) : (
                            filteredAdvanced.map((algCase) => {
                                const expanded = expandedDemoId === algCase.id;
                                const learned = isCaseLearned(algCase.id);
                                return (
                                    <article key={algCase.id} className="quick-guide-item">
                                        <div className="quick-guide-item__head">
                                            {algCase.pattern && (
                                                <CasePatternSvg
                                                    pattern={algCase.pattern}
                                                    size={54}
                                                />
                                            )}
                                            <div className="quick-guide-item__meta">
                                                <div className="quick-guide-item__badges">
                                                    {algCase.code && (
                                                        <span className="alg-case-card__code">
                                                            {algCase.code}
                                                        </span>
                                                    )}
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
                                                <h2 className="quick-guide-item__title">
                                                    {pickLocalized(algCase.name, lang)}
                                                </h2>
                                            </div>
                                        </div>

                                        <div className="quick-guide-alg-block__row">
                                            <code className="quick-guide-alg-block__code">
                                                {algCase.algorithm}
                                            </code>
                                            <button
                                                type="button"
                                                className="quick-guide-demo-btn"
                                                onClick={() =>
                                                    setExpandedDemoId(
                                                        expanded ? null : algCase.id
                                                    )
                                                }
                                            >
                                                {expanded
                                                    ? t('drawer.hideDemo')
                                                    : t('drawer.showDemo')}
                                            </button>
                                        </div>

                                        {expanded && isOpen && (
                                            <div className="quick-guide-alg-block__player">
                                                <AlgorithmPlayer3D
                                                    key={algCase.id}
                                                    puzzleId={guide.puzzleId}
                                                    variantId={
                                                        algCase.variantId ?? guide.defaultVariantId
                                                    }
                                                    algorithm={algCase.algorithm}
                                                    setupAlgorithm={algCase.setupAlgorithm}
                                                    startFromSolved={algCase.startFromSolved}
                                                    maskPreset={algCase.maskPreset}
                                                    orientation={algCase.orientation ?? 'yellow-up'}
                                                    showBackHints={algCase.showBackHints}
                                                    compact
                                                    lazy={false}
                                                />
                                            </div>
                                        )}
                                    </article>
                                );
                            })
                        )}
                    </div>
                )}
            </div>

            <div className="quick-guide-drawer__footer">
                <button
                    type="button"
                    className="studio-guide-link-btn"
                    onClick={() => {
                        onClose();
                        navigate(`/guides/${guide.slug}`);
                    }}
                >
                    <span>{t('drawer.openFullGuide')}</span>
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                    </svg>
                </button>
            </div>
        </dialog>
    );
}
