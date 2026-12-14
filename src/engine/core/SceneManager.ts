import * as THREE from 'three';
import { AnimationQueue } from './AnimationQueue';
import { CameraController } from './CameraController';
import type { BasePuzzle } from '../puzzles/BasePuzzle';
import type { AxisName, LayerRotationContext, PuzzleMove, ViewMoveType } from '../types';

export interface SceneManagerOptions {
    onReady?: () => void;
    onSolved?: () => void;
}

export interface LoadPuzzleOptions {
    scrambleMovesCount?: number;
}

/**
 * Owns the Three.js Scene, Renderer, Lights, CameraController, AnimationQueue, and active puzzle.
 */
export class SceneManager {
    private readonly container: HTMLElement;
    private readonly onReady?: () => void;
    private readonly onSolved?: () => void;
    private isDisposed = false;
    private frameId: number | null = null;
    private puzzle: BasePuzzle | null = null;

    private readonly scene: THREE.Scene;
    private readonly camera: THREE.PerspectiveCamera;
    private readonly renderer: THREE.WebGLRenderer;
    private readonly cameraController: CameraController;
    private readonly clock: THREE.Clock;
    private readonly animationQueue: AnimationQueue<PuzzleMove, LayerRotationContext | undefined>;

    private starMesh!: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
    private ambientLight!: THREE.AmbientLight;
    private spotLight!: THREE.SpotLight;
    private floorPlane!: THREE.Mesh<THREE.PlaneGeometry, THREE.ShadowMaterial>;
    private readonly handleResize: () => void;

    constructor(container: HTMLElement, { onReady, onSolved }: SceneManagerOptions = {}) {
        this.container = container;
        this.onReady = onReady;
        this.onSolved = onSolved;

        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x050505, 0.06);

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.container.appendChild(this.renderer.domElement);

        this.cameraController = new CameraController(this.camera, this.renderer.domElement);
        this.clock = new THREE.Clock();

        this.initEnvironment();

        this.animationQueue = new AnimationQueue<PuzzleMove, LayerRotationContext | undefined>({
            speedRadPerSec: 7.5,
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
            new THREE.ShadowMaterial({ opacity: 0.2 })
        );
        this.floorPlane.rotation.x = -Math.PI / 2;
        this.floorPlane.receiveShadow = true;
        this.scene.add(this.floorPlane);
    }

    loadPuzzle(puzzle: BasePuzzle, { scrambleMovesCount }: LoadPuzzleOptions = {}): void {
        this.animationQueue.clear();
        if (this.puzzle) {
            this.scene.remove(this.puzzle.group);
            this.puzzle.dispose();
        }

        this.puzzle = puzzle;
        this.scene.add(puzzle.group);

        const dist = puzzle.getRecommendedCameraDistance();
        const initialPosDir = new THREE.Vector3(0.35, 0.35, 1.0).normalize();
        this.camera.position.copy(initialPosDir.multiplyScalar(dist));
        this.camera.lookAt(puzzle.group.position);

        this.floorPlane.position.y = puzzle.getFloorOffsetY();

        if (scrambleMovesCount !== 0) {
            puzzle.scramble(scrambleMovesCount);
        }

        this.onReady?.();
    }

    resetAndScramble(scrambleMovesCount?: number): void {
        if (!this.puzzle || this.isDisposed) return;
        this.animationQueue.clear();
        this.puzzle.reset();
        this.puzzle.scramble(scrambleMovesCount);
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

            this.starMesh.rotation.y = elapsed * 0.02;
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
