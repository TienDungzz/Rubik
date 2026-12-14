import { useTranslation } from 'react-i18next';
import type { ThemePreference } from '../../config/themes';
import { useTheme } from '../../hooks/useTheme';

interface ThemeOption {
    value: ThemePreference;
    labelKey: 'theme.auto' | 'theme.light' | 'theme.dark';
    icon: JSX.Element;
}

const THEME_OPTIONS: readonly ThemeOption[] = [
    {
        value: 'system',
        labelKey: 'theme.auto',
        icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8" />
                <path d="M12 17v4" />
            </svg>
        ),
    },
    {
        value: 'light',
        labelKey: 'theme.light',
        icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
            </svg>
        ),
    },
    {
        value: 'dark',
        labelKey: 'theme.dark',
        icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
        ),
    },
];

export default function ThemeToggle() {
    const { t } = useTranslation('common');
    const { preference, resolvedTheme, setPreference } = useTheme();

    const resolvedLabel = t(`theme.${resolvedTheme}`);

    return (
        <div className="theme-toggle" role="group" aria-label={t('theme.label')}>
            {THEME_OPTIONS.map((option) => {
                const isSelected = preference === option.value;
                const label = t(option.labelKey);
                const ariaLabel =
                    option.value === 'system'
                        ? t('theme.systemTooltip', { theme: resolvedLabel })
                        : t('theme.modeTooltip', { mode: label });

                return (
                    <button
                        key={option.value}
                        type="button"
                        className="theme-toggle__btn"
                        aria-pressed={isSelected}
                        aria-label={ariaLabel}
                        title={ariaLabel}
                        onClick={() => setPreference(option.value)}
                    >
                        {option.icon}
                        <span className="theme-toggle__label">{label}</span>
                    </button>
                );
            })}
        </div>
    );
}
