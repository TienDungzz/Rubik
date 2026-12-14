import { useContext } from 'react';
import { ThemeContext, type ThemeContextValue } from '../app/themeContext';

export function useTheme(): ThemeContextValue {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a Providers/ThemeContext');
    }
    return context;
}
