export interface AnimatableMove {
    angle: number;
}

export interface EnqueueOptions {
    recordHistory?: boolean;
}

export interface AnimationQueueOptions<TMove extends AnimatableMove, TContext> {
    speedRadPerSec?: number;
    onStartMove?: (move: TMove) => TContext;
    onStepMove?: (move: TMove, angle: number, context: TContext | undefined) => void;
    onCompleteMove?: (move: TMove, context: TContext | undefined) => void;
    onHistoryChange?: (historyCount: number) => void;
}

interface ActiveAnimation<TMove extends AnimatableMove, TContext> {
    move: TMove;
    currentAngle: number;
    context: TContext | undefined;
}

/**
 * Sequential delta-time animation queue for puzzle layer rotations.
 * Supports move history & deterministic undo without WebGL dependencies.
 */
export class AnimationQueue<TMove extends AnimatableMove, TContext = unknown> {
    public speedRadPerSec: number;
    private onStartMove?: (move: TMove) => TContext;
    private onStepMove?: (move: TMove, angle: number, context: TContext | undefined) => void;
    private onCompleteMove?: (move: TMove, context: TContext | undefined) => void;
    private onHistoryChange?: (historyCount: number) => void;
    private queue: TMove[] = [];
    private history: TMove[] = [];
    private active: ActiveAnimation<TMove, TContext> | null = null;

    constructor({
        speedRadPerSec = 7.5,
        onStartMove,
        onStepMove,
        onCompleteMove,
        onHistoryChange,
    }: AnimationQueueOptions<TMove, TContext> = {}) {
        this.speedRadPerSec = speedRadPerSec;
        this.onStartMove = onStartMove;
        this.onStepMove = onStepMove;
        this.onCompleteMove = onCompleteMove;
        this.onHistoryChange = onHistoryChange;
    }

    get isBusy(): boolean {
        return this.active !== null || this.queue.length > 0;
    }

    get pendingCount(): number {
        return this.queue.length + (this.active ? 1 : 0);
    }

    get historyCount(): number {
        return this.history.length;
    }

    get canUndo(): boolean {
        return this.history.length > 0;
    }

    enqueue(move: TMove, { recordHistory = true }: EnqueueOptions = {}): void {
        if (recordHistory) {
            this.history.push(move);
            this.onHistoryChange?.(this.history.length);
        }
        this.queue.push(move);
        if (!this.active) {
            this.startNext();
        }
    }

    undo(): boolean {
        const lastMove = this.history.pop();
        if (!lastMove) return false;
        this.onHistoryChange?.(this.history.length);
        this.enqueue({ ...lastMove, angle: -lastMove.angle }, { recordHistory: false });
        return true;
    }

    clear(): void {
        this.queue.length = 0;
        this.active = null;
        if (this.history.length > 0) {
            this.history.length = 0;
            this.onHistoryChange?.(0);
        }
    }

    /**
     * Advances the active move by `deltaSeconds`. Returns true if a move completed this frame.
     */
    update(deltaSeconds: number): boolean {
        if (!this.active) {
            if (this.queue.length === 0) return false;
            this.startNext();
        }
        if (!this.active) return false;

        const { move, currentAngle, context } = this.active;
        const step = Math.sign(move.angle) * this.speedRadPerSec * Math.max(deltaSeconds, 0);
        const nextAngle = currentAngle + step;

        if (Math.abs(nextAngle) < Math.abs(move.angle)) {
            this.active.currentAngle = nextAngle;
            this.onStepMove?.(move, nextAngle, context);
            return false;
        }

        this.onStepMove?.(move, move.angle, context);
        this.active = null;
        this.onCompleteMove?.(move, context);

        if (!this.active && this.queue.length > 0) {
            this.startNext();
        }
        return true;
    }

    private startNext(): void {
        const nextMove = this.queue.shift();
        if (!nextMove) return;
        const context = this.onStartMove ? this.onStartMove(nextMove) : undefined;
        this.active = {
            move: nextMove,
            currentAngle: 0,
            context,
        };
    }
}
