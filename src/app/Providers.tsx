import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import type { RotationSpeedPreset } from '../config/constants';
import {
    type ResolvedTheme,
    THEME_STORAGE_KEY,
    type ThemePreference,
    resolveThemePreference,
} from '../config/themes';
import i18n from '../i18n';
import { SettingsContext, type SettingsContextValue, type SettingsState } from './settingsContext';
import { ThemeContext, type ThemeContextValue } from './themeContext';

const SETTINGS_STORAGE_KEY = 'rubik-settings';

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

function readStoredSettings(): SettingsState {
    const defaults: SettingsState = { autoSnap: true, rotationSpeed: 'normal' };
    try {
        const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (!raw) return defaults;
        const parsed = JSON.parse(raw) as Partial<SettingsState>;
        return {
            autoSnap: typeof parsed.autoSnap === 'boolean' ? parsed.autoSnap : true,
            rotationSpeed:
                parsed.rotationSpeed === 'slow' ||
                parsed.rotationSpeed === 'normal' ||
                parsed.rotationSpeed === 'fast'
                    ? parsed.rotationSpeed
                    : 'normal',
        };
    } catch {
        return defaults;
    }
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
    const [settings, setSettings] = useState<SettingsState>(readStoredSettings);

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

    useEffect(() => {
        const updateHtmlLang = (lng: string) => {
            document.documentElement.lang = lng.slice(0, 2);
        };
        updateHtmlLang(i18n.resolvedLanguage ?? i18n.language ?? 'en');
        i18n.on('languageChanged', updateHtmlLang);
        return () => {
            i18n.off('languageChanged', updateHtmlLang);
        };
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

    const persistSettings = useCallback((next: SettingsState) => {
        try {
            localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
        } catch {
            // Ignore storage errors
        }
    }, []);

    const setAutoSnap = useCallback(
        (autoSnap: boolean) => {
            setSettings((prev) => {
                const next = { ...prev, autoSnap };
                persistSettings(next);
                return next;
            });
        },
        [persistSettings]
    );

    const setRotationSpeed = useCallback(
        (rotationSpeed: RotationSpeedPreset) => {
            setSettings((prev) => {
                const next = { ...prev, rotationSpeed };
                persistSettings(next);
                return next;
            });
        },
        [persistSettings]
    );

    const themeValue = useMemo<ThemeContextValue>(
        () => ({ preference, resolvedTheme, setPreference }),
        [preference, resolvedTheme, setPreference]
    );

    const settingsValue = useMemo<SettingsContextValue>(
        () => ({ ...settings, setAutoSnap, setRotationSpeed }),
        [settings, setAutoSnap, setRotationSpeed]
    );

    return (
        <I18nextProvider i18n={i18n}>
            <ThemeContext.Provider value={themeValue}>
                <SettingsContext.Provider value={settingsValue}>{children}</SettingsContext.Provider>
            </ThemeContext.Provider>
        </I18nextProvider>
    );
}
