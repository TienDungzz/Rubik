import * as THREE from 'three';
import type { SceneThemeConfig } from '../../config/themes';
import type { AxisName, LayerRotationContext, PuzzleMove, ViewMoveType } from '../types';

/**
 * Abstract base class for all 3D twisty puzzles.
 */
export abstract class BasePuzzle {
    public readonly group: THREE.Group;

    constructor() {
        this.group = new THREE.Group();
    }

    /**
     * Populates `this.group` with the puzzle's 3D pieces.
     */
    abstract buildPieces(): void;

    /**
     * Selects pieces belonging to a rotatable slice.
     */
    abstract selectLayerPieces(axis: AxisName, layerValue: number): THREE.Object3D[];

    /**
     * Generates a valid scramble move sequence.
     */
    abstract getScrambleMoves(count?: number): PuzzleMove[];

    /**
     * Returns recommended camera distance from origin based on puzzle dimensions.
     */
    getRecommendedCameraDistance(): number {
        return 8;
    }

    /**
     * Returns Y-offset for the shadow floor plane below the puzzle.
     */
    getFloorOffsetY(): number {
        return -4.5;
    }

    /**
     * Attaches the target slice to a temporary pivot group for animated rotation.
     */
    beginLayerRotation(move: PuzzleMove): LayerRotationContext {
        const activePieces = this.selectLayerPieces(move.axis, move.layerValue);
        const pivot = new THREE.Group();
        this.group.add(pivot);
        for (const piece of activePieces) {
            pivot.attach(piece);
        }
        return { pivot, activePieces };
    }

    /**
     * Updates the rotation angle on the active pivot.
     */
    stepLayerRotation(move: PuzzleMove, angle: number, context: LayerRotationContext): void {
        context.pivot.rotation[move.axis] = angle;
    }

    /**
     * Finalizes the rotation, re-attaches pieces back to `this.group`, and snaps transforms.
     */
    endLayerRotation(move: PuzzleMove, context: LayerRotationContext): void {
        const { pivot, activePieces } = context;
        pivot.rotation[move.axis] = move.angle;
        pivot.updateMatrixWorld();

        for (const piece of activePieces) {
            this.group.attach(piece);
        }
        this.group.remove(pivot);
        this.finalizePositions();
    }

    /**
     * Applies a move immediately without animation (used for scrambling & headless tests).
     */
    applyMoveInstant(move: PuzzleMove): void {
        const context = this.beginLayerRotation(move);
        this.stepLayerRotation(move, move.angle, context);
        this.endLayerRotation(move, context);
    }

    /**
     * Scrambles the puzzle immediately.
     */
    scramble(count?: number): void {
        const moves = this.getScrambleMoves(count);
        for (const move of moves) {
            this.applyMoveInstant(move);
        }
    }

    /**
     * Translates a view-relative UI move (e.g. 'u', 'd', 'l', 'r') to a concrete puzzle move.
     */
    abstract resolveViewMove(
        moveType: ViewMoveType,
        isPrimeMove: boolean,
        cameraQuaternion: THREE.Quaternion
    ): PuzzleMove | null;

    /**
     * Snaps floating-point drift on pieces after rotation.
     */
    finalizePositions(): void {}

    /**
     * Returns true if the puzzle is currently in a solved state.
     */
    abstract checkSolved(): boolean;

    /**
     * Resets the puzzle to solved state.
     */
    reset(): void {
        this.disposeResources();
        this.group.clear();
        this.buildPieces();
    }

    /**
     * Updates puzzle material palette dynamically when the active 3D theme changes.
     */
    applyTheme(_theme: SceneThemeConfig): void {}

    /**
     * Disposes geometries and materials owned by the puzzle.
     */
    protected disposeResources(): void {}

    dispose(): void {
        this.disposeResources();
        this.group.clear();
    }
}
