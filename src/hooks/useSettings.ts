import { useContext } from 'react';
import { SettingsContext, type SettingsContextValue } from '../app/settingsContext';

export function useSettings(): SettingsContextValue {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a Providers/SettingsContext');
    }
    return context;
}
