import type * as THREE from 'three';
import { TrackballControls } from 'three/examples/jsm/controls/TrackballControls.js';
import { UP_AXES, findClosestVector, generateCornerAxes } from '../utils/math';

const CORNER_AXES = generateCornerAxes(1.0, 0.35);

export interface CameraControllerOptions {
    autoSnap?: boolean;
    noZoom?: boolean;
}

/**
 * Wraps Three.js TrackballControls with optional isometric corner snapping when idle.
 */
export class CameraController {
    private readonly camera: THREE.PerspectiveCamera;
    private readonly domElement: HTMLElement;
    private readonly controls: TrackballControls;
    public autoSnap: boolean;
    private isDragging = false;
    private readonly handlePointerDown: () => void;
    private readonly handlePointerUp: () => void;

    constructor(
        camera: THREE.PerspectiveCamera,
        domElement: HTMLElement,
        { autoSnap = true, noZoom = false }: CameraControllerOptions = {}
    ) {
        this.camera = camera;
        this.domElement = domElement;
        this.autoSnap = autoSnap;

        this.controls = new TrackballControls(camera, domElement);
        this.controls.rotateSpeed = 3.5;
        this.controls.noPan = true;
        this.controls.noZoom = noZoom;
        this.controls.dynamicDampingFactor = 0.1;
        this.controls.minDistance = 3;
        this.controls.maxDistance = 24;

        this.handlePointerDown = () => {
            if (this.controls.enabled) {
                this.isDragging = true;
            }
        };
        this.handlePointerUp = () => {
            this.isDragging = false;
        };

        this.domElement.addEventListener('pointerdown', this.handlePointerDown);
        window.addEventListener('pointerup', this.handlePointerUp);
    }

    setEnabled(enabled: boolean): void {
        this.controls.enabled = enabled;
        if (!enabled) {
            this.isDragging = false;
        }
    }

    setAutoSnap(enabled: boolean): void {
        this.autoSnap = enabled;
    }

    get isUserDragging(): boolean {
        return this.isDragging;
    }

    update(): void {
        if (this.autoSnap && !this.isDragging && this.controls.enabled) {
            const closestUp = findClosestVector(this.camera.up, UP_AXES);
            if (closestUp) {
                this.camera.up.lerp(closestUp, 0.08).normalize();
            }

            const dist = this.camera.position.length();
            if (dist > 0) {
                const posDir = this.camera.position.clone().normalize();
                const closestCorner = findClosestVector(posDir, CORNER_AXES);
                if (closestCorner) {
                    posDir.lerp(closestCorner, 0.08).normalize();
                    this.camera.position.copy(posDir.multiplyScalar(dist));
                }
            }
        }

        this.controls.update();
    }

    handleResize(): void {
        this.controls.handleResize();
    }

    dispose(): void {
        this.domElement.removeEventListener('pointerdown', this.handlePointerDown);
        window.removeEventListener('pointerup', this.handlePointerUp);
        this.controls.dispose();
    }
}
