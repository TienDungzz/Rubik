import { createContext } from 'react';
import type { RotationSpeedPreset } from '../config/constants';

export interface SettingsState {
    autoSnap: boolean;
    rotationSpeed: RotationSpeedPreset;
}

export interface SettingsContextValue extends SettingsState {
    setAutoSnap: (enabled: boolean) => void;
    setRotationSpeed: (speed: RotationSpeedPreset) => void;
}

export const SettingsContext = createContext<SettingsContextValue | null>(null);
