import { useId } from 'react';

export interface RubikSnakeTitleProps {
    ariaLabel?: string;
}

/**
 * Glossy, multi-colored 3D Rubik-Snake prism wordmark ("RUBIK 3D")
 * with sweeping light glint and twinkling diamond starbursts.
 */
export default function RubikSnakeTitle({ ariaLabel = 'RUBIK 3D' }: RubikSnakeTitleProps) {
    const uid = useId().replace(/:/g, '');
    const id = (name: string) => `${uid}-${name}`;

    return (
        <svg
            className="rubik-snake-title"
            viewBox="0 0 800 175"
            role="img"
            aria-label={ariaLabel}
        >
            <defs>
                <linearGradient id={id('red')} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ff8a8a" />
                    <stop offset="50%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#991b1b" />
                </linearGradient>
                <linearGradient id={id('orange')} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fed7aa" />
                    <stop offset="50%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#9a3412" />
                </linearGradient>
                <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fef9c3" />
                    <stop offset="50%" stopColor="#facc15" />
                    <stop offset="100%" stopColor="#a16207" />
                </linearGradient>
                <linearGradient id={id('green')} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#bbf7d0" />
                    <stop offset="50%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#166534" />
                </linearGradient>
                <linearGradient id={id('cyan')} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#cffafe" />
                    <stop offset="50%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#155e75" />
                </linearGradient>
                <linearGradient id={id('blue')} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#bfdbfe" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                </linearGradient>
                <linearGradient id={id('purple')} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f3e8ff" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#6b21a8" />
                </linearGradient>
                <linearGradient id={id('pink')} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fce7f3" />
                    <stop offset="50%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#9d174d" />
                </linearGradient>
                <linearGradient id={id('white')} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#cbd5e1" />
                </linearGradient>

                <linearGradient id={id('shine')} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>

                <clipPath id={id('clip')}>
                    <rect x="16" y="8" width="768" height="156" rx="16" />
                </clipPath>
            </defs>

            {/* 3D Extruded Backplate Shadows */}
            <g transform="translate(8, 8)" opacity="0.58" fill="#020617">
                <polygon points="32,26 96,26 114,42 114,68 92,82 116,122 86,122 66,86 60,86 60,122 32,122" />
                <polygon points="140,26 168,26 168,94 196,94 196,26 226,26 226,112 204,124 162,124 140,112" />
                <polygon points="256,26 322,26 336,42 336,68 320,76 338,88 338,112 320,124 256,124" />
                <polygon points="366,26 420,26 420,50 406,50 406,100 420,100 420,124 366,124 366,100 380,100 380,50 366,50" />
                <polygon points="444,26 472,26 472,66 502,26 530,26 496,74 532,124 500,124 472,82 472,124 444,124" />
                <polygon points="572,24 762,24 776,38 776,122 762,136 572,136 558,122 558,38" />
            </g>

            {/* Multi-Color Rubik-Snake Wedges & Prisms */}
            <g stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round">
                {/* R */}
                <g transform="translate(24, 18)">
                    <polygon points="8,8 36,8 36,34 8,34" fill={`url(#${id('red')})`} />
                    <polygon points="8,34 36,34 36,60 8,60" fill={`url(#${id('orange')})`} />
                    <polygon points="8,60 36,60 36,86 8,86" fill={`url(#${id('gold')})`} />
                    <polygon points="8,86 36,86 36,112 8,112" fill={`url(#${id('green')})`} />
                    <polygon points="36,8 68,8 88,24 60,34 36,34" fill={`url(#${id('blue')})`} />
                    <polygon points="60,34 88,24 88,52 60,44" fill={`url(#${id('white')})`} />
                    <polygon points="36,44 60,44 88,52 62,68 36,68" fill={`url(#${id('purple')})`} />
                    <polygon points="36,68 62,68 74,90 48,90" fill={`url(#${id('cyan')})`} />
                    <polygon points="48,90 74,90 90,112 62,112" fill={`url(#${id('pink')})`} />
                </g>

                {/* U */}
                <g transform="translate(136, 18)">
                    <polygon points="8,8 36,8 36,36 8,36" fill={`url(#${id('blue')})`} />
                    <polygon points="8,36 36,36 36,64 8,64" fill={`url(#${id('cyan')})`} />
                    <polygon points="8,64 36,64 36,90 20,100 8,90" fill={`url(#${id('green')})`} />
                    <polygon points="20,100 36,90 60,90 76,100 60,112 34,112" fill={`url(#${id('gold')})`} />
                    <polygon points="60,90 70,64 98,64 98,90 76,100" fill={`url(#${id('orange')})`} />
                    <polygon points="70,36 98,36 98,64 70,64" fill={`url(#${id('red')})`} />
                    <polygon points="70,8 98,8 98,36 70,36" fill={`url(#${id('white')})`} />
                </g>

                {/* B */}
                <g transform="translate(254, 18)">
                    <polygon points="8,8 36,8 36,34 8,34" fill={`url(#${id('purple')})`} />
                    <polygon points="8,34 36,34 36,60 8,60" fill={`url(#${id('pink')})`} />
                    <polygon points="8,60 36,60 36,86 8,86" fill={`url(#${id('blue')})`} />
                    <polygon points="8,86 36,86 36,112 8,112" fill={`url(#${id('cyan')})`} />
                    <polygon points="36,8 70,8 88,24 62,34 36,34" fill={`url(#${id('gold')})`} />
                    <polygon points="62,34 88,24 88,50 60,50" fill={`url(#${id('green')})`} />
                    <polygon points="36,48 60,48 76,58 60,68 36,68" fill={`url(#${id('orange')})`} />
                    <polygon points="60,68 90,68 90,96 62,90" fill={`url(#${id('red')})`} />
                    <polygon points="36,90 62,90 90,96 70,112 36,112" fill={`url(#${id('white')})`} />
                </g>

                {/* I */}
                <g transform="translate(366, 18)">
                    <polygon points="4,8 32,8 32,32 4,32" fill={`url(#${id('red')})`} />
                    <polygon points="32,8 60,8 60,32 32,32" fill={`url(#${id('orange')})`} />
                    <polygon points="18,32 46,32 46,60 18,60" fill={`url(#${id('gold')})`} />
                    <polygon points="18,60 46,60 46,88 18,88" fill={`url(#${id('green')})`} />
                    <polygon points="4,88 32,88 32,112 4,112" fill={`url(#${id('cyan')})`} />
                    <polygon points="32,88 60,88 60,112 32,112" fill={`url(#${id('blue')})`} />
                </g>

                {/* K */}
                <g transform="translate(446, 18)">
                    <polygon points="8,8 36,8 36,34 8,34" fill={`url(#${id('green')})`} />
                    <polygon points="8,34 36,34 36,60 8,60" fill={`url(#${id('cyan')})`} />
                    <polygon points="8,60 36,60 36,86 8,86" fill={`url(#${id('blue')})`} />
                    <polygon points="8,86 36,86 36,112 8,112" fill={`url(#${id('purple')})`} />
                    <polygon points="62,8 92,8 70,36 42,36" fill={`url(#${id('red')})`} />
                    <polygon points="42,36 70,36 50,60 36,60" fill={`url(#${id('orange')})`} />
                    <polygon points="36,60 54,60 74,86 46,86" fill={`url(#${id('gold')})`} />
                    <polygon points="46,86 74,86 94,112 64,112" fill={`url(#${id('white')})`} />
                </g>

                {/* 3D */}
                <g transform="translate(566, 14)">
                    <polygon points="12,14 44,14 44,38 12,38" fill={`url(#${id('orange')})`} />
                    <polygon points="44,14 82,14 92,34 66,42 44,38" fill={`url(#${id('gold')})`} />
                    <polygon points="66,42 92,34 88,62 62,58" fill={`url(#${id('red')})`} />
                    <polygon points="32,56 62,56 84,68 60,78 32,78" fill={`url(#${id('cyan')})`} />
                    <polygon points="60,78 90,72 92,104 64,100" fill={`url(#${id('green')})`} />
                    <polygon points="12,98 64,98 92,104 72,122 12,122" fill={`url(#${id('blue')})`} />

                    <g transform="translate(104, 0)">
                        <polygon points="8,14 36,14 36,42 8,42" fill={`url(#${id('purple')})`} />
                        <polygon points="8,42 36,42 36,70 8,70" fill={`url(#${id('pink')})`} />
                        <polygon points="8,70 36,70 36,98 8,98" fill={`url(#${id('blue')})`} />
                        <polygon points="8,98 36,98 36,122 8,122" fill={`url(#${id('cyan')})`} />
                        <polygon points="36,14 70,14 94,38 66,46 36,42" fill={`url(#${id('white')})`} />
                        <polygon points="66,46 94,38 94,96 66,90" fill={`url(#${id('green')})`} />
                        <polygon points="36,94 66,90 94,96 70,122 36,122" fill={`url(#${id('gold')})`} />
                    </g>
                </g>
            </g>

            {/* Sweeping Specular Light Glint */}
            <g clipPath={`url(#${id('clip')})`} pointerEvents="none">
                <rect
                    className="rubik-snake-title__shine"
                    x="0"
                    y="0"
                    width="90"
                    height="180"
                    fill={`url(#${id('shine')})`}
                />
            </g>

            {/* Twinkling Starburst Sparkles */}
            <g fill="#ffffff" stroke="#fde047" strokeWidth="0.9" pointerEvents="none">
                <path className="title-sparkle title-sparkle--1" d="M36,14 L40,22 L48,26 L40,30 L36,38 L32,30 L24,26 L32,22 Z" />
                <path className="title-sparkle title-sparkle--2" d="M228,10 L231,17 L238,20 L231,23 L228,30 L225,23 L218,20 L225,17 Z" />
                <path className="title-sparkle title-sparkle--3" d="M402,8 L406,16 L414,20 L406,24 L402,32 L398,24 L390,20 L398,16 Z" />
                <path className="title-sparkle title-sparkle--4" d="M642,8 L646,17 L655,21 L646,25 L642,34 L638,25 L629,21 L638,17 Z" />
                <path className="title-sparkle title-sparkle--5" d="M758,118 L762,126 L770,130 L762,134 L758,142 L754,134 L746,130 L754,126 Z" />
            </g>
        </svg>
    );
}
