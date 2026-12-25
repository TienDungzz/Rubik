import { BIG_CUBES_GUIDE } from './bigCubes';
import { CUBE_2X2_GUIDE } from './cube2x2';
import { CUBE_3X3_GUIDE } from './cube3x3';
import { MEGAMINX_GUIDE } from './megaminx';
import { MIRROR_CUBE_GUIDE } from './mirrorCube';
import { PYRAMINX_GUIDE } from './pyraminx';
import { SKEWB_GUIDE } from './skewb';
import type { GuideSlug, LocalizedText, PuzzleGuideConfig } from './types';

export function pickLocalized(text: LocalizedText, language: string): string {
    return language.toLowerCase().startsWith('vi') ? text.vi : text.en;
}

export function getGuideSlugForSelection(puzzleId: string, variantId?: string | null): GuideSlug {
    switch (puzzleId) {
        case 'cube':
            if (variantId === '2') return '2x2';
            if (variantId === '4' || variantId === '5') return 'big-cubes';
            return '3x3';
        case 'mirror':
            return 'mirror';
        case 'pyraminx':
            return 'pyraminx';
        case 'skewb':
            return 'skewb';
        case 'megaminx':
            return 'megaminx';
        default:
            return '3x3';
    }
}

export const PUZZLE_GUIDES: readonly PuzzleGuideConfig[] = [
    CUBE_3X3_GUIDE,
    CUBE_2X2_GUIDE,
    BIG_CUBES_GUIDE,
    MIRROR_CUBE_GUIDE,
    PYRAMINX_GUIDE,
    SKEWB_GUIDE,
    MEGAMINX_GUIDE,
];

export const PUZZLE_GUIDE_MAP: Record<GuideSlug, PuzzleGuideConfig> = Object.fromEntries(
    PUZZLE_GUIDES.map((g) => [g.slug, g])
) as Record<GuideSlug, PuzzleGuideConfig>;

export function resolvePuzzleGuide(slug: string | undefined): PuzzleGuideConfig {
    if (slug && slug in PUZZLE_GUIDE_MAP) {
        return PUZZLE_GUIDE_MAP[slug as GuideSlug];
    }
    return PUZZLE_GUIDE_MAP['3x3'];
}
