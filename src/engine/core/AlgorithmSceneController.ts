import * as THREE from 'three';
import type { ResolvedTheme } from '../../config/themes';
import { SCENE_THEMES } from '../../config/themes';
import {
    applyStickerMask,
    buildBackFaceHintGroup,
    disposeBackFaceHintGroup,
    invertSteps,
} from '../notation';
import type {
    AppliedStickerMask,
    ParsedMoveStep,
    PuzzleOrientation,
    StickerMaskPreset,
} from '../notation';
import type { BasePuzzle } from '../puzzles/BasePuzzle';
import type { LayerRotationContext, PuzzleMove } from '../types';
import { AnimationQueue } from './AnimationQueue';
import { CameraController } from './CameraController';

export interface AlgorithmPlaybackState {
    currentStep: number;
    totalSteps: number;
    isPlaying: boolean;
    isAnimating: boolean;
}

export interface AlgorithmLoadConfig {
    createPuzzle: () => BasePuzzle;
    steps: readonly ParsedMoveStep[];
    /**
     * Optional explicit setup moves applied from solved state before step 0.
     * When omitted, automatically applies the exact inverse of `steps` (Ruwix/Roofpig behavior).
     */
    setupMoves?: readonly PuzzleMove[];
    /** When true and `setupMoves` is omitted, starts from solved state instead of inverse setup. */
    startFromSolved?: boolean;
    maskPreset?: StickerMaskPreset;
    orientation?: PuzzleOrientation;
    showBackHints?: boolean;
}

export interface AlgorithmSceneControllerOptions {
    initialTheme?: ResolvedTheme;
    baseSpeedRadPerSec?: number;
    stepPauseMs?: number;
    onStateChange?: (state: AlgorithmPlaybackState) => void;
}

interface QueuedPlaybackMove extends PuzzleMove {
    stepDelta: 1 | -1;
}

/**
 * Pure Three.js controller for interactive Ruwix-style step-by-step 3D algorithm playback.
 * Handles inverse setup, sticker masking, back-face hint tiles, play/pause, stepping, and jumping.
 */
export class AlgorithmSceneController {
    private readonly container: HTMLElement;
    private readonly onStateChange?: (state: AlgorithmPlaybackState) => void;
    private readonly baseSpeedRadPerSec: number;
    private readonly stepPauseMs: number;

    private readonly scene: THREE.Scene;
    private readonly camera: THREE.PerspectiveCamera;
    private readonly renderer: THREE.WebGLRenderer;
    private readonly cameraController: CameraController;
    private readonly clock: THREE.Clock;
    private readonly animationQueue: AnimationQueue<
        QueuedPlaybackMove,
        LayerRotationContext | undefined
    >;

    private readonly ambientLight: THREE.AmbientLight;
    private readonly hemiLight: THREE.HemisphereLight;
    private readonly keyLight: THREE.DirectionalLight;
    private readonly fillLight: THREE.DirectionalLight;

    private currentTheme: ResolvedTheme;
    private config: AlgorithmLoadConfig | null = null;
    private puzzle: BasePuzzle | null = null;
    private appliedMask: AppliedStickerMask | null = null;
    private hintGroup: THREE.Group | null = null;

    private currentStep = 0;
    private isPlaying = false;
    private playTimerId: number | null = null;
    private frameId: number | null = null;
    private isDisposed = false;
    private readonly handleWindowResize: () => void;

    constructor(
        container: HTMLElement,
        {
            initialTheme = 'dark',
            baseSpeedRadPerSec = 6.2,
            stepPauseMs = 170,
            onStateChange,
        }: AlgorithmSceneControllerOptions = {}
    ) {
        this.container = container;
        this.currentTheme = initialTheme;
        this.baseSpeedRadPerSec = baseSpeedRadPerSec;
        this.stepPauseMs = stepPauseMs;
        this.onStateChange = onStateChange;

        this.scene = new THREE.Scene();

        const width = container.clientWidth || 260;
        const height = container.clientHeight || 240;
        this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.container.appendChild(this.renderer.domElement);

        this.cameraController = new CameraController(this.camera, this.renderer.domElement, {
            autoSnap: false,
            noZoom: true,
        });

        this.ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
        this.scene.add(this.ambientLight);

        this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 0.4);
        this.scene.add(this.hemiLight);

        this.keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
        this.keyLight.position.set(8, 12, 10);
        this.scene.add(this.keyLight);

        this.fillLight = new THREE.DirectionalLight(0xfff7ed, 0.45);
        this.fillLight.position.set(-8, -4, -6);
        this.scene.add(this.fillLight);

        this.clock = new THREE.Clock();

        this.animationQueue = new AnimationQueue<
            QueuedPlaybackMove,
            LayerRotationContext | undefined
        >({
            speedRadPerSec: baseSpeedRadPerSec,
            onStartMove: (move) => {
                this.setHintsVisible(false);
                return this.puzzle?.beginLayerRotation(move);
            },
            onStepMove: (move, angle, context) => {
                if (context) {
                    this.puzzle?.stepLayerRotation(move, angle, context);
                }
            },
            onCompleteMove: (move, context) => {
                if (!context || !this.puzzle) return;
                this.puzzle.endLayerRotation(move, context);
                this.currentStep = Math.max(
                    0,
                    Math.min(this.config?.steps.length ?? 0, this.currentStep + move.stepDelta)
                );
                this.refreshBackFaceHints();
                this.emitState();

                if (this.isPlaying && !this.animationQueue.isBusy) {
                    this.scheduleNextPlayStep();
                }
            },
        });

        this.applyLightTheme(initialTheme);
        this.handleWindowResize = () => this.resize();
        window.addEventListener('resize', this.handleWindowResize);
        this.startLoop();
    }

    loadAlgorithm(config: AlgorithmLoadConfig): void {
        if (this.isDisposed) return;
        this.stopAutoPlay();
        this.animationQueue.clear();
        this.config = config;
        this.currentStep = 0;
        this.rebuildPuzzleAtStep(0, true);
        this.emitState();
    }

    stepForward(): void {
        if (this.isDisposed || !this.config || this.animationQueue.isBusy) return;
        this.stopAutoPlay();
        this.enqueueForwardStep();
    }

    stepBackward(): void {
        if (this.isDisposed || !this.config || this.animationQueue.isBusy) return;
        this.stopAutoPlay();
        if (this.currentStep <= 0) return;

        const targetMove = this.config.steps[this.currentStep - 1].move;
        this.animationQueue.enqueue(
            { ...targetMove, angle: -targetMove.angle, stepDelta: -1 },
            { recordHistory: false }
        );
        this.emitState();
    }

    reset(): void {
        if (this.isDisposed || !this.config) return;
        this.stopAutoPlay();
        this.animationQueue.clear();
        this.currentStep = 0;
        this.rebuildPuzzleAtStep(0, false);
        this.emitState();
    }

    jumpToStep(targetStep: number): void {
        if (this.isDisposed || !this.config) return;
        const clamped = Math.max(0, Math.min(this.config.steps.length, targetStep));
        this.stopAutoPlay();
        this.animationQueue.clear();
        this.currentStep = clamped;
        this.rebuildPuzzleAtStep(clamped, false);
        this.emitState();
    }

    play(): void {
        if (this.isDisposed || !this.config || this.config.steps.length === 0) return;
        if (this.isPlaying) return;

        if (this.currentStep >= this.config.steps.length) {
            this.animationQueue.clear();
            this.currentStep = 0;
            this.rebuildPuzzleAtStep(0, false);
        }

        this.isPlaying = true;
        this.emitState();
        if (!this.animationQueue.isBusy) {
            this.enqueueForwardStep();
        }
    }

    pause(): void {
        if (this.isDisposed) return;
        this.stopAutoPlay();
        this.emitState();
    }

    togglePlay(): void {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    setSpeedMultiplier(multiplier: number): void {
        const safe = Math.max(0.4, Math.min(2.5, multiplier));
        this.animationQueue.speedRadPerSec = this.baseSpeedRadPerSec * safe;
    }

    applyTheme(resolvedTheme: ResolvedTheme): void {
        if (this.isDisposed) return;
        this.currentTheme = resolvedTheme;
        this.applyLightTheme(resolvedTheme);

        if (this.config && !this.animationQueue.isBusy) {
            this.rebuildPuzzleAtStep(this.currentStep, false);
        }
    }

    resize(): void {
        if (this.isDisposed) return;
        const width = this.container.clientWidth || 260;
        const height = this.container.clientHeight || 240;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
        this.cameraController.handleResize();
    }

    private applyLightTheme(resolvedTheme: ResolvedTheme): void {
        const cfg = SCENE_THEMES[resolvedTheme];
        this.ambientLight.intensity = resolvedTheme === 'light' ? 0.96 : 0.82;
        this.hemiLight.groundColor.setHex(cfg.hemiGroundColor);
        this.keyLight.intensity = resolvedTheme === 'light' ? 0.95 : 1.15;
    }

    private enqueueForwardStep(): void {
        if (!this.config || this.currentStep >= this.config.steps.length) {
            this.stopAutoPlay();
            this.emitState();
            return;
        }
        const nextMove = this.config.steps[this.currentStep].move;
        this.animationQueue.enqueue(
            { ...nextMove, stepDelta: 1 },
            { recordHistory: false }
        );
        this.emitState();
    }

    private scheduleNextPlayStep(): void {
        if (!this.isPlaying || !this.config) return;
        if (this.currentStep >= this.config.steps.length) {
            this.stopAutoPlay();
            this.emitState();
            return;
        }
        this.clearPlayTimer();
        this.playTimerId = window.setTimeout(() => {
            this.playTimerId = null;
            if (!this.isDisposed && this.isPlaying && !this.animationQueue.isBusy) {
                this.enqueueForwardStep();
            }
        }, this.stepPauseMs);
    }

    private stopAutoPlay(): void {
        this.isPlaying = false;
        this.clearPlayTimer();
    }

    private clearPlayTimer(): void {
        if (this.playTimerId !== null) {
            window.clearTimeout(this.playTimerId);
            this.playTimerId = null;
        }
    }

    private rebuildPuzzleAtStep(stepIndex: number, resetCamera: boolean): void {
        if (!this.config) return;

        this.clearCurrentPuzzle();

        const puzzle = this.config.createPuzzle();
        this.appliedMask = applyStickerMask(
            puzzle,
            {
                preset: this.config.maskPreset ?? 'full',
                orientation: this.config.orientation ?? 'yellow-up',
            },
            this.currentTheme
        );

        const initialSetup =
            this.config.setupMoves ??
            (this.config.startFromSolved ? [] : invertSteps(this.config.steps));

        for (const move of initialSetup) {
            puzzle.applyMoveInstant(move);
        }
        for (let i = 0; i < stepIndex && i < this.config.steps.length; i++) {
            puzzle.applyMoveInstant(this.config.steps[i].move);
        }

        this.puzzle = puzzle;
        this.scene.add(puzzle.group);

        if (resetCamera) {
            const dist = puzzle.getRecommendedCameraDistance() * 0.96;
            const viewDir = new THREE.Vector3(0.62, 0.56, 0.85).normalize();
            this.camera.position.copy(viewDir.multiplyScalar(dist));
            this.camera.up.set(0, 1, 0);
            this.camera.lookAt(0, 0, 0);
        }

        this.refreshBackFaceHints();
    }

    private refreshBackFaceHints(): void {
        this.clearHints();
        if (!this.puzzle || !this.config?.showBackHints) return;
        this.hintGroup = buildBackFaceHintGroup(this.puzzle);
        this.scene.add(this.hintGroup);
    }

    private setHintsVisible(visible: boolean): void {
        if (this.hintGroup) {
            this.hintGroup.visible = visible;
        }
    }

    private clearHints(): void {
        if (this.hintGroup) {
            this.scene.remove(this.hintGroup);
            disposeBackFaceHintGroup(this.hintGroup);
            this.hintGroup = null;
        }
    }

    private clearCurrentPuzzle(): void {
        this.clearHints();
        if (this.puzzle) {
            this.scene.remove(this.puzzle.group);
            this.puzzle.dispose();
            this.puzzle = null;
        }
        if (this.appliedMask) {
            this.appliedMask.dispose();
            this.appliedMask = null;
        }
    }

    private emitState(): void {
        this.onStateChange?.({
            currentStep: this.currentStep,
            totalSteps: this.config?.steps.length ?? 0,
            isPlaying: this.isPlaying,
            isAnimating: this.animationQueue.isBusy,
        });
    }

    private startLoop(): void {
        const tick = () => {
            if (this.isDisposed) return;
            this.frameId = requestAnimationFrame(tick);

            const delta = this.clock.getDelta();
            this.animationQueue.update(delta);
            this.cameraController.update();
            this.renderer.render(this.scene, this.camera);
        };
        tick();
    }

    dispose(): void {
        if (this.isDisposed) return;
        this.isDisposed = true;

        this.stopAutoPlay();
        if (this.frameId !== null) {
            cancelAnimationFrame(this.frameId);
        }
        window.removeEventListener('resize', this.handleWindowResize);
        this.animationQueue.clear();
        this.cameraController.dispose();
        this.clearCurrentPuzzle();

        if (this.renderer.domElement.parentNode === this.container) {
            this.container.removeChild(this.renderer.domElement);
        }
        this.renderer.dispose();
    }
}
