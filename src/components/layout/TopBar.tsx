import type { ReactNode } from 'react';
import LanguageSwitcher from '../common/LanguageSwitcher';
import ThemeToggle from '../common/ThemeToggle';

export interface TopBarProps {
    leftSlot?: ReactNode;
    rightSlot?: ReactNode;
}

export default function TopBar({ leftSlot, rightSlot }: TopBarProps) {
    return (
        <header className="top-bar">
            <div className="top-bar__slot">{leftSlot}</div>
            <div className="top-bar__slot">
                {rightSlot}
                <LanguageSwitcher />
                <ThemeToggle />
            </div>
        </header>
    );
}
