import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { resolvePuzzleSelection } from '../../config/puzzleRegistry';
import {
    AlgorithmSceneController,
    type AlgorithmPlaybackState,
} from '../../engine/core/AlgorithmSceneController';
import {
    parseAlgorithm,
    type NotationPuzzleKind,
    type PuzzleOrientation,
    type StickerMaskPreset,
} from '../../engine/notation';
import { useTheme } from '../../hooks/useTheme';

const SPEED_PRESETS = [0.75, 1, 1.5] as const;

export interface AlgorithmPlayer3DProps {
    puzzleId: NotationPuzzleKind;
    variantId?: string;
    algorithm: string;
    /** Optional explicit setup algorithm executed from solved state before step 0. */
    setupAlgorithm?: string;
    /** When true (and setupAlgorithm is omitted), starts from solved state instead of inverse setup. */
    startFromSolved?: boolean;
    maskPreset?: StickerMaskPreset;
    orientation?: PuzzleOrientation;
    /** Shows Roofpig-style floating back/left sticker hints for occluded top-layer stickers. */
    showBackHints?: boolean;
    title?: string;
    compact?: boolean;
    /** Lazy-mounts WebGL only while in or near viewport to stay under browser WebGL context limits. */
    lazy?: boolean;
    /** Requires user click before spinning up a WebGL context (ideal inside large grids). */
    requireClickToActivate?: boolean;
}

export default function AlgorithmPlayer3D({
    puzzleId,
    variantId,
    algorithm,
    setupAlgorithm,
    startFromSolved = false,
    maskPreset = 'full',
    orientation = 'yellow-up',
    showBackHints = false,
    title,
    compact = false,
    lazy = true,
    requireClickToActivate = false,
}: AlgorithmPlayer3DProps) {
    const { t } = useTranslation('guides');
    const { resolvedTheme } = useTheme();
    const themeRef = useRef(resolvedTheme);
    themeRef.current = resolvedTheme;

    const cardRef = useRef<HTMLDivElement | null>(null);
    const stageRef = useRef<HTMLDivElement | null>(null);
    const controllerRef = useRef<AlgorithmSceneController | null>(null);

    const [isInView, setIsInView] = useState(!lazy);
    const [isActivated, setIsActivated] = useState(!requireClickToActivate);
    const [speedIdx, setSpeedIdx] = useState<number>(1);
    const speedMultiplier = SPEED_PRESETS[speedIdx];

    const { puzzleEntry, variantId: resolvedVariantId } = useMemo(
        () => resolvePuzzleSelection(puzzleId, variantId),
        [puzzleId, variantId]
    );
    const resolvedSize = useMemo(() => {
        const found = puzzleEntry.variants.find((v) => v.id === resolvedVariantId);
        return found?.size ?? 3;
    }, [puzzleEntry, resolvedVariantId]);

    const parsedSteps = useMemo(
        () => parseAlgorithm(algorithm, { puzzleKind: puzzleId, size: resolvedSize }),
        [algorithm, puzzleId, resolvedSize]
    );

    const parsedSetupMoves = useMemo(() => {
        if (!setupAlgorithm) return undefined;
        return parseAlgorithm(setupAlgorithm, { puzzleKind: puzzleId, size: resolvedSize }).map(
            (s) => s.move
        );
    }, [setupAlgorithm, puzzleId, resolvedSize]);

    const [playback, setPlayback] = useState<AlgorithmPlaybackState>({
        currentStep: 0,
        totalSteps: parsedSteps.length,
        isPlaying: false,
        isAnimating: false,
    });

    useEffect(() => {
        setPlayback({
            currentStep: 0,
            totalSteps: parsedSteps.length,
            isPlaying: false,
            isAnimating: false,
        });
    }, [parsedSteps.length, algorithm, puzzleId, resolvedVariantId]);

    useEffect(() => {
        if (!lazy) {
            setIsInView(true);
            return undefined;
        }
        const el = cardRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') {
            setIsInView(true);
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry) {
                    setIsInView(entry.isIntersecting);
                }
            },
            { rootMargin: '180px 0px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [lazy]);

    const shouldMountWebGL = isInView && isActivated;

    useEffect(() => {
        if (!shouldMountWebGL) return undefined;
        const container = stageRef.current;
        if (!container) return undefined;

        const controller = new AlgorithmSceneController(container, {
            initialTheme: themeRef.current,
            onStateChange: (next) => setPlayback(next),
        });
        controllerRef.current = controller;

        const resizeObserver =
            typeof ResizeObserver !== 'undefined'
                ? new ResizeObserver(() => controller.resize())
                : null;
        resizeObserver?.observe(container);

        return () => {
            resizeObserver?.disconnect();
            controller.dispose();
            controllerRef.current = null;
        };
    }, [shouldMountWebGL]);

    useEffect(() => {
        const controller = controllerRef.current;
        if (!controller || !shouldMountWebGL) return;

        controller.loadAlgorithm({
            createPuzzle: () => puzzleEntry.createPuzzle(resolvedVariantId).puzzle,
            steps: parsedSteps,
            setupMoves: parsedSetupMoves,
            startFromSolved,
            maskPreset,
            orientation,
            showBackHints,
        });
    }, [
        shouldMountWebGL,
        puzzleEntry,
        resolvedVariantId,
        parsedSteps,
        parsedSetupMoves,
        startFromSolved,
        maskPreset,
        orientation,
        showBackHints,
    ]);

    useEffect(() => {
        controllerRef.current?.setSpeedMultiplier(speedMultiplier);
    }, [speedMultiplier, shouldMountWebGL]);

    useEffect(() => {
        controllerRef.current?.applyTheme(resolvedTheme);
    }, [resolvedTheme]);

    const progressPct =
        playback.totalSteps > 0 ? (playback.currentStep / playback.totalSteps) * 100 : 0;

    return (
        <div
            ref={cardRef}
            className={`alg-player ${compact ? 'alg-player--compact' : ''}`}
            role="region"
            aria-label={title ? `${title} — ${t('player.regionLabel')}` : t('player.regionLabel')}
        >
            {title && (
                <div className="alg-player__header">
                    <span className="alg-player__title">{title}</span>
                    <button
                        type="button"
                        className="alg-player__speed-btn"
                        onClick={() => setSpeedIdx((idx) => (idx + 1) % SPEED_PRESETS.length)}
                        title={t('player.speed')}
                        aria-label={`${t('player.speed')}: ${speedMultiplier}x`}
                    >
                        {speedMultiplier}×
                    </button>
                </div>
            )}

            <div className="alg-player__stage-wrap">
                {shouldMountWebGL ? (
                    <>
                        <div
                            ref={stageRef}
                            className="alg-player__canvas"
                            aria-label={t('player.canvasAria')}
                        />
                        {!title && (
                            <button
                                type="button"
                                className="alg-player__speed-btn alg-player__speed-btn--floating"
                                onClick={() =>
                                    setSpeedIdx((idx) => (idx + 1) % SPEED_PRESETS.length)
                                }
                                title={t('player.speed')}
                                aria-label={`${t('player.speed')}: ${speedMultiplier}x`}
                            >
                                {speedMultiplier}×
                            </button>
                        )}
                    </>
                ) : (
                    <div className="alg-player__placeholder">
                        <button
                            type="button"
                            className="alg-player__activate-btn"
                            onClick={() => {
                                setIsActivated(true);
                                setIsInView(true);
                            }}
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <polygon points="6 4 20 12 6 20 6 4" />
                            </svg>
                            <span>{t('player.load3D')}</span>
                        </button>
                    </div>
                )}
            </div>

            <div className="alg-player__notation" role="group" aria-label={t('player.notation')}>
                {parsedSteps.map((step, index) => {
                    const isDone = index < playback.currentStep;
                    const isNext = index === playback.currentStep;
                    return (
                        <button
                            key={`${step.token}-${index}`}
                            type="button"
                            className={`alg-player__token ${isDone ? 'is-done' : ''} ${
                                isNext ? 'is-next' : ''
                            }`}
                            onClick={() => {
                                if (!isActivated) setIsActivated(true);
                                controllerRef.current?.jumpToStep(index + 1);
                            }}
                            title={t('player.jumpToStep', { step: index + 1 })}
                        >
                            {step.token}
                        </button>
                    );
                })}
            </div>

            <div className="alg-player__controls">
                <button
                    type="button"
                    className="alg-player__btn"
                    disabled={!shouldMountWebGL || (playback.currentStep === 0 && !playback.isPlaying)}
                    onClick={() => controllerRef.current?.reset()}
                    aria-label={t('player.reset')}
                    title={t('player.reset')}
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
                        <path d="M9 14 4 9l5-5" />
                        <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11" />
                    </svg>
                </button>

                <button
                    type="button"
                    className="alg-player__btn"
                    disabled={
                        !shouldMountWebGL || playback.currentStep === 0 || playback.isAnimating
                    }
                    onClick={() => controllerRef.current?.stepBackward()}
                    aria-label={t('player.prev')}
                    title={t('player.prev')}
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="m15 18-6-6 6-6" />
                    </svg>
                </button>

                <button
                    type="button"
                    className="alg-player__btn alg-player__btn--accent"
                    disabled={
                        !shouldMountWebGL ||
                        playback.currentStep >= playback.totalSteps ||
                        playback.isAnimating
                    }
                    onClick={() => controllerRef.current?.stepForward()}
                    aria-label={t('player.next')}
                    title={t('player.next')}
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="m9 18 6-6-6-6" />
                    </svg>
                </button>

                <button
                    type="button"
                    className="alg-player__btn alg-player__btn--primary"
                    disabled={playback.totalSteps === 0}
                    onClick={() => {
                        if (!isActivated) {
                            setIsActivated(true);
                            return;
                        }
                        controllerRef.current?.togglePlay();
                    }}
                    aria-label={playback.isPlaying ? t('player.pause') : t('player.play')}
                    title={playback.isPlaying ? t('player.pause') : t('player.play')}
                >
                    {playback.isPlaying ? (
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <rect x="6" y="4" width="4" height="16" rx="1" />
                            <rect x="14" y="4" width="4" height="16" rx="1" />
                        </svg>
                    ) : (
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <polygon points="6 4 20 12 6 20 6 4" />
                        </svg>
                    )}
                </button>
            </div>

            <div className="alg-player__footer">
                <div className="alg-player__progress-track" aria-hidden="true">
                    <div
                        className="alg-player__progress-fill"
                        style={{ width: `${progressPct}%` }}
                    />
                </div>
                <span className="alg-player__counter">
                    {playback.currentStep}/{playback.totalSteps}
                </span>
            </div>
        </div>
    );
}
