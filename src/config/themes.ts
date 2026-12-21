export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export interface SceneThemeConfig {
    backgroundColor: number;
    fogColor: number;
    fogDensity: number;
    showStars: boolean;
    starColor: number;
    ambientColor: number;
    ambientIntensity: number;
    hemiSkyColor: number;
    hemiGroundColor: number;
    hemiIntensity: number;
    spotColor: number;
    spotIntensity: number;
    floorShadowOpacity: number;
    innerPlasticColor: number;
    mirrorSurfaceColor: number;
    cubeFaceColors: readonly [number, number, number, number, number, number];
    pyraminxFaceColors: readonly [number, number, number, number];
    megaminxFaceColors: readonly number[];
}

export const THEME_STORAGE_KEY = 'rubik-color-scheme';

export const SCENE_THEMES: Record<ResolvedTheme, SceneThemeConfig> = {
    dark: {
        backgroundColor: 0x09090d,
        fogColor: 0x09090d,
        fogDensity: 0.048,
        showStars: true,
        starColor: 0xfef3c7,
        ambientColor: 0xffffff,
        ambientIntensity: 0.68,
        hemiSkyColor: 0xfff7ed,
        hemiGroundColor: 0x1e1e2a,
        hemiIntensity: 0.24,
        spotColor: 0xfffbeb,
        spotIntensity: 1.65,
        floorShadowOpacity: 0.26,
        innerPlasticColor: 0x121318,
        mirrorSurfaceColor: 0xe6c67c,
        // Right (+X), Left (-X), Top (+Y), Bottom (-Y), Front (+Z), Back (-Z)
        cubeFaceColors: [0xf43f5e, 0xfb923c, 0xf8fafc, 0xfacc15, 0x22c55e, 0x3b82f6],
        // Bottom, Right-Back, Left-Back, Front
        pyraminxFaceColors: [0xfacc15, 0x3b82f6, 0xf43f5e, 0x22c55e],
        megaminxFaceColors: [
            0xf8fafc, // Top: Pearl White
            0x64748b, // Bottom: Slate
            0x22c55e, // Upper 0: Emerald
            0xf43f5e, // Upper 1: Crimson
            0x3b82f6, // Upper 2: Royal Blue
            0xfacc15, // Upper 3: Gold Yellow
            0xa855f7, // Upper 4: Violet
            0xf97316, // Lower 0: Tangerine
            0x06b6d4, // Lower 1: Cyan
            0xf472b6, // Lower 2: Rose
            0x84cc16, // Lower 3: Lime
            0xfde68a, // Lower 4: Champagne
        ],
    },
    light: {
        backgroundColor: 0xf4f2ec,
        fogColor: 0xf4f2ec,
        fogDensity: 0.025,
        showStars: false,
        starColor: 0x94a3b8,
        ambientColor: 0xffffff,
        ambientIntensity: 0.9,
        hemiSkyColor: 0xffffff,
        hemiGroundColor: 0xd6d3c9,
        hemiIntensity: 0.48,
        spotColor: 0xfffdf7,
        spotIntensity: 1.22,
        floorShadowOpacity: 0.13,
        innerPlasticColor: 0x232733,
        mirrorSurfaceColor: 0xd4ad5b,
        cubeFaceColors: [0xe11d48, 0xea580c, 0xffffff, 0xeab308, 0x16a34a, 0x2563eb],
        pyraminxFaceColors: [0xeab308, 0x2563eb, 0xe11d48, 0x16a34a],
        megaminxFaceColors: [
            0xffffff, // Top: Pure White
            0x475569, // Bottom: Deep Slate
            0x16a34a, // Upper 0: Green
            0xdc2626, // Upper 1: Red
            0x2563eb, // Upper 2: Blue
            0xeab308, // Upper 3: Yellow
            0x9333ea, // Upper 4: Purple
            0xea580c, // Lower 0: Orange
            0x0891b2, // Lower 1: Cyan
            0xdb2777, // Lower 2: Pink
            0x65a30d, // Lower 3: Lime
            0xd97706, // Lower 4: Amber/Gold
        ],
    },
};

export function resolveThemePreference(
    preference: ThemePreference,
    prefersDark: boolean
): ResolvedTheme {
    if (preference === 'light' || preference === 'dark') {
        return preference;
    }
    return prefersDark ? 'dark' : 'light';
}
