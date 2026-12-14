import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import {
    type ResolvedTheme,
    THEME_STORAGE_KEY,
    type ThemePreference,
    resolveThemePreference,
} from '../config/themes';
import { ThemeContext, type ThemeContextValue } from './themeContext';

function readStoredPreference(): ThemePreference {
    try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === 'light' || stored === 'dark') {
            return stored;
        }
    } catch {
        // Ignore storage access errors in restricted environments
    }
    return 'system';
}

function getSystemPrefersDark(): boolean {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return true;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function syncDocumentTheme(preference: ThemePreference, resolvedTheme: ResolvedTheme): void {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
        meta.content = preference === 'system' ? 'light dark' : preference;
    }
    document.documentElement.dataset.theme = resolvedTheme;
}

export interface ProvidersProps {
    children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    const [preference, setPreferenceState] = useState<ThemePreference>(readStoredPreference);
    const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(getSystemPrefersDark);

    const resolvedTheme = useMemo(
        () => resolveThemePreference(preference, systemPrefersDark),
        [preference, systemPrefersDark]
    );

    useEffect(() => {
        syncDocumentTheme(preference, resolvedTheme);
    }, [preference, resolvedTheme]);

    useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
            return undefined;
        }
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleMediaChange = (event: MediaQueryListEvent) => {
            setSystemPrefersDark(event.matches);
        };

        mediaQuery.addEventListener('change', handleMediaChange);
        return () => mediaQuery.removeEventListener('change', handleMediaChange);
    }, []);

    useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
            if (event.key !== THEME_STORAGE_KEY) return;
            const next = event.newValue;
            if (next === 'light' || next === 'dark') {
                setPreferenceState(next);
            } else {
                setPreferenceState('system');
            }
        };

        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const setPreference = useCallback((next: ThemePreference) => {
        setPreferenceState(next);
        try {
            if (next === 'system') {
                localStorage.removeItem(THEME_STORAGE_KEY);
            } else {
                localStorage.setItem(THEME_STORAGE_KEY, next);
            }
        } catch {
            // Ignore storage persistence errors
        }
    }, []);

    const value = useMemo<ThemeContextValue>(
        () => ({ preference, resolvedTheme, setPreference }),
        [preference, resolvedTheme, setPreference]
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
