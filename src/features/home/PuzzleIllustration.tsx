import { useId } from 'react';

export interface PuzzleIllustrationProps {
    puzzleId: string;
}

export default function PuzzleIllustration({ puzzleId }: PuzzleIllustrationProps) {
    const uid = useId().replace(/:/g, '');

    if (puzzleId === 'mirror') {
        return (
            <svg
                className="puzzle-illust puzzle-illust--mirror"
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id={`${uid}-metal-top`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f8fafc" />
                        <stop offset="55%" stopColor="#cbd5e1" />
                        <stop offset="100%" stopColor="#94a3b8" />
                    </linearGradient>
                    <linearGradient id={`${uid}-metal-left`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#94a3b8" />
                        <stop offset="100%" stopColor="#475569" />
                    </linearGradient>
                    <linearGradient id={`${uid}-metal-right`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#e2e8f0" />
                        <stop offset="100%" stopColor="#64748b" />
                    </linearGradient>
                </defs>
                {/* Stepped asymmetric metallic mirror blocks */}
                <g stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round">
                    {/* Lower core */}
                    <polygon points="60,26 98,46 60,66 22,46" fill={`url(#${uid}-metal-top)`} />
                    <polygon points="22,46 60,66 60,104 22,84" fill={`url(#${uid}-metal-left)`} />
                    <polygon points="60,66 98,46 98,84 60,104" fill={`url(#${uid}-metal-right)`} />
                    {/* Protruding upper-right slab */}
                    <g className="puzzle-illust__float">
                        <polygon points="60,14 96,33 74,45 38,26" fill={`url(#${uid}-metal-top)`} />
                        <polygon points="38,26 74,45 74,60 38,41" fill={`url(#${uid}-metal-left)`} />
                        <polygon points="74,45 96,33 96,48 74,60" fill={`url(#${uid}-metal-right)`} />
                    </g>
                    {/* Grid seams */}
                    <line x1="35" y1="53" x2="35" y2="91" />
                    <line x1="48" y1="60" x2="48" y2="98" />
                    <line x1="75" y1="58" x2="75" y2="96" />
                    <line x1="22" y1="65" x2="60" y2="85" />
                    <line x1="60" y1="85" x2="98" y2="65" />
                </g>
            </svg>
        );
    }

    if (puzzleId === 'pyraminx') {
        return (
            <svg
                className="puzzle-illust puzzle-illust--pyraminx"
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id={`${uid}-pyr-left`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#4ade80" />
                        <stop offset="100%" stopColor="#16a34a" />
                    </linearGradient>
                    <linearGradient id={`${uid}-pyr-right`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f87171" />
                        <stop offset="100%" stopColor="#dc2626" />
                    </linearGradient>
                </defs>
                {/* Left visible face (Green) */}
                <g stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round">
                    <polygon points="60,14 18,92 60,104" fill={`url(#${uid}-pyr-left)`} />
                    {/* Right visible face (Red) */}
                    <polygon points="60,14 60,104 102,92" fill={`url(#${uid}-pyr-right)`} />
                    {/* Highlighted Top Tip */}
                    <g className="puzzle-illust__float">
                        <polygon points="60,14 46,40 60,44" fill="#facc15" />
                        <polygon points="60,14 60,44 74,40" fill="#38bdf8" />
                    </g>
                    {/* Pyraminx internal grid lines */}
                    <line x1="46" y1="40" x2="60" y2="44" />
                    <line x1="60" y1="44" x2="74" y2="40" />
                    <line x1="32" y1="66" x2="60" y2="74" />
                    <line x1="60" y1="74" x2="88" y2="66" />
                    <line x1="46" y1="40" x2="39" y2="98" />
                    <line x1="32" y1="66" x2="46" y2="70" />
                    <line x1="74" y1="40" x2="81" y2="98" />
                </g>
            </svg>
        );
    }

    if (puzzleId === 'skewb') {
        return (
            <svg
                className="puzzle-illust puzzle-illust--skewb"
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
            >
                <g stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round">
                    {/* Top face (White + Blue/Orange corners) */}
                    <polygon points="60,16 100,38 60,60 20,38" fill="#f8fafc" />
                    <polygon points="60,16 80,27 40,27" fill="#3b82f6" />
                    <polygon points="100,38 80,27 80,49" fill="#f97316" />
                    <polygon points="20,38 40,27 40,49" fill="#22c55e" />
                    <polygon points="60,60 40,49 80,49" fill="#ef4444" />

                    {/* Left face (Green + diamond center) */}
                    <polygon points="20,38 60,60 60,104 20,82" fill="#22c55e" />
                    <polygon points="40,49 60,82 40,93 20,60" fill="#facc15" />

                    {/* Right face (Red + diamond center) */}
                    <polygon points="60,60 100,38 100,82 60,104" fill="#ef4444" />
                    <polygon points="80,49 100,60 80,93 60,82" fill="#3b82f6" />
                </g>
            </svg>
        );
    }

    if (puzzleId === 'megaminx') {
        return (
            <svg
                className="puzzle-illust puzzle-illust--megaminx"
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
            >
                <g stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round">
                    {/* Outer pentagonal petals */}
                    <polygon points="60,12 95,30 82,46 38,46 25,30" fill="#a855f7" />
                    <polygon points="95,30 108,66 86,68 82,46" fill="#3b82f6" />
                    <polygon points="108,66 86,100 72,84 86,68" fill="#ef4444" />
                    <polygon points="86,100 34,100 48,84 72,84" fill="#facc15" />
                    <polygon points="34,100 12,66 34,68 48,84" fill="#f97316" />
                    <polygon points="12,66 25,30 38,46 34,68" fill="#06b6d4" />

                    {/* Central pentagon */}
                    <polygon
                        className="puzzle-illust__float"
                        points="60,38 82,54 74,80 46,80 38,54"
                        fill="#22c55e"
                    />
                    <polygon points="60,48 72,57 67,72 53,72 48,57" fill="#f8fafc" opacity="0.9" />
                </g>
            </svg>
        );
    }

    // Default: Classic Cube (3-face isometric glossy cube)
    return (
        <svg
            className="puzzle-illust puzzle-illust--cube"
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
        >
            <g stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round">
                {/* Bottom 2 layers */}
                <polygon points="60,28 100,48 60,68 20,48" fill="#f8fafc" />
                <polygon points="20,48 60,68 60,106 20,86" fill="#22c55e" />
                <polygon points="60,68 100,48 100,86 60,106" fill="#ef4444" />

                {/* Accent corner tiles for vivid look */}
                <polygon points="20,61 33,67.5 33,80 20,73.5" fill="#facc15" />
                <polygon points="47,74.5 60,81 60,93.5 47,87" fill="#3b82f6" />
                <polygon points="73,61.5 86,55 86,67.5 73,74" fill="#f97316" />

                {/* Grid lines on Left & Right faces */}
                <line x1="33.3" y1="54.7" x2="33.3" y2="92.7" />
                <line x1="46.7" y1="61.3" x2="46.7" y2="99.3" />
                <line x1="73.3" y1="61.3" x2="73.3" y2="99.3" />
                <line x1="86.7" y1="54.7" x2="86.7" y2="92.7" />
                <line x1="20" y1="61" x2="60" y2="81" />
                <line x1="20" y1="73.5" x2="60" y2="93.5" />
                <line x1="60" y1="81" x2="100" y2="61" />
                <line x1="60" y1="93.5" x2="100" y2="73.5" />

                {/* Floating/lifted top slice on hover */}
                <g className="puzzle-illust__float">
                    <polygon points="60,14 100,34 60,54 20,34" fill="#f8fafc" />
                    <polygon points="60,14 73.3,20.7 60,27.3 46.7,20.7" fill="#3b82f6" />
                    <polygon points="33.3,27.3 46.7,34 33.3,40.7 20,34" fill="#facc15" />
                    <polygon points="86.7,27.3 100,34 86.7,40.7 73.3,34" fill="#ef4444" />
                    <polygon points="20,34 60,54 60,64 20,44" fill="#22c55e" />
                    <polygon points="60,54 100,34 100,44 60,64" fill="#f97316" />
                    <line x1="33.3" y1="27.3" x2="73.3" y2="47.3" />
                    <line x1="46.7" y1="20.7" x2="86.7" y2="40.7" />
                    <line x1="73.3" y1="20.7" x2="33.3" y2="40.7" />
                    <line x1="86.7" y1="27.3" x2="46.7" y2="47.3" />
                </g>
            </g>
        </svg>
    );
}
