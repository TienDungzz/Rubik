export interface PuzzleIconProps {
    puzzleId: string;
    size?: number;
}

/**
 * Crisp geometric vector glyph for each puzzle family.
 */
export default function PuzzleIcon({ puzzleId, size = 16 }: PuzzleIconProps) {
    switch (puzzleId) {
        case 'mirror':
            return (
                <svg
                    width={size}
                    height={size}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <rect x="3" y="3" width="11" height="7" rx="1.5" />
                    <rect x="16" y="3" width="5" height="11" rx="1.5" />
                    <rect x="3" y="12" width="6" height="9" rx="1.5" />
                    <rect x="11" y="16" width="10" height="5" rx="1.5" />
                </svg>
            );
        case 'pyraminx':
            return (
                <svg
                    width={size}
                    height={size}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M12 3 2.8 19.5h18.4L12 3Z" />
                    <path d="M7.4 11.3h9.2" />
                    <path d="m7.4 11.3 4.6 8.2 4.6-8.2" />
                </svg>
            );
        case 'skewb':
            return (
                <svg
                    width={size}
                    height={size}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
                    <path d="M12 3.5 20.5 12 12 20.5 3.5 12 12 3.5Z" />
                </svg>
            );
        case 'megaminx':
            return (
                <svg
                    width={size}
                    height={size}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M12 2.5 21 9l-3.4 10.8H6.4L3 9l9-6.5Z" />
                    <path d="M12 7.2 16.5 10.5l-1.7 5.3H9.2l-1.7-5.3L12 7.2Z" />
                </svg>
            );
        case 'cube':
        default:
            return (
                <svg
                    width={size}
                    height={size}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
                    <path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17" />
                </svg>
            );
    }
}
