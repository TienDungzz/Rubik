import type {
    NotationPuzzleKind,
    PuzzleOrientation,
    StickerMaskPreset,
} from '../../engine/notation';

export type GuideSlug =
    | '3x3'
    | '2x2'
    | 'big-cubes'
    | 'mirror'
    | 'pyraminx'
    | 'skewb'
    | 'megaminx';

export type GuideCategory = 'cubes' | 'special';
export type GuideDifficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface LocalizedText {
    vi: string;
    en: string;
}

export interface NotationItem {
    symbol: string;
    title: LocalizedText;
    desc: LocalizedText;
    demoAlg: string;
    variantId?: string;
}

export interface PatternArrow {
    /** [col, row] 0-indexed coordinates inside top grid (e.g. [0..2, 0..2] for 3x3). */
    from: [number, number];
    to: [number, number];
    bidirectional?: boolean;
}

export type CasePatternSpec =
    | {
          kind: 'cube-top';
          size: 2 | 3;
          /** Row-major cells on top face (length 4 for 2x2, 9 for 3x3): 'Y' = yellow/highlight, 'G' = grey, or hex/code. */
          top: readonly string[];
          /** Side sticker indicators around top face (length size each): 'Y' = highlight, 'R','O','B','G' = color, '.' = muted. */
          topEdge?: readonly string[];
          rightEdge?: readonly string[];
          bottomEdge?: readonly string[];
          leftEdge?: readonly string[];
          arrows?: readonly PatternArrow[];
      }
    | {
          kind: 'cube-parity';
          size: 4 | 5;
          /** Row-major top grid cells (16 for 4x4, 25 for 5x5): 'Y' = normal top, 'A' = accent/parity target, 'G' = grey. */
          top: readonly string[];
          arrows?: readonly PatternArrow[];
      }
    | {
          kind: 'mirror-shape';
          /** Relative block heights (0..2) in 3x3 grid for visual bump silhouette. */
          heights: readonly number[];
          highlightIndices?: readonly number[];
      }
    | {
          kind: 'pyraminx';
          /** Highlight keys: 'topTip','leftTip','rightTip','leftEdge','rightEdge','bottomEdge','center'. */
          highlights: readonly string[];
          arrows?: readonly ('left-right' | 'top-left' | 'top-right')[];
      }
    | {
          kind: 'skewb';
          /** Highlight keys: 'center','tl','tr','bl','br'. */
          highlights: readonly string[];
          arrows?: readonly ('tl-br' | 'tr-bl' | 'tl-tr' | 'bl-br')[];
      }
    | {
          kind: 'megaminx';
          /** Center + 5 edge petals (0..4 clockwise from top) + 5 corners (0..4). */
          centerHighlight?: boolean;
          edgeHighlights: readonly boolean[];
          cornerHighlights: readonly boolean[];
      };

export interface AlgorithmCase {
    id: string;
    code?: string;
    name: LocalizedText;
    group: string;
    groupLabel: LocalizedText;
    algorithm: string;
    setupAlgorithm?: string;
    startFromSolved?: boolean;
    maskPreset: StickerMaskPreset;
    orientation?: PuzzleOrientation;
    showBackHints?: boolean;
    variantId?: string;
    recognition?: LocalizedText;
    pattern?: CasePatternSpec;
}

export interface BeginnerStep {
    id: string;
    number: number;
    title: LocalizedText;
    goal: LocalizedText;
    explanation: LocalizedText;
    tips?: readonly LocalizedText[];
    cases: readonly AlgorithmCase[];
}

export interface AdvancedSection {
    id: string;
    title: LocalizedText;
    subtitle: LocalizedText;
    cases: readonly AlgorithmCase[];
}

export interface PuzzleGuideConfig {
    slug: GuideSlug;
    puzzleId: NotationPuzzleKind;
    category: GuideCategory;
    defaultVariantId: string;
    title: LocalizedText;
    tagline: LocalizedText;
    difficulty: GuideDifficulty;
    stats: {
        pieces: string;
        turnAngle: string;
        methodsCount: string;
    };
    hubPattern: CasePatternSpec;
    overview: {
        intro: LocalizedText;
        structure: LocalizedText;
        keyFacts: readonly LocalizedText[];
    };
    notationIntro: LocalizedText;
    notationItems: readonly NotationItem[];
    beginnerTitle: LocalizedText;
    beginnerIntro: LocalizedText;
    beginnerSteps: readonly BeginnerStep[];
    advancedSections: readonly AdvancedSection[];
}
