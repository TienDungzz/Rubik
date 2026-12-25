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
    private readonly cameraController: CameraController | null = null;
    private readonly raycastController: RaycastController | null = null;
    private readonly clock: THREE.Clock;
    private readonly animationQueue: AnimationQueue<PuzzleMove, LayerRotationContext | undefined>;

    private isPreviewDragging = false;
    private previewPointerId: number | null = null;
    private previewLastX = 0;
    private previewLastY = 0;
    private previewVelX = 0;
    private previewVelY = 0;
    private previewCleanupListeners: (() => void) | null = null;

    private starMesh!: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
    private ambientLight!: THREE.AmbientLight;
    private hemiLight!: THREE.HemisphereLight;
    private spotLight!: THREE.SpotLight;
    private floorPlane!: THREE.Mesh<THREE.PlaneGeometry, THREE.ShadowMaterial>;
    private pedestalGroup: THREE.Group | null = null;
    private pedestalBaseMat: THREE.MeshStandardMaterial | null = null;
    private pedestalTopMat: THREE.MeshStandardMaterial | null = null;
    private pedestalRingMat: THREE.MeshBasicMaterial | null = null;
    private pedestalBeamMat: THREE.MeshBasicMaterial | null = null;
    private pedestalLight: THREE.PointLight | null = null;
    private previewBaseY = 0;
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

        if (previewMode) {
            this.initPreviewObjectDrag();
        } else {
            this.cameraController = new CameraController(this.camera, this.renderer.domElement, {
                autoSnap,
                noZoom: false,
            });

            this.raycastController = new RaycastController({
                camera: this.camera,
                domElement: this.renderer.domElement,
                getTargets: () => (this.puzzle ? this.puzzle.group.children : []),
                onDragStart: () => this.cameraController?.setEnabled(false),
                onDragEnd: () => this.cameraController?.setEnabled(true),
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

        if (this.previewMode) {
            this.initPreviewPedestal();
        }
    }

    private initPreviewPedestal(): void {
        const group = new THREE.Group();

        const baseGeo = new THREE.CylinderGeometry(1.92, 2.15, 0.22, 64);
        this.pedestalBaseMat = new THREE.MeshStandardMaterial({
            color: 0x262933,
            metalness: 0.78,
            roughness: 0.28,
        });
        const baseMesh = new THREE.Mesh(baseGeo, this.pedestalBaseMat);
        group.add(baseMesh);

        const topGeo = new THREE.CylinderGeometry(1.52, 1.62, 0.1, 64);
        this.pedestalTopMat = new THREE.MeshStandardMaterial({
            color: 0xfff7dc,
            emissive: 0xfbbf24,
            emissiveIntensity: 0.85,
            roughness: 0.25,
            metalness: 0.1,
        });
        const topMesh = new THREE.Mesh(topGeo, this.pedestalTopMat);
        topMesh.position.y = 0.11;
        group.add(topMesh);

        const ringGeo = new THREE.TorusGeometry(1.74, 0.038, 16, 64);
        this.pedestalRingMat = new THREE.MeshBasicMaterial({ color: 0xffe49e });
        const ringMesh = new THREE.Mesh(ringGeo, this.pedestalRingMat);
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.position.y = 0.12;
        group.add(ringMesh);

        // Soft vertical-fade golden volumetric light cone
        const beamCanvas = document.createElement('canvas');
        beamCanvas.width = 4;
        beamCanvas.height = 128;
        const bctx = beamCanvas.getContext('2d');
        if (bctx) {
            const grad = bctx.createLinearGradient(0, 128, 0, 0);
            grad.addColorStop(0, 'rgba(255, 232, 163, 0.42)');
            grad.addColorStop(0.45, 'rgba(251, 191, 36, 0.14)');
            grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
            bctx.fillStyle = grad;
            bctx.fillRect(0, 0, 4, 128);
        }
        const beamTexture = new THREE.CanvasTexture(beamCanvas);
        const beamGeo = new THREE.CylinderGeometry(2.15, 1.54, 2.5, 48, 1, true);
        this.pedestalBeamMat = new THREE.MeshBasicMaterial({
            map: beamTexture,
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
            opacity: 0.85,
        });
        const beamMesh = new THREE.Mesh(beamGeo, this.pedestalBeamMat);
        beamMesh.position.y = 1.38;
        group.add(beamMesh);

        this.pedestalLight = new THREE.PointLight(0xfbbf24, 3.2, 8);
        this.pedestalLight.position.set(0, 0.45, 0);
        group.add(this.pedestalLight);

        this.pedestalGroup = group;
        this.scene.add(group);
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

        if (this.pedestalBaseMat && this.pedestalTopMat && this.pedestalBeamMat && this.pedestalRingMat) {
            const isLight = resolvedTheme === 'light';
            this.pedestalBaseMat.color.setHex(isLight ? 0x64748b : 0x262933);
            this.pedestalTopMat.emissiveIntensity = isLight ? 0.55 : 0.85;
            this.pedestalRingMat.color.setHex(isLight ? 0xf59e0b : 0xffe49e);
            this.pedestalBeamMat.blending = isLight
                ? THREE.NormalBlending
                : THREE.AdditiveBlending;
            this.pedestalBeamMat.opacity = isLight ? 0.45 : 0.85;
        }

        this.puzzle?.applyTheme(cfg);
    }

    setAutoSnap(enabled: boolean): void {
        this.cameraController?.setAutoSnap(enabled);
    }

    private initPreviewObjectDrag(): void {
        const dom = this.renderer.domElement;
        dom.style.touchAction = 'none';

        const worldY = new THREE.Vector3(0, 1, 0);
        const camRight = new THREE.Vector3();
        const qY = new THREE.Quaternion();
        const qX = new THREE.Quaternion();

        const onPointerDown = (e: PointerEvent) => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            this.isPreviewDragging = true;
            this.previewPointerId = e.pointerId;
            this.previewLastX = e.clientX;
            this.previewLastY = e.clientY;
            this.previewVelX = 0;
            this.previewVelY = 0;
            dom.setPointerCapture?.(e.pointerId);
        };

        const onPointerMove = (e: PointerEvent) => {
            if (!this.isPreviewDragging || this.previewPointerId !== e.pointerId || !this.puzzle) {
                return;
            }
            const dx = e.clientX - this.previewLastX;
            const dy = e.clientY - this.previewLastY;
            this.previewLastX = e.clientX;
            this.previewLastY = e.clientY;

            const rotY = dx * 0.0085;
            const rotX = dy * 0.0085;
            this.previewVelY = rotY;
            this.previewVelX = rotX;

            camRight.set(1, 0, 0).applyQuaternion(this.camera.quaternion).normalize();
            qY.setFromAxisAngle(worldY, rotY);
            qX.setFromAxisAngle(camRight, rotX);
            this.puzzle.group.quaternion.premultiply(qY).premultiply(qX).normalize();
        };

        const onPointerEnd = (e: PointerEvent) => {
            if (this.previewPointerId !== e.pointerId) return;
            this.isPreviewDragging = false;
            this.previewPointerId = null;
            if (dom.hasPointerCapture?.(e.pointerId)) {
                dom.releasePointerCapture(e.pointerId);
            }
        };

        dom.addEventListener('pointerdown', onPointerDown);
        dom.addEventListener('pointermove', onPointerMove);
        dom.addEventListener('pointerup', onPointerEnd);
        dom.addEventListener('pointercancel', onPointerEnd);

        this.previewCleanupListeners = () => {
            dom.removeEventListener('pointerdown', onPointerDown);
            dom.removeEventListener('pointermove', onPointerMove);
            dom.removeEventListener('pointerup', onPointerEnd);
            dom.removeEventListener('pointercancel', onPointerEnd);
        };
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
        const initialPosDir = this.previewMode
            ? new THREE.Vector3(0.56, 0.34, 0.92).normalize()
            : new THREE.Vector3(0.35, 0.35, 1.0).normalize();
        this.camera.position.copy(
            initialPosDir.multiplyScalar(this.previewMode ? dist * 1.24 : dist)
        );

        if (this.previewMode && this.pedestalGroup) {
            this.isPreviewDragging = false;
            this.previewVelX = 0;
            this.previewVelY = 0;
            puzzle.group.position.set(0, 0, 0);
            const box = new THREE.Box3().setFromObject(puzzle.group);
            const sizeVec = box.getSize(new THREE.Vector3());
            const radius = sizeVec.length() * 0.5;
            const scale = Math.max(0.84, Math.min(1.48, radius / 2.4));
            this.pedestalGroup.scale.setScalar(scale);

            const hoverGap = 0.44 * scale;
            const rawPedestalY = box.min.y - hoverGap;
            const ensembleTop = box.max.y;
            const ensembleBottom = rawPedestalY - 0.14 * scale;
            const centerShiftY = -((ensembleTop + ensembleBottom) * 0.5) + 0.1;

            this.previewBaseY = centerShiftY;
            puzzle.group.position.y = this.previewBaseY;
            puzzle.group.rotation.set(0.14, 0, 0);
            this.pedestalGroup.position.y = rawPedestalY + centerShiftY;
            this.camera.lookAt(0, 0, 0);
        } else {
            this.camera.lookAt(puzzle.group.position);
        }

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
        this.cameraController?.handleResize();
    }

    private startLoop(): void {
        const worldY = new THREE.Vector3(0, 1, 0);
        const camRight = new THREE.Vector3();
        const qY = new THREE.Quaternion();
        const qX = new THREE.Quaternion();

        const tick = () => {
            if (this.isDisposed) return;
            this.frameId = requestAnimationFrame(tick);

            const delta = this.clock.getDelta();
            const elapsed = this.clock.elapsedTime;

            if (this.starMesh.visible) {
                this.starMesh.rotation.y = elapsed * 0.02;
            }
            if (this.previewMode && this.puzzle) {
                // Keep pedestal & camera fixed; spin only the puzzle object above the pedestal
                if (!this.isPreviewDragging) {
                    const hasInertia =
                        Math.abs(this.previewVelX) + Math.abs(this.previewVelY) > 0.0005;
                    if (hasInertia) {
                        camRight.set(1, 0, 0).applyQuaternion(this.camera.quaternion).normalize();
                        qY.setFromAxisAngle(worldY, this.previewVelY);
                        qX.setFromAxisAngle(camRight, this.previewVelX);
                        this.puzzle.group.quaternion.premultiply(qY).premultiply(qX).normalize();
                        this.previewVelX *= 0.91;
                        this.previewVelY *= 0.91;
                    } else if (this.autoRotate) {
                        qY.setFromAxisAngle(worldY, delta * 0.45);
                        this.puzzle.group.quaternion.premultiply(qY).normalize();
                    }
                }
                if (this.autoRotate) {
                    this.puzzle.group.position.y =
                        this.previewBaseY + Math.sin(elapsed * 1.4) * 0.09;
                }
            }
            this.animationQueue.update(delta);
            this.cameraController?.update();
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
        this.previewCleanupListeners?.();
        this.previewCleanupListeners = null;
        this.raycastController?.dispose();
        this.cameraController?.dispose();

        if (this.puzzle) {
            this.scene.remove(this.puzzle.group);
            this.puzzle.dispose();
            this.puzzle = null;
        }

        if (this.pedestalGroup) {
            this.pedestalGroup.traverse((obj) => {
                if (obj instanceof THREE.Mesh) {
                    obj.geometry.dispose();
                }
            });
            this.pedestalBeamMat?.map?.dispose();
            this.pedestalBaseMat?.dispose();
            this.pedestalTopMat?.dispose();
            this.pedestalRingMat?.dispose();
            this.pedestalBeamMat?.dispose();
            this.scene.remove(this.pedestalGroup);
            this.pedestalGroup = null;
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
