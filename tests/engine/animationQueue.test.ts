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

    it('clears active and queued moves when clear() is called', () => {
        const onCompleteMove = vi.fn();
        const queue = new AnimationQueue<TestMove>({ onCompleteMove });

        queue.enqueue({ id: 'm1', angle: Math.PI / 2 });
        queue.enqueue({ id: 'm2', angle: Math.PI / 2 });
        queue.clear();

        expect(queue.isBusy).toBe(false);
        expect(queue.pendingCount).toBe(0);
        expect(queue.update(1)).toBe(false);
        expect(onCompleteMove).not.toHaveBeenCalled();
    });
});
