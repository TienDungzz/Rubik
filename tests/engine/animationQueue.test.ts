import { describe, expect, it, vi } from 'vitest';
import { AnimationQueue, type AnimatableMove } from '../../src/engine/core/AnimationQueue';

interface TestMove extends AnimatableMove {
    id: string;
}

describe('AnimationQueue', () => {
    it('executes moves sequentially across delta updates', () => {
        const events: string[] = [];
        const queue = new AnimationQueue<TestMove, { id: string }>({
            speedRadPerSec: Math.PI,
            onStartMove: (move) => {
                events.push(`start:${move.id}`);
                return { id: move.id };
            },
            onStepMove: (move, angle) => {
                events.push(`step:${move.id}:${angle.toFixed(2)}`);
            },
            onCompleteMove: (move, ctx) => {
                events.push(`end:${move.id}:${ctx?.id}`);
            },
        });

        queue.enqueue({ id: 'm1', angle: Math.PI / 2 });
        queue.enqueue({ id: 'm2', angle: -Math.PI / 2 });

        expect(queue.isBusy).toBe(true);
        expect(queue.pendingCount).toBe(2);

        expect(queue.update(0.25)).toBe(false);
        expect(queue.pendingCount).toBe(2);

        expect(queue.update(0.25)).toBe(true);
        expect(queue.pendingCount).toBe(1);

        expect(queue.update(0.6)).toBe(true);
        expect(queue.isBusy).toBe(false);
        expect(queue.pendingCount).toBe(0);

        expect(events).toEqual([
            'start:m1',
            `step:m1:${(Math.PI / 4).toFixed(2)}`,
            `step:m1:${(Math.PI / 2).toFixed(2)}`,
            'end:m1:m1',
            'start:m2',
            `step:m2:${(-Math.PI / 2).toFixed(2)}`,
            'end:m2:m2',
        ]);
    });

    it('records move history and undoes moves in LIFO order', () => {
        const historyCounts: number[] = [];
        const completedAngles: number[] = [];
        const queue = new AnimationQueue<TestMove>({
            speedRadPerSec: 100,
            onHistoryChange: (count) => historyCounts.push(count),
            onCompleteMove: (move) => completedAngles.push(move.angle),
        });

        queue.enqueue({ id: 'm1', angle: Math.PI / 2 });
        queue.enqueue({ id: 'm2', angle: -Math.PI / 2 });
        expect(queue.canUndo).toBe(true);
        expect(queue.historyCount).toBe(2);

        expect(queue.undo()).toBe(true);
        expect(queue.historyCount).toBe(1);
        expect(queue.undo()).toBe(true);
        expect(queue.historyCount).toBe(0);
        expect(queue.undo()).toBe(false);

        while (queue.isBusy) {
            queue.update(1);
        }

        expect(historyCounts).toEqual([1, 2, 1, 0]);
        expect(completedAngles).toEqual([Math.PI / 2, -Math.PI / 2, Math.PI / 2, -Math.PI / 2]);
    });

    it('clears active, queued, and history moves when clear() is called', () => {
        const onCompleteMove = vi.fn();
        const queue = new AnimationQueue<TestMove>({ onCompleteMove });

        queue.enqueue({ id: 'm1', angle: Math.PI / 2 });
        queue.enqueue({ id: 'm2', angle: Math.PI / 2 });
        queue.clear();

        expect(queue.isBusy).toBe(false);
        expect(queue.pendingCount).toBe(0);
        expect(queue.historyCount).toBe(0);
        expect(queue.update(1)).toBe(false);
        expect(onCompleteMove).not.toHaveBeenCalled();
    });

    it('reports isBusy=false inside onCompleteMove when finished and supports chaining next step', () => {
        const busyDuringComplete: boolean[] = [];
        const completed: string[] = [];
        const remaining: TestMove[] = [
            { id: 'step2', angle: Math.PI / 2 },
            { id: 'step3', angle: -Math.PI / 2 },
        ];

        const queue = new AnimationQueue<TestMove>({
            speedRadPerSec: Math.PI,
            onCompleteMove: (move) => {
                completed.push(move.id);
                busyDuringComplete.push(queue.isBusy);
                const next = remaining.shift();
                if (next) {
                    queue.enqueue(next, { recordHistory: false });
                }
            },
        });

        queue.enqueue({ id: 'step1', angle: Math.PI / 2 }, { recordHistory: false });
        expect(queue.update(0.6)).toBe(true);
        expect(queue.update(0.6)).toBe(true);
        expect(queue.update(0.6)).toBe(true);

        expect(completed).toEqual(['step1', 'step2', 'step3']);
        expect(busyDuringComplete).toEqual([false, false, false]);
        expect(queue.isBusy).toBe(false);
        expect(queue.pendingCount).toBe(0);
    });
});
