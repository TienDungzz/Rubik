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
        backgroundColor: 0x050505,
        fogColor: 0x050505,
        fogDensity: 0.06,
        showStars: true,
        starColor: 0xffffff,
        ambientColor: 0xffffff,
        ambientIntensity: 0.6,
        hemiSkyColor: 0xffffff,
        hemiGroundColor: 0x222233,
        hemiIntensity: 0.15,
        spotColor: 0xffffff,
        spotIntensity: 1.5,
        floorShadowOpacity: 0.22,
        innerPlasticColor: 0x111111,
        mirrorSurfaceColor: 0xdbe4ee,
        // Right (+X), Left (-X), Top (+Y), Bottom (-Y), Front (+Z), Back (-Z)
        cubeFaceColors: [0xff4d4d, 0xffa500, 0xffffff, 0xffff00, 0x00ff00, 0x0000ff],
        // Bottom, Right-Back, Left-Back, Front
        pyraminxFaceColors: [0xffff00, 0x0000ff, 0xff4d4d, 0x00ff00],
        megaminxFaceColors: [
            0xffffff, // Top: White
            0x64748b, // Bottom: Slate
            0x22c55e, // Upper 0: Green
            0xef4444, // Upper 1: Red
            0x2563eb, // Upper 2: Blue
            0xfacc15, // Upper 3: Yellow
            0xa855f7, // Upper 4: Purple
            0xf97316, // Lower 0: Orange
            0x06b6d4, // Lower 1: Cyan
            0xf472b6, // Lower 2: Pink
            0x84cc16, // Lower 3: Lime
            0xfde68a, // Lower 4: Cream
        ],
    },
    light: {
        backgroundColor: 0xeef2f7,
        fogColor: 0xeef2f7,
        fogDensity: 0.03,
        showStars: false,
        starColor: 0x94a3b8,
        ambientColor: 0xffffff,
        ambientIntensity: 0.85,
        hemiSkyColor: 0xffffff,
        hemiGroundColor: 0xcbd5e1,
        hemiIntensity: 0.45,
        spotColor: 0xffffff,
        spotIntensity: 1.15,
        floorShadowOpacity: 0.12,
        innerPlasticColor: 0x2d3748,
        mirrorSurfaceColor: 0x94a3b8,
        cubeFaceColors: [0xef4444, 0xf97316, 0xf8fafc, 0xeab308, 0x22c55e, 0x2563eb],
        pyraminxFaceColors: [0xeab308, 0x2563eb, 0xef4444, 0x22c55e],
        megaminxFaceColors: [
            0xf8fafc, // Top: Soft White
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
