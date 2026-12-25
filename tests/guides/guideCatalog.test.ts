import { describe, expect, it } from 'vitest';
import { PUZZLE_REGISTRY } from '../../src/config/puzzleRegistry';
import {
    PUZZLE_GUIDES,
    getGuideSlugForSelection,
    resolvePuzzleGuide,
    type GuideSlug,
} from '../../src/data/guides';
import { parseAlgorithm } from '../../src/engine/notation';

describe('Rubik Academy guide catalog', () => {
    it('defines 7 dedicated guides with complete bilingual (vi/en) content', () => {
        const expectedSlugs: GuideSlug[] = [
            '3x3',
            '2x2',
            'big-cubes',
            'mirror',
            'pyraminx',
            'skewb',
            'megaminx',
        ];
        expect(PUZZLE_GUIDES.map((g) => g.slug)).toEqual(expectedSlugs);

        for (const guide of PUZZLE_GUIDES) {
            expect(guide.title.vi.trim().length).toBeGreaterThan(0);
            expect(guide.title.en.trim().length).toBeGreaterThan(0);
            expect(guide.tagline.vi.trim().length).toBeGreaterThan(0);
            expect(guide.tagline.en.trim().length).toBeGreaterThan(0);
            expect(guide.notationItems.length).toBeGreaterThanOrEqual(4);
            expect(guide.beginnerSteps.length).toBeGreaterThanOrEqual(1);
            expect(guide.advancedSections.length).toBeGreaterThanOrEqual(1);
        }
    });

    it('maps every registered puzzle & variant to a dedicated guide slug', () => {
        for (const entry of Object.values(PUZZLE_REGISTRY)) {
            for (const variant of entry.variants) {
                const slug = getGuideSlugForSelection(entry.id, variant.id);
                const resolved = resolvePuzzleGuide(slug);
                expect(resolved.slug).toBe(slug);
                expect(resolved.puzzleId).toBe(entry.id);
            }
        }
        expect(resolvePuzzleGuide('non-existent').slug).toBe('3x3');
    });

    it('validates that every notation demo and algorithm across all 7 guides parses cleanly', () => {
        for (const guide of PUZZLE_GUIDES) {
            const defaultSize = Number.parseInt(guide.defaultVariantId, 10) || 3;

            for (const item of guide.notationItems) {
                const size = Number.parseInt(item.variantId ?? '', 10) || defaultSize;
                const steps = parseAlgorithm(item.demoAlg, {
                    puzzleKind: guide.puzzleId,
                    size,
                });
                expect(steps.length).toBeGreaterThan(0);
            }

            const allCases = [
                ...guide.beginnerSteps.flatMap((s) => s.cases),
                ...guide.advancedSections.flatMap((s) => s.cases),
            ];
            for (const algCase of allCases) {
                const size = Number.parseInt(algCase.variantId ?? '', 10) || defaultSize;
                const steps = parseAlgorithm(algCase.algorithm, {
                    puzzleKind: guide.puzzleId,
                    size,
                });
                expect(steps.length).toBeGreaterThan(0);

                if (algCase.setupAlgorithm) {
                    const setupSteps = parseAlgorithm(algCase.setupAlgorithm, {
                        puzzleKind: guide.puzzleId,
                        size,
                    });
                    expect(setupSteps.length).toBeGreaterThan(0);
                }
            }
        }
    });
});
