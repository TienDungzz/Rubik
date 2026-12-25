import { BIG_CUBES_GUIDE } from './bigCubes';
import { CUBE_2X2_GUIDE } from './cube2x2';
import { CUBE_3X3_GUIDE } from './cube3x3';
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
    {
        slug: 'mirror',
        puzzleId: 'mirror',
        category: 'special',
        defaultVariantId: '3',
        title: { vi: 'Mirror Cube (3x3 Biến Hình)', en: 'Mirror Cube (3x3 Bump)' },
        tagline: {
            vi: 'Đơn sắc ánh kim — giải hoàn toàn bằng độ dày, chiều cao và hình khối.',
            en: 'Monochrome metallic gold — solved purely by piece height, thickness, and form.',
        },
        difficulty: 'intermediate',
        stats: { pieces: '26', turnAngle: '90°', methodsCount: 'Shape LBL · OLL' },
        hubPattern: {
            kind: 'mirror-shape',
            heights: [0, 1, 2, 1, 2, 2, 0, 1, 2],
            highlightIndices: [2, 4, 5, 8],
        },
        overview: {
            intro: {
                vi: 'Mirror Cube có cấu trúc lõi giống hệt 3x3 nhưng tất cả 6 mặt cùng một màu kim loại, còn 26 mảnh đều có kích thước dài-rộng-cao khác nhau hoàn toàn.',
                en: 'Mirror Cube shares the exact 3x3 mechanism, yet replaces color with 26 uniquely sized rectangular blocks that shapeshift dramatically when scrambled.',
            },
            structure: {
                vi: 'Mỗi tầng có một độ dày riêng (mỏng · vừa · dày). Khi giải đúng, các mảnh ghép phẳng mặt hoàn hảo thành khối lập phương chuẩn.',
                en: 'Each axis has thin, medium, and thick layers. Solved pieces sit flush with their center caps.',
            },
            keyFacts: [
                {
                    vi: 'Mẹo vàng: Luôn bắt đầu từ mặt có tâm CAO NHẤT (dày nhất) hoặc THẤP NHẤT (mỏng nhất) để dễ phân biệt mảnh bằng mắt.',
                    en: 'Pro tip: Always start on the thickest or thinnest center so matching pieces are immediately obvious.',
                },
                {
                    vi: 'Mọi công thức 3x3 (LBL, OLL, PLL) đều chạy chính xác trên Mirror Cube.',
                    en: 'Every 3x3 algorithm works identically once you read piece height instead of color.',
                },
            ],
        },
        notationIntro: {
            vi: 'Mirror Cube sử dụng nguyên bộ ký hiệu 3x3 (R, L, U, D, F, B), chỉ cần giữ chặt tâm làm chuẩn khi khối đang biến dạng.',
            en: 'Mirror Cube uses standard 3x3 notation (R, L, U, D, F, B) relative to the 6 center caps.',
        },
        notationItems: [
            { symbol: 'R', title: { vi: 'Mặt Phải (Dày)', en: 'Right (Thick Layer)' }, desc: { vi: 'Xoay lớp bên phải 90° CW.', en: 'Turn the right bump layer 90° CW.' }, demoAlg: 'R' },
            { symbol: 'U', title: { vi: 'Mặt Trên', en: 'Up Layer' }, desc: { vi: 'Xoay lớp trên cùng 90° CW.', en: 'Turn the top bump layer 90° CW.' }, demoAlg: 'U' },
            { symbol: 'F', title: { vi: 'Mặt Trước', en: 'Front Layer' }, desc: { vi: 'Xoay mặt trước 90° CW.', en: 'Turn the front bump layer 90° CW.' }, demoAlg: 'F' },
            { symbol: "R'", title: { vi: 'Phải Ngược', en: 'Right Prime' }, desc: { vi: 'Xoay lớp phải 90° CCW.', en: 'Turn the right bump layer 90° CCW.' }, demoAlg: "R'" },
        ],
        beginnerTitle: { vi: 'Giải Mirror Cube Theo Hình Khối', en: 'Mirror Cube Shape Method' },
        beginnerIntro: {
            vi: 'Cách nhận diện chữ thập phẳng mặt và căn phẳng tầng cuối trên khối kim loại biến hình.',
            en: 'Learn flush-face cross matching and last-layer height alignment on a metallic shapeshifter.',
        },
        beginnerSteps: [
            {
                id: 'mirror-b-last-cross',
                number: 1,
                title: { vi: 'Làm phẳng dấu cộng tầng cuối', en: 'Flatten the Last-Layer Cross' },
                goal: { vi: 'Đưa 4 cạnh tầng trên nằm phẳng ngang bằng viên tâm trên cùng.', en: 'Orient all 4 top edges flush with the top center height.' },
                explanation: {
                    vi: 'Những cạnh nằm bằng mặt tâm tức là đã "đúng màu vàng"; cạnh nào nhô cao hoặc lồi ra là bị lật ngược — áp dụng F R U R\' U\' F\'.',
                    en: "Edges flush with the top center count as oriented; raised/protruding edges are flipped — solve with F R U R' U' F'.",
                },
                cases: [
                    {
                        id: 'mirror-flat-cross',
                        code: 'Flat Cross',
                        name: { vi: 'Làm phẳng 2 cạnh tầng trên', en: 'Flatten Top Cross Edges' },
                        group: 'mirror-oll',
                        groupLabel: { vi: 'Shape OLL', en: 'Shape OLL' },
                        algorithm: "F R U R' U' F'",
                        maskPreset: 'full',
                    },
                ],
            },
        ],
        advancedSections: [
            {
                id: 'mirror-shape-algs',
                title: { vi: 'Nhận Diện Hình Dạng Tầng Cuối', en: 'Shape-Based Last Layer' },
                subtitle: {
                    vi: 'Nhận diện nhanh Sune & T-Perm thông qua độ cao lồi/lõm (mở rộng chi tiết ở Giai đoạn 4).',
                    en: 'Read Sune and T-Perm strictly by protrusion geometry (full guide in Stage 4).',
                },
                cases: [
                    {
                        id: 'mirror-t-perm',
                        code: 'T-Shape',
                        name: { vi: 'Hoán vị chữ T trên Mirror Cube', en: 'Mirror T-Perm' },
                        group: 'mirror-pll',
                        groupLabel: { vi: 'Shape PLL', en: 'Shape PLL' },
                        algorithm: "R U R' U' R' F R2 U' R' U' R U R' F'",
                        maskPreset: 'full',
                        recognition: {
                            vi: 'Mặt trên đã phẳng hoàn toàn nhưng 2 góc bên phải & 2 cạnh trái-phải bị lệch chiều ngang.',
                            en: 'Top face is completely flat while right corners and left/right edges stick out sideways.',
                        },
                        pattern: {
                            kind: 'mirror-shape',
                            heights: [2, 1, 2, 1, 1, 1, 2, 1, 2],
                            highlightIndices: [2, 3, 5, 8],
                        },
                    },
                ],
            },
        ],
    },
    {
        slug: 'pyraminx',
        puzzleId: 'pyraminx',
        category: 'special',
        defaultVariantId: '3',
        title: { vi: 'Pyraminx (Tứ Diện 4 Mặt)', en: 'Pyraminx Tetrahedron' },
        tagline: {
            vi: 'Khối kim tự tháp xoay 120° quanh 4 đỉnh — dễ tiếp cận và cực nhanh với L3E/L4E.',
            en: '120° vertex-turning pyramid — beginner-friendly and blazing fast with L3E/L4E.',
        },
        difficulty: 'beginner',
        stats: { pieces: '14', turnAngle: '120°', methodsCount: 'LBL · L3E/L4E' },
        hubPattern: {
            kind: 'pyraminx',
            highlights: ['topTip', 'leftEdge', 'rightEdge', 'bottomEdge'],
            arrows: ['left-right'],
        },
        overview: {
            intro: {
                vi: 'Pyraminx là khối tứ diện đều 4 mặt (Vàng, Xanh dương, Đỏ, Xanh lá), mỗi bước xoay một góc 120° quanh 4 đỉnh chính.',
                en: 'Pyraminx is a 4-face regular tetrahedron rotating in crisp 120° axial steps around its 4 vertices.',
            },
            structure: {
                vi: 'Gồm 4 chóp nhỏ xoay độc lập (Tips), 4 tâm trục gắn liền chóp và 6 viên cạnh di chuyển giữa các mặt.',
                en: 'Contains 4 trivial corner tips, 4 axial centers beneath them, and 6 edges.',
            },
            keyFacts: [
                {
                    vi: 'Chữ HOA (U, L, R, B) xoay cả tầng thân + chóp; chữ thường (u, l, r, b) chỉ xoay riêng chóp nhỏ.',
                    en: 'UPPERCASE (U, L, R, B) turns body + tip; lowercase (u, l, r, b) turns the tip alone.',
                },
                {
                    vi: 'Chỉ có 5 trường hợp tầng cuối ở cách cơ bản, rất dễ thuộc chỉ trong 15 phút.',
                    en: 'Only 5 last-layer edge cases exist in Layer-by-Layer — learnable in 15 minutes.',
                },
            ],
        },
        notationIntro: {
            vi: '4 đỉnh được ký hiệu theo vị trí: U (đỉnh trên), L (đỉnh trước-trái), R (đỉnh trước-phải), B (đỉnh sau). Chữ thường xoay riêng chóp.',
            en: 'Vertices are named U (top), L (front-left), R (front-right), and B (back). Lowercase letters turn tips only.',
        },
        notationItems: [
            { symbol: 'U', title: { vi: 'Đỉnh Trên (Thân)', en: 'Top Layer (U)' }, desc: { vi: 'Xoay chóp + tầng trên 120° CW.', en: 'Turn top vertex body 120° CW.' }, demoAlg: 'U' },
            { symbol: 'R', title: { vi: 'Đỉnh Phải (Thân)', en: 'Right Layer (R)' }, desc: { vi: 'Xoay tầng đỉnh trước-phải 120° CW.', en: 'Turn front-right vertex body 120° CW.' }, demoAlg: 'R' },
            { symbol: 'L', title: { vi: 'Đỉnh Trái (Thân)', en: 'Left Layer (L)' }, desc: { vi: 'Xoay tầng đỉnh trước-trái 120° CW.', en: 'Turn front-left vertex body 120° CW.' }, demoAlg: 'L' },
            { symbol: 'B', title: { vi: 'Đỉnh Sau (Thân)', en: 'Back Layer (B)' }, desc: { vi: 'Xoay tầng đỉnh phía sau 120° CW.', en: 'Turn back vertex body 120° CW.' }, demoAlg: 'B' },
            { symbol: 'u', title: { vi: 'Chóp Trên (Tip)', en: 'Top Tip (u)' }, desc: { vi: 'Chỉ xoay riêng chóp nhỏ trên cùng 120° CW.', en: 'Turn only the small top tip 120° CW.' }, demoAlg: 'u' },
        ],
        beginnerTitle: { vi: 'Giải Pyraminx 4 Bước (Layer-by-Layer)', en: 'Pyraminx 4-Step Beginner Method' },
        beginnerIntro: {
            vi: 'Căn chóp, xếp 3 tâm đáy, đưa 3 cạnh đáy vào và hoàn tất 3 cạnh tầng trên.',
            en: 'Align tips, match 3 bottom centers, insert bottom edges, and finish the top 3 edges.',
        },
        beginnerSteps: [
            {
                id: 'pyra-b-sledge',
                number: 1,
                title: { vi: 'Lật 2 cạnh tầng trên (Sledgehammer)', en: 'Flip Two Top Edges (Sledgehammer)' },
                goal: { vi: 'Lật ngược 2 viên cạnh mặt trước ở tầng cuối cùng.', en: 'Flip two edges in place on the final layer.' },
                explanation: {
                    vi: 'Đặt 2 cạnh cần lật ngay phía trước rồi dùng tổ hợp Sledgehammer R\' L R L\' U L\' U\' L.',
                    en: "Place the two flipped edges in front and execute R' L R L' U L' U' L.",
                },
                cases: [
                    {
                        id: 'pyra-flip-2',
                        code: 'L3E Flip',
                        name: { vi: 'Lật 2 cạnh tầng trên', en: '2-Edge Flip' },
                        group: 'pyra-l3e',
                        groupLabel: { vi: 'L3E', en: 'L3E' },
                        algorithm: "R' L R L' U L' U' L",
                        maskPreset: 'last-layer',
                    },
                ],
            },
        ],
        advancedSections: [
            {
                id: 'pyra-l3e',
                title: { vi: 'L3E — Hoán vị 3 cạnh cuối', en: 'L3E — Last 3 Edges' },
                subtitle: {
                    vi: 'Xử lý trọn vẹn tầng cuối trong 1 nhìn (mở rộng đầy đủ L3E/L4E ở Giai đoạn 4).',
                    en: 'Solve the final edges in one look (full L3E/L4E library in Stage 4).',
                },
                cases: [
                    {
                        id: 'pyra-cw-cycle',
                        code: 'L3E CW',
                        name: { vi: 'Xoay vòng 3 cạnh cùng chiều', en: '3-Edge Clockwise Cycle' },
                        group: 'pyra-l3e',
                        groupLabel: { vi: 'L3E', en: 'L3E' },
                        algorithm: "R U R' U R U R'",
                        maskPreset: 'last-layer',
                        recognition: {
                            vi: '3 cạnh tầng trên cần dịch vòng theo chiều kim đồng hồ.',
                            en: 'Three top edges cycle clockwise around the top vertex.',
                        },
                        pattern: {
                            kind: 'pyraminx',
                            highlights: ['leftEdge', 'rightEdge', 'bottomEdge'],
                            arrows: ['left-right', 'top-left'],
                        },
                    },
                ],
            },
        ],
    },
    {
        slug: 'skewb',
        puzzleId: 'skewb',
        category: 'special',
        defaultVariantId: '2',
        title: { vi: 'Skewb (Lập Phương Cắt Chéo)', en: 'Skewb (Corner-Turning)' },
        tagline: {
            vi: 'Xoay 120° quanh 4 trục góc — chinh phục dễ dàng với Sledgehammer & Sarah\'s Method.',
            en: "120° diagonal corner turns — master it fast with Sledgehammer & Sarah's Method.",
        },
        difficulty: 'intermediate',
        stats: { pieces: '14', turnAngle: '120°', methodsCount: "Sarah's Beg · Int" },
        hubPattern: {
            kind: 'skewb',
            highlights: ['center', 'tl', 'br'],
            arrows: ['tl-br'],
        },
        overview: {
            intro: {
                vi: 'Skewb nhìn bên ngoài như hình lập phương nhưng các đường cắt đi chéo qua tâm khối. Mỗi lần xoay góc sẽ dịch chuyển cùng lúc nửa khối Skewb!',
                en: 'Skewb looks cubic outside yet slices diagonally straight through the core — every corner turn rotates half the entire puzzle!',
            },
            structure: {
                vi: 'Gồm 6 viên tâm hình thoi và 8 viên góc xoay theo 4 trục đường chéo không gian.',
                en: 'Consists of 6 diamond face centers and 8 corners turning around 4 space diagonals.',
            },
            keyFacts: [
                {
                    vi: 'Chỉ cần thuộc duy nhất tổ hợp 4 bước Sledgehammer (R\' L R L\') là đã giải được toàn bộ Skewb!',
                    en: "A single 4-move trigger — Sledgehammer (R' L R L') — is enough to solve the whole Skewb!",
                },
                {
                    vi: 'Mỗi lần thực hiện Sledgehammer sẽ đổi chỗ 2 cặp tâm và xoay hướng 4 góc.',
                    en: 'One Sledgehammer swaps two pairs of centers and twists four corners.',
                },
            ],
        },
        notationIntro: {
            vi: 'Các ký hiệu R, L, U, B đại diện cho 4 góc xoay chính 120° (R = trước-phải, L = trước-trái, U = trên-sau-phải, B = trên-sau-trái).',
            en: 'R, L, U, B denote the 4 primary 120° corner axes (R front-right, L front-left, U back-right, B back-left).',
        },
        notationItems: [
            { symbol: 'R', title: { vi: 'Góc Trước-Phải (R)', en: 'Front-Right Corner (R)' }, desc: { vi: 'Xoay góc trước-phải 120° CW.', en: 'Turn front-right corner 120° CW.' }, demoAlg: 'R' },
            { symbol: "R'", title: { vi: 'Góc Phải Ngược', en: 'Right Prime' }, desc: { vi: 'Bước mở đầu của Sledgehammer.', en: 'Opening move of Sledgehammer.' }, demoAlg: "R'" },
            { symbol: 'L', title: { vi: 'Góc Trước-Trái (L)', en: 'Front-Left Corner (L)' }, desc: { vi: 'Xoay góc trước-trái 120° CW.', en: 'Turn front-left corner 120° CW.' }, demoAlg: 'L' },
            { symbol: 'U', title: { vi: 'Góc Trên-Sau-Phải (U)', en: 'Top-Back-Right (U)' }, desc: { vi: 'Xoay góc sau-phải 120° CW.', en: 'Turn back-right corner 120° CW.' }, demoAlg: 'U' },
            { symbol: 'B', title: { vi: 'Góc Sau-Trái (B)', en: 'Back-Left Corner (B)' }, desc: { vi: 'Xoay góc sau-trái 120° CW.', en: 'Turn back-left corner 120° CW.' }, demoAlg: 'B' },
        ],
        beginnerTitle: { vi: "Sarah's Beginner Method (Sledgehammer)", en: "Sarah's Beginner Method (Sledgehammer)" },
        beginnerIntro: {
            vi: 'Làm chủ Sledgehammer R\' L R L\' để định hướng 4 góc vàng và đưa tâm về đúng mặt.',
            en: "Master Sledgehammer (R' L R L') to orient the top corners and permute centers cleanly.",
        },
        beginnerSteps: [
            {
                id: 'skewb-b-sledge',
                number: 1,
                title: { vi: 'Tổ hợp cốt lõi: Sledgehammer', en: 'Core Trigger: Sledgehammer' },
                goal: { vi: 'Hoán đổi tâm Trên ↔ Trước & Phải ↔ Trái đồng thời xoay góc tầng trên.', en: 'Swap Top↔Front & Right↔Left centers while orienting top corners.' },
                explanation: {
                    vi: 'Giữ mặt trắng đã giải ở đáy (D) — Sledgehammer R\' L R L\' giữ nguyên hoàn toàn mặt đáy trắng không bị xáo trộn.',
                    en: "Keep your solved white face on the bottom (D) — R' L R L' leaves the bottom face completely intact.",
                },
                cases: [
                    {
                        id: 'skewb-sledgehammer',
                        code: 'Sledge',
                        name: { vi: 'Sledgehammer (R\' L R L\')', en: "Sledgehammer (R' L R L')" },
                        group: 'skewb-core',
                        groupLabel: { vi: 'Core', en: 'Core' },
                        algorithm: "R' L R L'",
                        maskPreset: 'last-layer',
                    },
                ],
            },
        ],
        advancedSections: [
            {
                id: 'skewb-int',
                title: { vi: "Sarah's Intermediate", en: "Sarah's Intermediate" },
                subtitle: {
                    vi: 'Kết hợp Sledgehammer & Hedge Slammer để giải U-Perm, Z-Perm, H-Perm (mở rộng đầy đủ ở Giai đoạn 4).',
                    en: 'Combine Sledgehammer & Hedge Slammer for U, Z, and H center perms (full guide in Stage 4).',
                },
                cases: [
                    {
                        id: 'skewb-h-perm',
                        code: 'H-Perm',
                        name: { vi: 'Đổi 2 cặp tâm đối (Triple Sledge)', en: 'Opposite Center Swap (Triple Sledge)' },
                        group: 'skewb-perm',
                        groupLabel: { vi: 'Center Perm', en: 'Center Perm' },
                        algorithm: "R' L R L' R' L R L' R' L R L'",
                        maskPreset: 'full',
                        recognition: {
                            vi: 'Tất cả 8 góc đã đúng, chỉ 2 cặp tâm bị đổi chỗ.',
                            en: 'All 8 corners solved; two pairs of centers need to swap.',
                        },
                        pattern: {
                            kind: 'skewb',
                            highlights: ['center'],
                            arrows: ['tl-br', 'tr-bl'],
                        },
                    },
                ],
            },
        ],
    },
    {
        slug: 'megaminx',
        puzzleId: 'megaminx',
        category: 'special',
        defaultVariantId: '3',
        title: { vi: 'Megaminx (Thập Nhị Diện 12 Mặt)', en: 'Megaminx Dodecahedron' },
        tagline: {
            vi: '62 mảnh xoay góc 72° ngũ giác — từ xây tầng F2L/S2L đến 4-Look Last Layer (4LLL).',
            en: '62 pieces with 72° pentagonal turns — from F2L/S2L layers to 4-Look Last Layer (4LLL).',
        },
        difficulty: 'expert',
        stats: { pieces: '62', turnAngle: '72°', methodsCount: 'LBL · 4LLL' },
        hubPattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, true, false, true, false],
            cornerHighlights: [false, true, false, false, false],
        },
        overview: {
            intro: {
                vi: 'Megaminx có 12 mặt ngũ giác đều với 12 màu khác nhau. Nếu bạn đã biết giải 3x3, bạn đã nắm sẵn hơn 80% tư duy để chinh phục khối khổng lồ này!',
                en: 'Megaminx features 12 pentagonal faces in 12 colors. If you can solve a 3x3, you already know over 80% of what it takes to master this giant!',
            },
            structure: {
                vi: 'Gồm 12 tâm ngũ giác cố định, 30 viên cạnh và 20 viên góc, xoay theo bội số 72° (5 nhịp = 1 vòng).',
                en: 'Includes 12 fixed pentagonal centers, 30 edges, and 20 corners turning in 72° steps (5 turns = full circle).',
            },
            keyFacts: [
                {
                    vi: 'Không có Parity — toàn bộ tầng cuối giải gọn bằng 4 bước 4LLL (EO → CO → EP → CP).',
                    en: 'No parity errors — finish the last pentagonal face cleanly with 4LLL (EO → CO → EP → CP).',
                },
                {
                    vi: 'Ký hiệu tầng cuối dùng U, F, R, L, BR, BL tương ứng 5 mặt ngũ giác bao quanh mặt đỉnh U.',
                    en: 'Last-layer algorithms use U, F, R, L, BR, BL for the 5 pentagonal faces ringing U.',
                },
            ],
        },
        notationIntro: {
            vi: 'Mặt đỉnh là U, bao quanh là 5 mặt ngũ giác: F (trước), R (trước-phải), BR (sau-phải), BL (sau-trái), L (trước-trái). Mỗi bước xoay 72°.',
            en: 'Top is U, surrounded by 5 faces: F (front), R (front-right), BR (back-right), BL (back-left), L (front-left). Each turn is 72°.',
        },
        notationItems: [
            { symbol: 'U', title: { vi: 'Mặt Đỉnh (72°)', en: 'Up Face (72°)' }, desc: { vi: 'Xoay mặt ngũ giác trên cùng 72° CW.', en: 'Turn the top pentagon 72° CW.' }, demoAlg: 'U' },
            { symbol: 'F', title: { vi: 'Mặt Trước', en: 'Front Face' }, desc: { vi: 'Xoay mặt ngũ giác phía trước 72° CW.', en: 'Turn the front pentagon 72° CW.' }, demoAlg: 'F' },
            { symbol: 'R', title: { vi: 'Mặt Trước-Phải', en: 'Front-Right Face' }, desc: { vi: 'Xoay mặt ngũ giác trước-phải 72° CW.', en: 'Turn front-right pentagon 72° CW.' }, demoAlg: 'R' },
            { symbol: 'L', title: { vi: 'Mặt Trước-Trái', en: 'Front-Left Face' }, desc: { vi: 'Xoay mặt ngũ giác trước-trái 72° CW.', en: 'Turn front-left pentagon 72° CW.' }, demoAlg: 'L' },
            { symbol: 'BR', title: { vi: 'Mặt Sau-Phải', en: 'Back-Right Face' }, desc: { vi: 'Xoay mặt ngũ giác sau-phải 72° CW.', en: 'Turn back-right pentagon 72° CW.' }, demoAlg: 'BR' },
        ],
        beginnerTitle: { vi: 'Giải Megaminx Theo Tầng', en: 'Megaminx Layer-by-Layer' },
        beginnerIntro: {
            vi: 'Xây ngôi sao đáy, ghép F2L & S2L bằng kỹ thuật tương tự 3x3, sau đó hoàn thiện ngôi sao tầng cuối.',
            en: 'Build the bottom star, pair F2L & S2L just like 3x3, then orient and permute the final star.',
        },
        beginnerSteps: [
            {
                id: 'mega-b-star',
                number: 1,
                title: { vi: 'Tạo ngôi sao tầng cuối (EO)', en: 'Build Last-Layer Star (EO)' },
                goal: { vi: 'Định hướng 5 cạnh mặt đỉnh U tạo hình ngôi sao 5 cánh.', en: 'Orient all 5 top-layer edges into a 5-point star.' },
                explanation: {
                    vi: 'Tương tự chữ thập vàng 3x3, dùng ngay công thức F R U R\' U\' F\' trên mặt ngũ giác!',
                    en: "Just like the 3x3 yellow cross, apply F R U R' U' F' directly on the pentagonal top!",
                },
                cases: [
                    {
                        id: 'mega-eo-basic',
                        code: 'EO 1',
                        name: { vi: 'Lật cạnh tạo ngôi sao (F R U R\' U\' F\')', en: "Star Edge Flip (F R U R' U' F')" },
                        group: 'mega-eo',
                        groupLabel: { vi: 'EO (Star)', en: 'EO (Star)' },
                        algorithm: "F R U R' U' F'",
                        maskPreset: 'last-layer',
                    },
                ],
            },
        ],
        advancedSections: [
            {
                id: 'mega-4lll',
                title: { vi: '4-Look Last Layer (4LLL)', en: '4-Look Last Layer (4LLL)' },
                subtitle: {
                    vi: 'Chia tầng cuối 12 mặt thành 4 bước gọn gàng: EO · CO · EP · CP (mở rộng đầy đủ ở Giai đoạn 4).',
                    en: 'Finish the final pentagonal face in 4 clean looks: EO · CO · EP · CP (full library in Stage 4).',
                },
                cases: [
                    {
                        id: 'mega-ep-sune',
                        code: 'EP Sune',
                        name: { vi: 'Hoán vị 3 cạnh ngôi sao (Sune)', en: '3-Edge Star Cycle (Sune)' },
                        group: 'mega-ep',
                        groupLabel: { vi: 'EP', en: 'EP' },
                        algorithm: "R U R' U R U2' R'",
                        maskPreset: 'last-layer',
                        recognition: {
                            vi: '2 cạnh kề nhau đã khớp màu mặt bên, 3 cạnh còn lại cần xoay vòng.',
                            en: '2 adjacent star edges solved; remaining 3 cycle around U.',
                        },
                        pattern: {
                            kind: 'megaminx',
                            centerHighlight: true,
                            edgeHighlights: [true, true, true, true, true],
                            cornerHighlights: [false, false, false, false, false],
                        },
                    },
                ],
            },
        ],
    },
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
