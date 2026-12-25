import { describe, expect, it } from 'vitest';
import {
    GUIDE_PROGRESS_STORAGE_KEY,
    clearIdsFromList,
    readGuideProgress,
    sanitizeProgressState,
    toggleIdInList,
    writeGuideProgress,
} from '../../src/hooks/useGuideProgress';

function createMemoryStorage() {
    const store = new Map<string, string>();
    return {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
            store.set(key, value);
        },
    };
}

describe('Guide learning progress persistence', () => {
    it('toggles step and algorithm case IDs cleanly without duplicates', () => {
        let list: string[] = [];
        list = toggleIdInList(list, 'oll-57');
        expect(list).toEqual(['oll-57']);

        list = toggleIdInList(list, 'pll-t');
        expect(list).toEqual(['oll-57', 'pll-t']);

        list = toggleIdInList(list, 'oll-57');
        expect(list).toEqual(['pll-t']);
    });

    it('clears only the requested puzzle IDs while preserving other puzzles', () => {
        const remaining = clearIdsFromList(
            ['oll-1', 'oll-57', '2x2-oll-sune', 'pyra-l3e-cw'],
            ['oll-1', 'oll-57']
        );
        expect(remaining).toEqual(['2x2-oll-sune', 'pyra-l3e-cw']);
    });

    it('persists, reads, deduplicates, and recovers gracefully from corrupt storage', () => {
        const storage = createMemoryStorage();
        writeGuideProgress(
            { completedSteps: ['3x3-step-1-cross'], learnedCases: ['oll-27', 'pll-t'] },
            storage
        );

        expect(readGuideProgress(storage)).toEqual({
            completedSteps: ['3x3-step-1-cross'],
            learnedCases: ['oll-27', 'pll-t'],
        });

        expect(
            sanitizeProgressState({
                completedSteps: ['a', 'a', '', 123],
                learnedCases: ['oll-1', 'oll-1', null],
            })
        ).toEqual({
            completedSteps: ['a'],
            learnedCases: ['oll-1'],
        });

        storage.setItem(GUIDE_PROGRESS_STORAGE_KEY, '{invalid-json');
        expect(readGuideProgress(storage)).toEqual({
            completedSteps: [],
            learnedCases: [],
        });
    });
});
