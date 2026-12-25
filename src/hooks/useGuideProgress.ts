import { useCallback, useEffect, useState } from 'react';

export const GUIDE_PROGRESS_STORAGE_KEY = 'rubik-guide-progress';

export interface GuideProgressState {
    completedSteps: string[];
    learnedCases: string[];
}

const EMPTY_PROGRESS: GuideProgressState = {
    completedSteps: [],
    learnedCases: [],
};

export function sanitizeProgressState(raw: unknown): GuideProgressState {
    if (!raw || typeof raw !== 'object') {
        return { completedSteps: [], learnedCases: [] };
    }
    const obj = raw as Partial<GuideProgressState>;
    const dedupeStrings = (arr: unknown): string[] => {
        if (!Array.isArray(arr)) return [];
        const seen = new Set<string>();
        for (const item of arr) {
            if (typeof item === 'string' && item.trim().length > 0) {
                seen.add(item);
            }
        }
        return Array.from(seen);
    };

    return {
        completedSteps: dedupeStrings(obj.completedSteps),
        learnedCases: dedupeStrings(obj.learnedCases),
    };
}

export function readGuideProgress(storage?: Pick<Storage, 'getItem'>): GuideProgressState {
    try {
        const target = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
        const raw = target?.getItem(GUIDE_PROGRESS_STORAGE_KEY);
        if (!raw) return EMPTY_PROGRESS;
        return sanitizeProgressState(JSON.parse(raw));
    } catch {
        return EMPTY_PROGRESS;
    }
}

export function writeGuideProgress(
    state: GuideProgressState,
    storage?: Pick<Storage, 'setItem'>
): void {
    try {
        const target = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
        target?.setItem(GUIDE_PROGRESS_STORAGE_KEY, JSON.stringify(state));
    } catch {
        // Ignore storage errors in restricted environments
    }
}

export function toggleIdInList(list: readonly string[], id: string): string[] {
    return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function clearIdsFromList(list: readonly string[], idsToRemove: readonly string[]): string[] {
    const removeSet = new Set(idsToRemove);
    return list.filter((item) => !removeSet.has(item));
}

export interface UseGuideProgressResult {
    completedSteps: readonly string[];
    learnedCases: readonly string[];
    isStepDone: (stepId: string) => boolean;
    isCaseLearned: (caseId: string) => boolean;
    toggleStepDone: (stepId: string) => void;
    toggleCaseLearned: (caseId: string) => void;
    countStepsDone: (stepIds: readonly string[]) => number;
    countCasesLearned: (caseIds: readonly string[]) => number;
    resetItems: (stepIds: readonly string[], caseIds: readonly string[]) => void;
}

export function useGuideProgress(): UseGuideProgressResult {
    const [progress, setProgress] = useState<GuideProgressState>(() => readGuideProgress());

    useEffect(() => {
        if (typeof window === 'undefined') return undefined;
        const handleStorage = (event: StorageEvent) => {
            if (event.key !== GUIDE_PROGRESS_STORAGE_KEY) return;
            setProgress(readGuideProgress());
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const updateProgress = useCallback(
        (updater: (prev: GuideProgressState) => GuideProgressState) => {
            setProgress((prev) => {
                const next = updater(prev);
                writeGuideProgress(next);
                return next;
            });
        },
        []
    );

    const toggleStepDone = useCallback(
        (stepId: string) => {
            updateProgress((prev) => ({
                ...prev,
                completedSteps: toggleIdInList(prev.completedSteps, stepId),
            }));
        },
        [updateProgress]
    );

    const toggleCaseLearned = useCallback(
        (caseId: string) => {
            updateProgress((prev) => ({
                ...prev,
                learnedCases: toggleIdInList(prev.learnedCases, caseId),
            }));
        },
        [updateProgress]
    );

    const resetItems = useCallback(
        (stepIds: readonly string[], caseIds: readonly string[]) => {
            updateProgress((prev) => ({
                completedSteps: clearIdsFromList(prev.completedSteps, stepIds),
                learnedCases: clearIdsFromList(prev.learnedCases, caseIds),
            }));
        },
        [updateProgress]
    );

    const isStepDone = useCallback(
        (stepId: string) => progress.completedSteps.includes(stepId),
        [progress.completedSteps]
    );

    const isCaseLearned = useCallback(
        (caseId: string) => progress.learnedCases.includes(caseId),
        [progress.learnedCases]
    );

    const countStepsDone = useCallback(
        (stepIds: readonly string[]) =>
            stepIds.filter((id) => progress.completedSteps.includes(id)).length,
        [progress.completedSteps]
    );

    const countCasesLearned = useCallback(
        (caseIds: readonly string[]) =>
            caseIds.filter((id) => progress.learnedCases.includes(id)).length,
        [progress.learnedCases]
    );

    return {
        completedSteps: progress.completedSteps,
        learnedCases: progress.learnedCases,
        isStepDone,
        isCaseLearned,
        toggleStepDone,
        toggleCaseLearned,
        countStepsDone,
        countCasesLearned,
        resetItems,
    };
}
