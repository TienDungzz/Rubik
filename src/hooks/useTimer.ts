import { useCallback, useEffect, useRef, useState } from 'react';

export type TimerStatus = 'idle' | 'running' | 'stopped';

export interface UseTimerResult {
    elapsedMs: number;
    status: TimerStatus;
    formattedTime: string;
    start: () => void;
    stop: () => void;
    reset: () => void;
}

export function formatElapsedTime(elapsedMs: number): string {
    const totalTenths = Math.floor(Math.max(0, elapsedMs) / 100);
    const tenths = totalTenths % 10;
    const totalSeconds = Math.floor(totalTenths / 10);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);

    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');
    return `${mm}:${ss}.${tenths}`;
}

export function useTimer(): UseTimerResult {
    const [elapsedMs, setElapsedMs] = useState(0);
    const [status, setStatus] = useState<TimerStatus>('idle');
    const startTimeRef = useRef<number | null>(null);

    useEffect(() => {
        if (status !== 'running') return undefined;

        if (startTimeRef.current === null) {
            startTimeRef.current = performance.now() - elapsedMs;
        }

        const intervalId = window.setInterval(() => {
            if (startTimeRef.current !== null) {
                setElapsedMs(performance.now() - startTimeRef.current);
            }
        }, 100);

        return () => window.clearInterval(intervalId);
    }, [status, elapsedMs]);

    const start = useCallback(() => {
        setStatus((prev) => {
            if (prev === 'running') return prev;
            startTimeRef.current = performance.now();
            return 'running';
        });
    }, []);

    const stop = useCallback(() => {
        setStatus((prev) => {
            if (prev !== 'running') return prev;
            if (startTimeRef.current !== null) {
                setElapsedMs(performance.now() - startTimeRef.current);
            }
            return 'stopped';
        });
    }, []);

    const reset = useCallback(() => {
        startTimeRef.current = null;
        setElapsedMs(0);
        setStatus('idle');
    }, []);

    return {
        elapsedMs,
        status,
        formattedTime: formatElapsedTime(elapsedMs),
        start,
        stop,
        reset,
    };
}
