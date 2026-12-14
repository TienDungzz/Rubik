import * as THREE from 'three';

export interface RaycastControllerOptions {
    camera: THREE.Camera;
    domElement: HTMLElement;
    getTargets: () => THREE.Object3D[];
    onDragStart?: () => void;
    onDragEnd?: () => void;
    onDragTwist: (
        hitPiece: THREE.Object3D,
        faceNormalWorld: THREE.Vector3,
        dragDirWorld: THREE.Vector3,
        hitPointWorld: THREE.Vector3
    ) => void;
    dragThresholdPx?: number;
}

interface ActiveDrag {
    pointerId: number;
    hitPiece: THREE.Object3D;
    hitPointWorld: THREE.Vector3;
    faceNormalWorld: THREE.Vector3;
    dragPlane: THREE.Plane;
    startX: number;
    startY: number;
    hasTriggered: boolean;
}

/**
 * Handles direct pointer/touch dragging on 3D puzzle faces to twist layers.
 * Leaves empty-background drags free for CameraController orbit rotation.
 */
export class RaycastController {
    private readonly camera: THREE.Camera;
    private readonly domElement: HTMLElement;
    private readonly getTargets: () => THREE.Object3D[];
    private readonly onDragStart?: () => void;
    private readonly onDragEnd?: () => void;
    private readonly onDragTwist: RaycastControllerOptions['onDragTwist'];
    private readonly dragThresholdPx: number;

    private readonly raycaster = new THREE.Raycaster();
    private readonly ndc = new THREE.Vector2();
    private readonly normalMatrix = new THREE.Matrix3();
    private readonly planeIntersection = new THREE.Vector3();
    private activeDrag: ActiveDrag | null = null;

    private readonly handlePointerDown: (e: PointerEvent) => void;
    private readonly handlePointerMove: (e: PointerEvent) => void;
    private readonly handlePointerUp: (e: PointerEvent) => void;

    constructor({
        camera,
        domElement,
        getTargets,
        onDragStart,
        onDragEnd,
        onDragTwist,
        dragThresholdPx = 16,
    }: RaycastControllerOptions) {
        this.camera = camera;
        this.domElement = domElement;
        this.getTargets = getTargets;
        this.onDragStart = onDragStart;
        this.onDragEnd = onDragEnd;
        this.onDragTwist = onDragTwist;
        this.dragThresholdPx = dragThresholdPx;

        this.handlePointerDown = (e: PointerEvent) => this.onPointerDown(e);
        this.handlePointerMove = (e: PointerEvent) => this.onPointerMove(e);
        this.handlePointerUp = (e: PointerEvent) => this.onPointerUp(e);

        // Use capture phase so we can pause TrackballControls before it starts rotating on piece hits
        this.domElement.addEventListener('pointerdown', this.handlePointerDown, { capture: true });
        window.addEventListener('pointermove', this.handlePointerMove);
        window.addEventListener('pointerup', this.handlePointerUp);
        window.addEventListener('pointercancel', this.handlePointerUp);
    }

    private updateRayFromEvent(e: PointerEvent): void {
        const rect = this.domElement.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        this.ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.ndc, this.camera);
    }

    private onPointerDown(e: PointerEvent): void {
        if (e.button !== 0 && e.pointerType === 'mouse') return;

        this.updateRayFromEvent(e);
        const hits = this.raycaster.intersectObjects(this.getTargets(), false);
        if (hits.length === 0) return;

        const hit = hits[0];
        if (!hit.face) return;

        hit.object.updateMatrixWorld();
        this.normalMatrix.getNormalMatrix(hit.object.matrixWorld);
        const faceNormalWorld = hit.face.normal
            .clone()
            .applyMatrix3(this.normalMatrix)
            .normalize();

        const dragPlane = new THREE.Plane().setFromNormalAndCoplanarPoint(
            faceNormalWorld,
            hit.point
        );

        this.activeDrag = {
            pointerId: e.pointerId,
            hitPiece: hit.object,
            hitPointWorld: hit.point.clone(),
            faceNormalWorld,
            dragPlane,
            startX: e.clientX,
            startY: e.clientY,
            hasTriggered: false,
        };

        this.onDragStart?.();
    }

    private onPointerMove(e: PointerEvent): void {
        if (!this.activeDrag || this.activeDrag.hasTriggered) return;
        if (e.pointerId !== this.activeDrag.pointerId) return;

        const dx = e.clientX - this.activeDrag.startX;
        const dy = e.clientY - this.activeDrag.startY;
        if (Math.hypot(dx, dy) < this.dragThresholdPx) return;

        this.updateRayFromEvent(e);
        const intersected = this.raycaster.ray.intersectPlane(
            this.activeDrag.dragPlane,
            this.planeIntersection
        );
        if (!intersected) return;

        const dragDirWorld = intersected.sub(this.activeDrag.hitPointWorld);
        if (dragDirWorld.lengthSq() < 1e-6) return;

        this.activeDrag.hasTriggered = true;
        this.onDragTwist(
            this.activeDrag.hitPiece,
            this.activeDrag.faceNormalWorld,
            dragDirWorld.normalize(),
            this.activeDrag.hitPointWorld
        );
    }

    private onPointerUp(e: PointerEvent): void {
        if (!this.activeDrag || e.pointerId !== this.activeDrag.pointerId) return;
        this.activeDrag = null;
        this.onDragEnd?.();
    }

    dispose(): void {
        this.domElement.removeEventListener('pointerdown', this.handlePointerDown, {
            capture: true,
        });
        window.removeEventListener('pointermove', this.handlePointerMove);
        window.removeEventListener('pointerup', this.handlePointerUp);
        window.removeEventListener('pointercancel', this.handlePointerUp);
        this.activeDrag = null;
    }
}
