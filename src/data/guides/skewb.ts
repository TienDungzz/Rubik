import type { AlgorithmCase, PuzzleGuideConfig } from './types';

const SKEWB_CORE_TRIGGERS: readonly AlgorithmCase[] = [
    {
        id: 'skewb-sledge',
        code: 'Sledge',
        name: { vi: 'Sledgehammer (R\' L R L\')', en: "Sledgehammer (R' L R L')" },
        group: 'skewb-trigger',
        groupLabel: { vi: 'Tổ hợp cốt lõi (2)', en: 'Core Triggers (2)' },
        algorithm: "R' L R L'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Đổi tâm Trên↔Trước & Phải↔Trái đồng thời xoay 4 góc trên — giữ nguyên 100% mặt đáy trắng!',
            en: 'Swaps Top↔Front & Right↔Left centers and twists corners while leaving bottom face untouched!',
        },
        pattern: {
            kind: 'skewb',
            highlights: ['center', 'tl', 'tr'],
            arrows: ['tl-tr'],
        },
    },
    {
        id: 'skewb-hedge',
        code: 'Hedge',
        name: { vi: 'Hedge Slammer (L\' R L R\')', en: "Hedge Slammer (L' R L R')" },
        group: 'skewb-trigger',
        groupLabel: { vi: 'Tổ hợp cốt lõi (2)', en: 'Core Triggers (2)' },
        algorithm: "L' R L R'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Nghịch đảo chính xác của Sledgehammer — rất quan trọng trong Sarah\'s Intermediate.',
            en: "Exact inverse of Sledgehammer — essential for Sarah's Intermediate speed combos.",
        },
        pattern: {
            kind: 'skewb',
            highlights: ['center', 'bl', 'br'],
            arrows: ['bl-br'],
        },
    },
];

const SKEWB_INTERMEDIATE: readonly AlgorithmCase[] = [
    {
        id: 'skewb-double-sledge',
        code: '2× Sledge',
        name: { vi: 'Xoay thuần 4 góc (Peanut / Pi — 2× Sledge)', en: 'Pure 4-Corner Twist (Double Sledge)' },
        group: 'skewb-int',
        groupLabel: { vi: "Sarah's Intermediate (5)", en: "Sarah's Intermediate (5)" },
        algorithm: "R' L R L' R' L R L'",
        maskPreset: 'corners',
        recognition: {
            vi: 'Giữ nguyên cả 6 tâm ở đúng vị trí và chỉ xoay hướng 4 góc (chu kỳ 2 của tâm!).',
            en: 'Preserves all 6 face centers in place while twisting 4 corners.',
        },
        pattern: {
            kind: 'skewb',
            highlights: ['tl', 'tr', 'bl', 'br'],
        },
    },
    {
        id: 'skewb-h-perm',
        code: 'H-Perm',
        name: { vi: 'Đổi 2 cặp tâm đối (3× Sledgehammer)', en: 'Opposite Center Swap (Triple Sledge)' },
        group: 'skewb-int',
        groupLabel: { vi: "Sarah's Intermediate (5)", en: "Sarah's Intermediate (5)" },
        algorithm: "R' L R L' R' L R L' R' L R L'",
        maskPreset: 'full',
        recognition: {
            vi: 'Cả 8 góc đã đúng hoàn toàn, chỉ 2 cặp tâm (Trên↔Trước và Phải↔Trái) bị đổi chỗ.',
            en: 'All 8 corners solved; swaps Top↔Front and Right↔Left centers cleanly.',
        },
        pattern: {
            kind: 'skewb',
            highlights: ['center'],
            arrows: ['tl-br', 'tr-bl'],
        },
    },
    {
        id: 'skewb-u-perm',
        code: 'U-Perm',
        name: { vi: 'Xoay vòng 3 tâm (Sledge + y2 + Sledge)', en: '3-Center Cycle (U-Perm)' },
        group: 'skewb-int',
        groupLabel: { vi: "Sarah's Intermediate (5)", en: "Sarah's Intermediate (5)" },
        algorithm: "R' L R L' y2 R' L R L' y2",
        maskPreset: 'full',
        recognition: {
            vi: '1 mặt bên và mặt đáy đã hoàn thiện, 3 tâm còn lại dịch vòng quanh khối.',
            en: 'Bottom and one side face solved; cycles the remaining 3 centers smoothly.',
        },
        pattern: {
            kind: 'skewb',
            highlights: ['center', 'tl', 'br'],
            arrows: ['tl-br'],
        },
    },
    {
        id: 'skewb-z-perm',
        code: 'Z-Perm',
        name: { vi: 'Đổi 2 cặp tâm kề (Sledge + y\' + 2× Sledge)', en: 'Adjacent Center Swap (Z-Perm)' },
        group: 'skewb-int',
        groupLabel: { vi: "Sarah's Intermediate (5)", en: "Sarah's Intermediate (5)" },
        algorithm: "R' L R L' y' R' L R L' R' L R L' y",
        maskPreset: 'full',
        recognition: {
            vi: 'Tổ hợp Sledgehammer chuyển góc y\' giúp xử lý nhanh thế tâm kề Z-Perm.',
            en: 'Sledgehammer combo with y\' rotation resolving adjacent center pairs.',
        },
        pattern: {
            kind: 'skewb',
            highlights: ['center'],
            arrows: ['tl-tr', 'bl-br'],
        },
    },
    {
        id: 'skewb-sledge-hedge',
        code: 'Sledge+Hedge',
        name: { vi: 'Tổ hợp Sledge + y + Hedge (Hoán đổi chéo)', en: 'Sledge + y + Hedge Combo' },
        group: 'skewb-int',
        groupLabel: { vi: "Sarah's Intermediate (5)", en: "Sarah's Intermediate (5)" },
        algorithm: "R' L R L' y L' R L R' y'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Kết hợp Sledgehammer và Hedge Slammer để vừa định hướng góc vừa dịch tâm trong 1 bước.',
            en: 'Combines Sledgehammer and Hedge Slammer to influence corners and centers together.',
        },
        pattern: {
            kind: 'skewb',
            highlights: ['center', 'tr', 'bl'],
            arrows: ['tr-bl'],
        },
    },
];

export const SKEWB_GUIDE: PuzzleGuideConfig = {
    slug: 'skewb',
    puzzleId: 'skewb',
    category: 'special',
    defaultVariantId: '2',
    title: { vi: 'Skewb (Lập Phương Cắt Chéo)', en: 'Skewb (Corner-Turning)' },
    tagline: {
        vi: 'Xoay 120° quanh 4 trục góc — chinh phục trọn vẹn với Sarah\'s Beginner & Intermediate.',
        en: "120° diagonal corner turns — master it completely with Sarah's Beginner & Intermediate.",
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
            vi: 'Skewb có hình dáng ngoài là khối lập phương nhưng các mặt phẳng cắt đi xuyên chéo qua tâm khối. Mỗi lần xoay 1 góc 120° sẽ kéo theo cả nửa khối Skewb!',
            en: 'Skewb looks cubic on the outside yet cuts diagonally right through its core — every 120° corner turn moves half the puzzle at once!',
        },
        structure: {
            vi: 'Gồm 6 viên tâm hình thoi (di chuyển tự do giữa các mặt!) và 8 viên góc chia làm 2 nhóm tứ diện đan xen.',
            en: 'Consists of 6 mobile diamond face centers and 8 corners forming two interlocking tetrahedral orbits.',
        },
        keyFacts: [
            {
                vi: 'Kỳ diệu: Chỉ cần thuộc ĐÚNG 1 tổ hợp 4 bước Sledgehammer (R\' L R L\') là đã giải được mọi trạng thái Skewb!',
                en: "Amazing fact: Mastering ONE single 4-move trigger — Sledgehammer (R' L R L') — solves the entire Skewb!",
            },
            {
                vi: 'Sledgehammer có chu kỳ 6: lặp 2 lần giữ nguyên 6 tâm (chỉ xoay góc), lặp 3 lần giữ nguyên 8 góc (chỉ đổi tâm).',
                en: 'Sledgehammer has order 6: 2× preserves all centers (twists corners), 3× preserves all corners (swaps centers).',
            },
        ],
    },
    notationIntro: {
        vi: 'Ký hiệu R, L, U, B đại diện cho 4 trục góc 120°: R (Trước-Phải), L (Trước-Trái), U (Trên-Sau-Phải), B (Trên-Sau-Trái) kèm xoay khối y.',
        en: 'R, L, U, B represent the 4 diagonal 120° axes (R front-right, L front-left, U back-right, B back-left) plus whole-cube y rotations.',
    },
    notationItems: [
        { symbol: 'R', title: { vi: 'Góc Trước-Phải (R)', en: 'Front-Right Corner (R)' }, desc: { vi: 'Xoay nửa khối quanh góc trước-phải 120° CW.', en: 'Turn front-right corner 120° CW.' }, demoAlg: 'R' },
        { symbol: "R'", title: { vi: 'Góc Phải Ngược (R\')', en: 'Right Prime (R\')' }, desc: { vi: 'Bước đầu tiên của Sledgehammer.', en: 'Opening turn of Sledgehammer.' }, demoAlg: "R'" },
        { symbol: 'L', title: { vi: 'Góc Trước-Trái (L)', en: 'Front-Left Corner (L)' }, desc: { vi: 'Xoay nửa khối quanh góc trước-trái 120° CW.', en: 'Turn front-left corner 120° CW.' }, demoAlg: 'L' },
        { symbol: "L'", title: { vi: 'Góc Trái Ngược (L\')', en: 'Left Prime (L\')' }, desc: { vi: 'Bước mở đầu của Hedge Slammer.', en: 'Opening turn of Hedge Slammer.' }, demoAlg: "L'" },
        { symbol: 'U', title: { vi: 'Góc Sau-Phải (U)', en: 'Back-Right Corner (U)' }, desc: { vi: 'Xoay nửa khối quanh góc sau-phải 120° CW.', en: 'Turn back-right corner 120° CW.' }, demoAlg: 'U' },
        { symbol: 'B', title: { vi: 'Góc Sau-Trái (B)', en: 'Back-Left Corner (B)' }, desc: { vi: 'Xoay nửa khối quanh góc sau-trái 120° CW.', en: 'Turn back-left corner 120° CW.' }, demoAlg: 'B' },
        { symbol: 'y', title: { vi: 'Xoay Cả Khối (y)', en: 'Cube Rotation (y)' }, desc: { vi: 'Xoay toàn bộ Skewb 90° quanh trục đứng.', en: 'Rotate the whole Skewb 90° around Y.' }, demoAlg: 'y' },
    ],
    beginnerTitle: { vi: "Giải Skewb 3 Bước (Sarah's Beginner Method)", en: "3-Step Skewb Guide (Sarah's Beginner Method)" },
    beginnerIntro: {
        vi: 'Phương pháp nổi tiếng nhất thế giới để học Skewb: chỉ xoay quanh tổ hợp Sledgehammer R\' L R L\'.',
        en: "The world's most popular Skewb beginner method — built entirely around Sledgehammer (R' L R L').",
    },
    beginnerSteps: [
        {
            id: 'skewb-s1-white',
            number: 1,
            title: { vi: 'Bước 1: Dựng mặt Trắng đầu tiên (đúng 4 góc đáy)', en: 'Step 1: Solve the First White Face' },
            goal: { vi: 'Đưa 4 góc trắng vây quanh tâm Trắng ở đáy sao cho màu hông của từng cặp góc khớp nhau.', en: 'Seat all 4 white corners around the bottom White center with matching side colors.' },
            explanation: {
                vi: 'Đây là bước hoàn toàn trực quan (mỗi góc chỉ cần 1–2 nhịp xoay). Khi xong mặt Trắng, đặt cố định mặt Trắng ở ĐÁY (D) cho toàn bộ các bước tiếp theo.',
                en: 'Build the white layer intuitively (1–2 moves per corner), then keep the completed White face firmly on the BOTTOM (D) for the rest of the solve.',
            },
            cases: [
                {
                    id: 'skewb-b1-corner',
                    code: 'Tầng đáy',
                    name: { vi: 'Đưa góc vào mặt đáy (R\' L R)', en: "Corner Insert Demo (R' L R)" },
                    group: 'skewb-b1',
                    groupLabel: { vi: 'Bước 1', en: 'Step 1' },
                    algorithm: "R' L R",
                    maskPreset: 'full',
                },
            ],
        },
        {
            id: 'skewb-s2-corners',
            number: 2,
            title: { vi: 'Bước 2: Định hướng 4 góc Vàng bằng Sledgehammer', en: 'Step 2: Orient All 4 Yellow Corners' },
            goal: { vi: 'Xoay cả 4 góc tầng trên để mặt vàng hướng lên đỉnh (chưa cần tâm vàng lên trên).', en: 'Orient all 4 top corners yellow-up (ignore the top center for now).' },
            explanation: {
                vi: 'Chỉ có 2 thế góc: (1) Thế Pi — 0 góc vàng trên đỉnh, 2 góc vàng mặt phải + 2 góc đối diện nhau mặt trái → chạy 1 lần Sledgehammer. (2) Thế Peanut — 2 góc vàng chéo nhau → giữ 1 góc vàng ở trước-phải rồi chạy Sledgehammer để đưa về thế Pi, sau đó chạy thêm 1 lần nữa!',
                en: "Only 2 cases exist: Pi (0 top yellow corners, headlights on one side) solves in 1 Sledgehammer; Peanut (2 diagonal yellow corners) turns into Pi after 1 Sledgehammer.",
            },
            cases: [
                {
                    id: 'skewb-b2-sledge',
                    code: 'Sledge',
                    name: { vi: 'Sledgehammer (R\' L R L\')', en: "Sledgehammer (R' L R L')" },
                    group: 'skewb-b2',
                    groupLabel: { vi: 'Bước 2', en: 'Step 2' },
                    algorithm: "R' L R L'",
                    maskPreset: 'corners',
                },
            ],
        },
        {
            id: 'skewb-s3-centers',
            number: 3,
            title: { vi: 'Bước 3: Đưa tâm Vàng lên đỉnh & hoàn thiện 4 tâm hông', en: 'Step 3: Solve Yellow Center & Final 4 Side Centers' },
            goal: { vi: 'Đưa tâm Vàng lên mặt U rồi xoay vòng 3 tâm hông để hoàn thành 6 mặt.', en: 'Move the Yellow center to U and cycle the remaining side centers to finish.' },
            explanation: {
                vi: 'Đặt tâm Vàng ở mặt SAU (hoặc TRƯỚC) rồi chạy Sledgehammer + y2 + Sledgehammer để đổi tâm mà không làm lật lại 4 góc vàng. Khi tâm Vàng đã lên đỉnh, lặp lại cụm U-Perm hoặc H-Perm cho 4 tâm hông là hoàn thành!',
                en: 'Use Sledgehammer + y2 + Sledgehammer (U-Perm) to cycle 3 centers without disturbing your solved corners until all 6 faces match!',
            },
            cases: [
                {
                    id: 'skewb-b3-uperm',
                    code: 'U-Perm',
                    name: { vi: 'Xoay vòng 3 tâm (Sledge + y2 + Sledge)', en: '3-Center Cycle (Sledge + y2 + Sledge)' },
                    group: 'skewb-b3',
                    groupLabel: { vi: 'Bước 3', en: 'Step 3' },
                    algorithm: "R' L R L' y2 R' L R L' y2",
                    maskPreset: 'full',
                },
            ],
        },
    ],
    advancedSections: [
        {
            id: 'skewb-adv-triggers',
            title: { vi: '2 Tổ Hợp Nền Tảng (Sledgehammer & Hedge Slammer)', en: 'Core Triggers (Sledge & Hedge)' },
            subtitle: {
                vi: 'Hai động tác đối xứng nền tảng tạo nên mọi công thức tốc độ trên Skewb.',
                en: 'The two mirror 4-move triggers powering every fast Skewb method.',
            },
            cases: SKEWB_CORE_TRIGGERS,
        },
        {
            id: 'skewb-adv-int',
            title: { vi: "Sarah's Intermediate — Xử Lý Góc & Tâm Nhanh", en: "Sarah's Intermediate — Fast Cases" },
            subtitle: {
                vi: 'Các tổ hợp U-Perm, H-Perm, Z-Perm và xoay thuần 4 góc giúp rút ngắn thời gian xuống dưới 6 giây.',
                en: 'U-Perm, H-Perm, Z-Perm, and pure corner twists for sub-6 solves.',
            },
            cases: SKEWB_INTERMEDIATE,
        },
    ],
};
