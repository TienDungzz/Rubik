import * as THREE from 'three';
import { type ResolvedTheme, SCENE_THEMES } from '../../config/themes';
import { AnimationQueue } from './AnimationQueue';
import { CameraController } from './CameraController';
import { RaycastController } from './RaycastController';
import type { BasePuzzle } from '../puzzles/BasePuzzle';
import type { AxisName, LayerRotationContext, PuzzleMove, ViewMoveType } from '../types';

export interface SceneManagerOptions {
    initialTheme?: ResolvedTheme;
    autoSnap?: boolean;
    speedRadPerSec?: number;
    previewMode?: boolean;
    autoRotate?: boolean;
    transparentBackground?: boolean;
    onReady?: () => void;
    onSolved?: () => void;
    onHistoryChange?: (moveCount: number) => void;
}

export interface LoadPuzzleOptions {
    scrambleMovesCount?: number;
}

/**
 * Owns the Three.js Scene, Renderer, Lights, CameraController, RaycastController, AnimationQueue, and active puzzle.
 */
export class SceneManager {
    private readonly container: HTMLElement;
    private readonly onReady?: () => void;
    private readonly onSolved?: () => void;
    private isDisposed = false;
    private frameId: number | null = null;
    private puzzle: BasePuzzle | null = null;
    private currentTheme: ResolvedTheme;
    private readonly previewMode: boolean;
    private readonly autoRotate: boolean;
    private readonly transparentBackground: boolean;

    private readonly scene: THREE.Scene;
    private readonly camera: THREE.PerspectiveCamera;
    private readonly renderer: THREE.WebGLRenderer;
    private readonly cameraController: CameraController;
    private readonly raycastController: RaycastController | null = null;
    private readonly clock: THREE.Clock;
    private readonly animationQueue: AnimationQueue<PuzzleMove, LayerRotationContext | undefined>;

    private starMesh!: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
    private ambientLight!: THREE.AmbientLight;
    private hemiLight!: THREE.HemisphereLight;
    private spotLight!: THREE.SpotLight;
    private floorPlane!: THREE.Mesh<THREE.PlaneGeometry, THREE.ShadowMaterial>;
    private readonly handleResize: () => void;

    constructor(
        container: HTMLElement,
        {
            initialTheme = 'dark',
            autoSnap = true,
            speedRadPerSec = 7.5,
            previewMode = false,
            autoRotate = false,
            transparentBackground = false,
            onReady,
            onSolved,
            onHistoryChange,
        }: SceneManagerOptions = {}
    ) {
        this.container = container;
        this.currentTheme = initialTheme;
        this.previewMode = previewMode;
        this.autoRotate = autoRotate;
        this.transparentBackground = transparentBackground;
        this.onReady = onReady;
        this.onSolved = onSolved;

        const themeCfg = SCENE_THEMES[initialTheme];
        this.scene = new THREE.Scene();
        if (!transparentBackground) {
            this.scene.background = new THREE.Color(themeCfg.backgroundColor);
            this.scene.fog = new THREE.FogExp2(themeCfg.fogColor, themeCfg.fogDensity);
        }

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(previewMode ? 48 : 60, width / height, 0.1, 1000);

        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: transparentBackground,
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.shadowMap.enabled = !previewMode;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.container.appendChild(this.renderer.domElement);

        this.cameraController = new CameraController(this.camera, this.renderer.domElement, {
            autoSnap: previewMode ? false : autoSnap,
            noZoom: previewMode,
        });

        if (!previewMode) {
            this.raycastController = new RaycastController({
                camera: this.camera,
                domElement: this.renderer.domElement,
                getTargets: () => (this.puzzle ? this.puzzle.group.children : []),
                onDragStart: () => this.cameraController.setEnabled(false),
                onDragEnd: () => this.cameraController.setEnabled(true),
                onDragTwist: (hitPiece, faceNormalWorld, dragDirWorld, hitPointWorld) => {
                    if (!this.puzzle || this.isDisposed) return;
                    const move = this.puzzle.resolveDragMove(
                        hitPiece,
                        faceNormalWorld,
                        dragDirWorld,
                        hitPointWorld
                    );
                    if (move) {
                        this.animationQueue.enqueue(move);
                    }
                },
            });
        }
        this.clock = new THREE.Clock();

        this.initEnvironment();
        this.applyTheme(initialTheme);

        this.animationQueue = new AnimationQueue<PuzzleMove, LayerRotationContext | undefined>({
            speedRadPerSec,
            onStartMove: (move) => this.puzzle?.beginLayerRotation(move),
            onStepMove: (move, angle, context) => {
                if (context) this.puzzle?.stepLayerRotation(move, angle, context);
            },
            onCompleteMove: (move, context) => {
                if (!context || !this.puzzle) return;
                this.puzzle.endLayerRotation(move, context);
                if (this.puzzle.checkSolved()) {
                    this.onSolved?.();
                }
            },
            onHistoryChange,
        });

        this.handleResize = () => this.resize();
        window.addEventListener('resize', this.handleResize);
        this.startLoop();
    }

    private initEnvironment(): void {
        const starsGeometry = new THREE.BufferGeometry();
        const starsCount = 1000;
        const posArray = new Float32Array(starsCount * 3);
        for (let i = 0; i < starsCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 35;
        }
        starsGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const starsMaterial = new THREE.PointsMaterial({
            size: 0.04,
            color: 0xffffff,
            transparent: true,
            opacity: 0.7,
        });
        this.starMesh = new THREE.Points(starsGeometry, starsMaterial);
        this.scene.add(this.starMesh);

        this.ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(this.ambientLight);

        this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x222233, 0.15);
        this.scene.add(this.hemiLight);

        this.spotLight = new THREE.SpotLight(0xffffff, 1.5);
        this.spotLight.position.set(10, 15, 10);
        this.spotLight.angle = Math.PI / 3;
        this.spotLight.penumbra = 0.5;
        this.spotLight.castShadow = true;
        this.spotLight.shadow.mapSize.width = 2048;
        this.spotLight.shadow.mapSize.height = 2048;
        this.scene.add(this.spotLight);

        this.floorPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(30, 30),
            new THREE.ShadowMaterial({ opacity: 0.22 })
        );
        this.floorPlane.rotation.x = -Math.PI / 2;
        this.floorPlane.receiveShadow = true;
        this.scene.add(this.floorPlane);
    }

    applyTheme(resolvedTheme: ResolvedTheme): void {
        if (this.isDisposed) return;
        this.currentTheme = resolvedTheme;
        const cfg = SCENE_THEMES[resolvedTheme];

        if (!this.transparentBackground) {
            if (this.scene.background instanceof THREE.Color) {
                this.scene.background.setHex(cfg.backgroundColor);
            } else {
                this.scene.background = new THREE.Color(cfg.backgroundColor);
            }

            if (this.scene.fog instanceof THREE.FogExp2) {
                this.scene.fog.color.setHex(cfg.fogColor);
                this.scene.fog.density = cfg.fogDensity;
            }
        }

        this.starMesh.visible = !this.previewMode && cfg.showStars;
        this.starMesh.material.color.setHex(cfg.starColor);

        this.ambientLight.color.setHex(cfg.ambientColor);
        this.ambientLight.intensity = cfg.ambientIntensity;

        this.hemiLight.color.setHex(cfg.hemiSkyColor);
        this.hemiLight.groundColor.setHex(cfg.hemiGroundColor);
        this.hemiLight.intensity = cfg.hemiIntensity;

        this.spotLight.color.setHex(cfg.spotColor);
        this.spotLight.intensity = cfg.spotIntensity;

        this.floorPlane.material.opacity = cfg.floorShadowOpacity;

        this.puzzle?.applyTheme(cfg);
    }

    setAutoSnap(enabled: boolean): void {
        this.cameraController.setAutoSnap(enabled);
    }

    setRotationSpeed(speedRadPerSec: number): void {
        this.animationQueue.speedRadPerSec = speedRadPerSec;
    }

    loadPuzzle(puzzle: BasePuzzle, { scrambleMovesCount }: LoadPuzzleOptions = {}): void {
        this.animationQueue.clear();
        if (this.puzzle) {
            this.scene.remove(this.puzzle.group);
            this.puzzle.dispose();
        }

        this.puzzle = puzzle;
        this.puzzle.applyTheme(SCENE_THEMES[this.currentTheme]);
        this.scene.add(puzzle.group);

        const dist = puzzle.getRecommendedCameraDistance();
        const initialPosDir = new THREE.Vector3(0.35, 0.35, 1.0).normalize();
        this.camera.position.copy(initialPosDir.multiplyScalar(dist));
        this.camera.lookAt(puzzle.group.position);

        this.floorPlane.position.y = puzzle.getFloorOffsetY();
        this.floorPlane.visible = !this.previewMode;

        if (scrambleMovesCount !== 0) {
            puzzle.scramble(scrambleMovesCount);
        }

        this.onReady?.();
    }

    resetOnly(): void {
        if (!this.puzzle || this.isDisposed) return;
        this.animationQueue.clear();
        this.puzzle.reset();
        this.puzzle.applyTheme(SCENE_THEMES[this.currentTheme]);
    }

    resetAndScramble(scrambleMovesCount?: number): void {
        if (!this.puzzle || this.isDisposed) return;
        this.animationQueue.clear();
        this.puzzle.reset();
        this.puzzle.applyTheme(SCENE_THEMES[this.currentTheme]);
        this.puzzle.scramble(scrambleMovesCount);
    }

    undo(): boolean {
        if (!this.puzzle || this.isDisposed) return false;
        return this.animationQueue.undo();
    }

    rotateLayer(axis: AxisName, layerValue: number, angle: number): void {
        if (!this.puzzle || this.isDisposed) return;
        this.animationQueue.enqueue({ axis, layerValue, angle });
    }

    triggerViewMove(moveType: ViewMoveType, isPrimeMove: boolean): void {
        if (!this.puzzle || this.isDisposed) return;
        const move = this.puzzle.resolveViewMove(moveType, isPrimeMove, this.camera.quaternion);
        if (move) {
            this.animationQueue.enqueue(move);
        }
    }

    resize(): void {
        if (this.isDisposed) return;
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
        this.cameraController.handleResize();
    }

    private startLoop(): void {
        const tick = () => {
            if (this.isDisposed) return;
            this.frameId = requestAnimationFrame(tick);

            const delta = this.clock.getDelta();
            const elapsed = this.clock.elapsedTime;

            if (this.starMesh.visible) {
                this.starMesh.rotation.y = elapsed * 0.02;
            }
            if (this.autoRotate && this.puzzle && !this.cameraController.isUserDragging) {
                this.puzzle.group.rotation.y += delta * 0.5;
                this.puzzle.group.rotation.x = Math.sin(elapsed * 0.7) * 0.22;
            }
            this.animationQueue.update(delta);
            this.cameraController.update();
            this.renderer.render(this.scene, this.camera);
        };
        tick();
    }

    dispose(): void {
        if (this.isDisposed) return;
        this.isDisposed = true;

        if (this.frameId !== null) {
            cancelAnimationFrame(this.frameId);
        }
        window.removeEventListener('resize', this.handleResize);
        this.animationQueue.clear();
        this.raycastController?.dispose();
        this.cameraController.dispose();

        if (this.puzzle) {
            this.scene.remove(this.puzzle.group);
            this.puzzle.dispose();
            this.puzzle = null;
        }

        this.starMesh.geometry.dispose();
        this.starMesh.material.dispose();
        this.floorPlane.geometry.dispose();
        this.floorPlane.material.dispose();
        this.spotLight.shadow.map?.dispose();

        if (this.renderer.domElement.parentNode === this.container) {
            this.container.removeChild(this.renderer.domElement);
        }
        this.renderer.dispose();
    }
}
