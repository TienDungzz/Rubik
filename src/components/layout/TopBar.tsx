import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SettingsModal from '../settings/SettingsModal';

export interface TopBarProps {
    leftSlot?: ReactNode;
    centerSlot?: ReactNode;
    rightSlot?: ReactNode;
    showGameplaySettings?: boolean;
}

export default function TopBar({
    leftSlot,
    centerSlot,
    rightSlot,
    showGameplaySettings = false,
}: TopBarProps) {
    const { t } = useTranslation('play');
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    return (
        <>
            <header className="top-bar">
                <div className="top-bar__slot top-bar__slot--left">{leftSlot}</div>
                <div className="top-bar__slot top-bar__slot--center">{centerSlot}</div>
                <div className="top-bar__slot top-bar__slot--right">
                    {rightSlot}
                    <button
                        type="button"
                        className="settings-trigger-btn"
                        onClick={() => setIsSettingsOpen(true)}
                        aria-label={t('settings.title')}
                        title={t('settings.title')}
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                        </svg>
                    </button>
                </div>
            </header>

            <SettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                showGameplaySettings={showGameplaySettings}
            />
        </>
    );
}
