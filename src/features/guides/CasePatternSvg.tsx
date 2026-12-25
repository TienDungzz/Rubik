import { useId } from 'react';
import type { CasePatternSpec, PatternArrow } from '../../data/guides';

export interface CasePatternSvgProps {
    pattern: CasePatternSpec;
    size?: number;
    className?: string;
}

const COLOR_CODE_MAP: Record<string, string> = {
    Y: '#facc15',
    A: '#f97316',
    R: '#f43f5e',
    O: '#fb923c',
    B: '#3b82f6',
    E: '#22c55e',
    W: '#f8fafc',
    G: 'rgba(130, 140, 158, 0.38)',
};

function resolveCellFill(code: string): string {
    return COLOR_CODE_MAP[code] ?? 'rgba(130, 140, 158, 0.38)';
}

function renderArrows(
    arrows: readonly PatternArrow[],
    gridSize: number,
    origin: number,
    cellSpan: number,
    markerId: string
) {
    return arrows.map((arrow, idx) => {
        const x1 = origin + (arrow.from[0] + 0.5) * cellSpan;
        const y1 = origin + (arrow.from[1] + 0.5) * cellSpan;
        const x2 = origin + (arrow.to[0] + 0.5) * cellSpan;
        const y2 = origin + (arrow.to[1] + 0.5) * cellSpan;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const shrink = gridSize >= 4 ? 4 : 6;
        const sx1 = x1 + (dx / len) * (arrow.bidirectional ? shrink : 2);
        const sy1 = y1 + (dy / len) * (arrow.bidirectional ? shrink : 2);
        const sx2 = x2 - (dx / len) * shrink;
        const sy2 = y2 - (dy / len) * shrink;

        return (
            <line
                key={idx}
                x1={sx1}
                y1={sy1}
                x2={sx2}
                y2={sy2}
                stroke="#161821"
                strokeWidth="3.2"
                strokeLinecap="round"
                markerEnd={`url(#${markerId})`}
                markerStart={arrow.bidirectional ? `url(#${markerId})` : undefined}
            />
        );
    });
}

/**
 * Lightweight 2D SVG pattern visualizer for all puzzle families (0 WebGL contexts).
 */
export default function CasePatternSvg({
    pattern,
    size = 88,
    className = '',
}: CasePatternSvgProps) {
    const markerId = useId();

    const defs = (
        <defs>
            <marker
                id={markerId}
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="5.2"
                markerHeight="5.2"
                orient="auto-start-reverse"
            >
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#161821" />
            </marker>
        </defs>
    );

    if (pattern.kind === 'cube-top') {
        const n = pattern.size;
        const origin = 14;
        const board = 72;
        const gap = 3;
        const cell = (board - gap * (n - 1)) / n;
        const step = cell + gap;

        return (
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                className={`case-pattern-svg ${className}`}
                aria-hidden="true"
            >
                {defs}
                <rect
                    x={origin - 3}
                    y={origin - 3}
                    width={board + 6}
                    height={board + 6}
                    rx="7"
                    fill="rgba(12, 13, 18, 0.85)"
                />
                {pattern.top.slice(0, n * n).map((code, idx) => {
                    const col = idx % n;
                    const row = Math.floor(idx / n);
                    return (
                        <rect
                            key={idx}
                            x={origin + col * step}
                            y={origin + row * step}
                            width={cell}
                            height={cell}
                            rx="3.5"
                            fill={resolveCellFill(code)}
                        />
                    );
                })}
                {pattern.topEdge?.slice(0, n).map((code, i) =>
                    code !== '.' ? (
                        <rect
                            key={`t-${i}`}
                            x={origin + i * step + 2}
                            y={4}
                            width={cell - 4}
                            height={5}
                            rx="2"
                            fill={resolveCellFill(code)}
                        />
                    ) : null
                )}
                {pattern.bottomEdge?.slice(0, n).map((code, i) =>
                    code !== '.' ? (
                        <rect
                            key={`b-${i}`}
                            x={origin + i * step + 2}
                            y={91}
                            width={cell - 4}
                            height={5}
                            rx="2"
                            fill={resolveCellFill(code)}
                        />
                    ) : null
                )}
                {pattern.leftEdge?.slice(0, n).map((code, i) =>
                    code !== '.' ? (
                        <rect
                            key={`l-${i}`}
                            x={4}
                            y={origin + i * step + 2}
                            width={5}
                            height={cell - 4}
                            rx="2"
                            fill={resolveCellFill(code)}
                        />
                    ) : null
                )}
                {pattern.rightEdge?.slice(0, n).map((code, i) =>
                    code !== '.' ? (
                        <rect
                            key={`r-${i}`}
                            x={91}
                            y={origin + i * step + 2}
                            width={5}
                            height={cell - 4}
                            rx="2"
                            fill={resolveCellFill(code)}
                        />
                    ) : null
                )}
                {pattern.arrows && renderArrows(pattern.arrows, n, origin, step, markerId)}
            </svg>
        );
    }

    if (pattern.kind === 'cube-parity') {
        const n = pattern.size;
        const origin = 12;
        const board = 76;
        const gap = 2.4;
        const cell = (board - gap * (n - 1)) / n;
        const step = cell + gap;

        return (
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                className={`case-pattern-svg ${className}`}
                aria-hidden="true"
            >
                {defs}
                <rect
                    x={origin - 3}
                    y={origin - 3}
                    width={board + 6}
                    height={board + 6}
                    rx="7"
                    fill="rgba(12, 13, 18, 0.85)"
                />
                {pattern.top.slice(0, n * n).map((code, idx) => {
                    const col = idx % n;
                    const row = Math.floor(idx / n);
                    return (
                        <rect
                            key={idx}
                            x={origin + col * step}
                            y={origin + row * step}
                            width={cell}
                            height={cell}
                            rx="2.6"
                            fill={resolveCellFill(code)}
                        />
                    );
                })}
                {pattern.arrows && renderArrows(pattern.arrows, n, origin, step, markerId)}
            </svg>
        );
    }

    if (pattern.kind === 'mirror-shape') {
        const colWidths = [16, 22, 30];
        const rowHeights = [16, 22, 30];
        const gap = 3;
        const startX = 13;
        const startY = 13;
        const hl = new Set(pattern.highlightIndices ?? []);

        const cells: JSX.Element[] = [];
        let cy = startY;
        for (let r = 0; r < 3; r++) {
            let cx = startX;
            for (let c = 0; c < 3; c++) {
                const idx = r * 3 + c;
                const h = pattern.heights[idx] ?? 1;
                const isHl = hl.has(idx);
                const fill = isHl
                    ? '#f6c96b'
                    : h === 2
                      ? '#d9a441'
                      : h === 1
                        ? '#9d7a36'
                        : '#5a4a2a';
                cells.push(
                    <rect
                        key={idx}
                        x={cx}
                        y={cy}
                        width={colWidths[c]}
                        height={rowHeights[r]}
                        rx="3"
                        fill={fill}
                        stroke={isHl ? '#fff2cc' : 'rgba(15, 16, 22, 0.7)'}
                        strokeWidth={isHl ? '1.6' : '1'}
                    />
                );
                cx += colWidths[c] + gap;
            }
            cy += rowHeights[r] + gap;
        }

        return (
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                className={`case-pattern-svg ${className}`}
                aria-hidden="true"
            >
                <rect x="8" y="8" width="84" height="84" rx="10" fill="rgba(12, 13, 18, 0.85)" />
                {cells}
            </svg>
        );
    }

    if (pattern.kind === 'pyraminx') {
        const hl = new Set(pattern.highlights);
        const fill = (key: string) => (hl.has(key) ? '#facc15' : 'rgba(130, 140, 158, 0.42)');
        const stroke = 'rgba(12, 13, 18, 0.9)';

        return (
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                className={`case-pattern-svg ${className}`}
                aria-hidden="true"
            >
                {defs}
                {/* Top tip */}
                <polygon points="50,10 36.7,34 63.3,34" fill={fill('topTip')} stroke={stroke} strokeWidth="2.4" />
                {/* Middle row: leftEdge, center (inverted), rightEdge */}
                <polygon points="36.7,34 23.3,58 50,58" fill={fill('leftEdge')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="36.7,34 63.3,34 50,58" fill={fill('center')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="63.3,34 50,58 76.7,58" fill={fill('rightEdge')} stroke={stroke} strokeWidth="2.4" />
                {/* Bottom row: leftTip, inv, bottomEdge, inv, rightTip */}
                <polygon points="23.3,58 10,82 36.7,82" fill={fill('leftTip')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="23.3,58 50,58 36.7,82" fill={fill('center')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="50,58 36.7,82 63.3,82" fill={fill('bottomEdge')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="50,58 76.7,58 63.3,82" fill={fill('center')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="76.7,58 63.3,82 90,82" fill={fill('rightTip')} stroke={stroke} strokeWidth="2.4" />

                {pattern.arrows?.includes('left-right') && (
                    <line
                        x1="34"
                        y1="52"
                        x2="66"
                        y2="52"
                        stroke="#161821"
                        strokeWidth="3"
                        markerEnd={`url(#${markerId})`}
                        markerStart={`url(#${markerId})`}
                    />
                )}
                {pattern.arrows?.includes('top-left') && (
                    <line
                        x1="48"
                        y1="72"
                        x2="37"
                        y2="54"
                        stroke="#161821"
                        strokeWidth="3"
                        markerEnd={`url(#${markerId})`}
                    />
                )}
                {pattern.arrows?.includes('top-right') && (
                    <line
                        x1="52"
                        y1="72"
                        x2="63"
                        y2="54"
                        stroke="#161821"
                        strokeWidth="3"
                        markerEnd={`url(#${markerId})`}
                    />
                )}
            </svg>
        );
    }

    if (pattern.kind === 'skewb') {
        const hl = new Set(pattern.highlights);
        const fill = (key: string) => (hl.has(key) ? '#facc15' : 'rgba(130, 140, 158, 0.42)');
        const stroke = 'rgba(12, 13, 18, 0.9)';

        return (
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                className={`case-pattern-svg ${className}`}
                aria-hidden="true"
            >
                {defs}
                <rect x="12" y="12" width="76" height="76" rx="8" fill={stroke} />
                <polygon points="15,15 50,15 15,50" fill={fill('tl')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="85,15 50,15 85,50" fill={fill('tr')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="15,85 50,85 15,50" fill={fill('bl')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="85,85 50,85 85,50" fill={fill('br')} stroke={stroke} strokeWidth="2.4" />
                <polygon points="50,15 85,50 50,85 15,50" fill={fill('center')} stroke={stroke} strokeWidth="2.4" />

                {pattern.arrows?.includes('tl-br') && (
                    <line
                        x1="34"
                        y1="34"
                        x2="66"
                        y2="66"
                        stroke="#161821"
                        strokeWidth="3"
                        markerEnd={`url(#${markerId})`}
                        markerStart={`url(#${markerId})`}
                    />
                )}
                {pattern.arrows?.includes('tr-bl') && (
                    <line
                        x1="66"
                        y1="34"
                        x2="34"
                        y2="66"
                        stroke="#161821"
                        strokeWidth="3"
                        markerEnd={`url(#${markerId})`}
                        markerStart={`url(#${markerId})`}
                    />
                )}
                {pattern.arrows?.includes('tl-tr') && (
                    <line
                        x1="28"
                        y1="26"
                        x2="72"
                        y2="26"
                        stroke="#161821"
                        strokeWidth="3"
                        markerEnd={`url(#${markerId})`}
                        markerStart={`url(#${markerId})`}
                    />
                )}
                {pattern.arrows?.includes('bl-br') && (
                    <line
                        x1="28"
                        y1="74"
                        x2="72"
                        y2="74"
                        stroke="#161821"
                        strokeWidth="3"
                        markerEnd={`url(#${markerId})`}
                        markerStart={`url(#${markerId})`}
                    />
                )}
            </svg>
        );
    }

    // Megaminx top pentagon diagram
    const cx = 50;
    const cy = 52;
    const outerR = 40;
    const innerR = 17;
    const outerPts = Array.from({ length: 5 }, (_, k) => {
        const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
        return [cx + outerR * Math.cos(a), cy + outerR * Math.sin(a)];
    });
    const innerPts = Array.from({ length: 5 }, (_, k) => {
        const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
        return [cx + innerR * Math.cos(a), cy + innerR * Math.sin(a)];
    });
    const midPts = outerPts.map((p, k) => {
        const next = outerPts[(k + 1) % 5];
        return [(p[0] + next[0]) / 2, (p[1] + next[1]) / 2];
    });
    const stroke = 'rgba(12, 13, 18, 0.9)';

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            className={`case-pattern-svg ${className}`}
            aria-hidden="true"
        >
            <polygon
                points={outerPts.map((p) => p.join(',')).join(' ')}
                fill={stroke}
                stroke={stroke}
                strokeWidth="4"
                strokeLinejoin="round"
            />
            {Array.from({ length: 5 }, (_, k) => {
                const prevMid = midPts[(k + 4) % 5];
                const curMid = midPts[k];
                const nextInner = innerPts[(k + 1) % 5];
                const curInner = innerPts[k];
                const outer = outerPts[k];

                return (
                    <g key={k}>
                        {/* Outer Corner */}
                        <polygon
                            points={`${outer.join(',')} ${curMid.join(',')} ${curInner.join(',')} ${prevMid.join(',')}`}
                            fill={
                                pattern.cornerHighlights[k]
                                    ? '#facc15'
                                    : 'rgba(130, 140, 158, 0.42)'
                            }
                            stroke={stroke}
                            strokeWidth="2"
                        />
                        {/* Edge Petal */}
                        <polygon
                            points={`${curMid.join(',')} ${nextInner.join(',')} ${curInner.join(',')}`}
                            fill={
                                pattern.edgeHighlights[k]
                                    ? '#f6c96b'
                                    : 'rgba(130, 140, 158, 0.34)'
                            }
                            stroke={stroke}
                            strokeWidth="2"
                        />
                    </g>
                );
            })}
            <polygon
                points={innerPts.map((p) => p.join(',')).join(' ')}
                fill={pattern.centerHighlight ? '#facc15' : 'rgba(130, 140, 158, 0.5)'}
                stroke={stroke}
                strokeWidth="2.2"
            />
        </svg>
    );
}
