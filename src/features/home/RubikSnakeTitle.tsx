import { useId } from 'react';
import rubik3dWordmark from '../../assets/rubik-3d-wordmark.png';

export interface RubikSnakeTitleProps {
    ariaLabel?: string;
}

/**
 * Photorealistic 3D sculpted Rubik-Snake wordmark ("RUBIK 3D")
 * layered with animated twinkling vector starburst sparkles.
 */
export default function RubikSnakeTitle({ ariaLabel = 'RUBIK 3D' }: RubikSnakeTitleProps) {
    const glowId = useId();

    return (
        <div className="rubik-wordmark">
            <img
                src={rubik3dWordmark}
                alt={ariaLabel}
                width={1159}
                height={266}
                className="rubik-wordmark__img"
                draggable={false}
            />
            <svg
                className="rubik-wordmark__sparkles"
                viewBox="0 0 1159 266"
                aria-hidden="true"
            >
                <defs>
                    <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                        <stop offset="35%" stopColor="#fef08a" stopOpacity="0.88" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                    </radialGradient>
                </defs>
                {/* Starburst glints positioned on key metallic letter bevels */}
                <g className="title-sparkle title-sparkle--1" transform="translate(15, 11)">
                    <circle r="24" fill={`url(#${glowId})`} />
                    <path fill="#ffffff" d="M0,-22 L3,-3 L22,0 L3,3 L0,22 L-3,3 L-22,0 L-3,-3 Z" />
                </g>
                <g className="title-sparkle title-sparkle--2" transform="translate(195, 11)">
                    <circle r="18" fill={`url(#${glowId})`} />
                    <path
                        fill="#ffffff"
                        d="M0,-16 L2.2,-2.2 L16,0 L2.2,2.2 L0,16 L-2.2,2.2 L-16,0 L-2.2,-2.2 Z"
                    />
                </g>
                <g className="title-sparkle title-sparkle--3" transform="translate(551, 11)">
                    <circle r="22" fill={`url(#${glowId})`} />
                    <path
                        fill="#ffffff"
                        d="M0,-20 L2.6,-2.6 L20,0 L2.6,2.6 L0,20 L-2.6,2.6 L-20,0 L-2.6,-2.6 Z"
                    />
                </g>
                <g className="title-sparkle title-sparkle--4" transform="translate(882, 11)">
                    <circle r="25" fill={`url(#${glowId})`} />
                    <path
                        fill="#ffffff"
                        d="M0,-23 L3,-3 L23,0 L3,3 L0,23 L-3,3 L-23,0 L-3,-3 Z"
                    />
                </g>
                <g className="title-sparkle title-sparkle--5" transform="translate(1147, 140)">
                    <circle r="20" fill={`url(#${glowId})`} />
                    <path
                        fill="#ffffff"
                        d="M0,-18 L2.4,-2.4 L18,0 L2.4,2.4 L0,18 L-2.4,2.4 L-18,0 L-2.4,-2.4 Z"
                    />
                </g>
            </svg>
        </div>
    );
}
