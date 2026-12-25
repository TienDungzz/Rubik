import type { AlgorithmCase, PuzzleGuideConfig } from './types';

const PYRAMINX_L3E_5: readonly AlgorithmCase[] = [
    {
        id: 'pyra-l3e-cw',
        code: 'L3E 1 (CW)',
        name: { vi: 'Xoay vòng 3 cạnh cùng chiều (CW Cycle)', en: '3-Edge Clockwise Cycle' },
        group: 'pyra-l3e',
        groupLabel: { vi: 'Full L3E (5)', en: 'Full L3E (5)' },
        algorithm: "R U R' U R U R'",
        maskPreset: 'last-layer',
        recognition: {
            vi: '3 cạnh tầng trên đều đúng hướng màu nhưng cần dịch vòng theo chiều kim đồng hồ.',
            en: 'All 3 top edges are oriented and cycle clockwise around U.',
        },
        pattern: {
            kind: 'pyraminx',
            highlights: ['leftEdge', 'rightEdge', 'bottomEdge'],
            arrows: ['left-right', 'top-left'],
        },
    },
    {
        id: 'pyra-l3e-ccw',
        code: 'L3E 2 (CCW)',
        name: { vi: 'Xoay vòng 3 cạnh ngược chiều (CCW Cycle)', en: '3-Edge Counter-Clockwise Cycle' },
        group: 'pyra-l3e',
        groupLabel: { vi: 'Full L3E (5)', en: 'Full L3E (5)' },
        algorithm: "R U' R' U' R U' R'",
        maskPreset: 'last-layer',
        recognition: {
            vi: '3 cạnh tầng trên cần dịch vòng ngược chiều kim đồng hồ (chỉ đổi U thành U\').',
            en: 'All 3 top edges cycle counter-clockwise (same as CW with U\' turns).',
        },
        pattern: {
            kind: 'pyraminx',
            highlights: ['leftEdge', 'rightEdge', 'bottomEdge'],
            arrows: ['left-right', 'top-right'],
        },
    },
    {
        id: 'pyra-l3e-flip',
        code: 'L3E 3 (Flip)',
        name: { vi: 'Lật tại chỗ 2 cạnh mặt trước (2-Edge Flip)', en: 'Pure 2-Edge Flip' },
        group: 'pyra-l3e',
        groupLabel: { vi: 'Full L3E (5)', en: 'Full L3E (5)' },
        algorithm: "R' L R L' U L' U' L",
        maskPreset: 'last-layer',
        recognition: {
            vi: '3 cạnh đã đúng vị trí nhưng 2 cạnh phía trước bị lật ngược màu — Sledgehammer + U + chèn trái.',
            en: 'Edges sit in place with 2 front edges flipped — Sledgehammer followed by U + left insert.',
        },
        pattern: {
            kind: 'pyraminx',
            highlights: ['leftEdge', 'rightEdge'],
            arrows: ['left-right'],
        },
    },
    {
        id: 'pyra-l3e-right-flip',
        code: 'L3E 4 (Right)',
        name: { vi: 'Dịch vòng + lật cạnh phải (Right Cycle-Flip)', en: 'Right Cycle + Flip' },
        group: 'pyra-l3e',
        groupLabel: { vi: 'Full L3E (5)', en: 'Full L3E (5)' },
        algorithm: "L R' L' R U' R U R'",
        maskPreset: 'last-layer',
        recognition: {
            vi: '1 cạnh đúng hướng ở mặt sau, 2 cạnh trước vừa lệch vị trí vừa ngược hướng (Hedge + chèn phải).',
            en: 'Hedge Slammer followed by U\' + right insert — mirror of L3E 3.',
        },
        pattern: {
            kind: 'pyraminx',
            highlights: ['rightEdge', 'bottomEdge'],
            arrows: ['top-right'],
        },
    },
    {
        id: 'pyra-l3e-left-flip',
        code: 'L3E 5 (Left)',
        name: { vi: 'Dịch vòng + lật cạnh trái (Left Cycle-Flip)', en: 'Left Cycle + Flip' },
        group: 'pyra-l3e',
        groupLabel: { vi: 'Full L3E (5)', en: 'Full L3E (5)' },
        algorithm: "R U R' U' R' L R L'",
        maskPreset: 'last-layer',
        recognition: {
            vi: '3 cạnh dịch vòng kết hợp lật ngược về bên trái — R U R\' U\' + Sledgehammer.',
            en: "3-edge cycle with left flip — R U R' U' directly into Sledgehammer.",
        },
        pattern: {
            kind: 'pyraminx',
            highlights: ['leftEdge', 'bottomEdge'],
            arrows: ['top-left'],
        },
    },
];

const PYRAMINX_L4E_KEYHOLE: readonly AlgorithmCase[] = [
    {
        id: 'pyra-sledge',
        code: 'Sledge',
        name: { vi: 'Sledgehammer Pyraminx (R\' L R L\')', en: "Pyraminx Sledgehammer (R' L R L')" },
        group: 'pyra-l4e',
        groupLabel: { vi: 'Keyhole & L4E (4)', en: 'Keyhole & L4E (4)' },
        algorithm: "R' L R L'",
        maskPreset: 'full',
        recognition: {
            vi: 'Tổ hợp 4 bước nền tảng của L4E: chèn cạnh mặt trước đồng thời lật 2 cạnh tầng trên.',
            en: 'Foundational 4-move L4E trigger inserting a front edge while flipping top edges.',
        },
        pattern: {
            kind: 'pyraminx',
            highlights: ['leftEdge', 'rightEdge', 'bottomEdge'],
            arrows: ['left-right'],
        },
    },
    {
        id: 'pyra-hedge',
        code: 'Hedge',
        name: { vi: 'Hedge Slammer (L R\' L\' R)', en: "Hedge Slammer (L R' L' R)" },
        group: 'pyra-l4e',
        groupLabel: { vi: 'Keyhole & L4E (4)', en: 'Keyhole & L4E (4)' },
        algorithm: "L R' L' R",
        maskPreset: 'full',
        recognition: {
            vi: 'Nghịch đảo gương của Sledgehammer — dùng cho các thế L4E bên tay trái.',
            en: 'Exact mirror/inverse of Sledgehammer for left-side L4E inserts.',
        },
        pattern: {
            kind: 'pyraminx',
            highlights: ['leftEdge', 'rightEdge', 'bottomEdge'],
            arrows: ['left-right'],
        },
    },
    {
        id: 'pyra-keyhole-r',
        code: 'Keyhole R',
        name: { vi: 'Chèn cạnh Keyhole phải (R U\' R\')', en: "Keyhole Right Insert (R U' R')" },
        group: 'pyra-l4e',
        groupLabel: { vi: 'Keyhole & L4E (4)', en: 'Keyhole & L4E (4)' },
        algorithm: "R U' R'",
        maskPreset: 'full',
        recognition: {
            vi: 'Kỹ thuật 3 bước đưa cạnh tầng đáy vào khe bên phải siêu nhanh trong phương pháp Keyhole.',
            en: 'Ultra-fast 3-move Keyhole insertion into the right slot.',
        },
        pattern: {
            kind: 'pyraminx',
            highlights: ['rightEdge', 'rightTip'],
            arrows: ['top-right'],
        },
    },
    {
        id: 'pyra-keyhole-l',
        code: 'Keyhole L',
        name: { vi: 'Chèn cạnh Keyhole trái (L\' U L)', en: "Keyhole Left Insert (L' U L)" },
        group: 'pyra-l4e',
        groupLabel: { vi: 'Keyhole & L4E (4)', en: 'Keyhole & L4E (4)' },
        algorithm: "L' U L",
        maskPreset: 'full',
        recognition: {
            vi: 'Đối xứng gương của Keyhole R — chèn cạnh vào khe bên trái chỉ trong 3 bước.',
            en: 'Mirror of Keyhole R — 3-move insertion into the left slot.',
        },
        pattern: {
            kind: 'pyraminx',
            highlights: ['leftEdge', 'leftTip'],
            arrows: ['top-left'],
        },
    },
];

export const PYRAMINX_GUIDE: PuzzleGuideConfig = {
    slug: 'pyraminx',
    puzzleId: 'pyraminx',
    category: 'special',
    defaultVariantId: '3',
    title: { vi: 'Pyraminx (Tứ Diện 4 Mặt)', en: 'Pyraminx Tetrahedron' },
    tagline: {
        vi: 'Khối kim tự tháp xoay 120° quanh 4 đỉnh — từ 4 bước Layer-by-Layer đến trọn bộ 5 L3E & L4E.',
        en: '120° vertex-turning pyramid — from 4-step Layer-by-Layer to complete 5-case L3E & L4E.',
    },
    difficulty: 'beginner',
    stats: { pieces: '14', turnAngle: '120°', methodsCount: 'LBL · Full L3E · L4E' },
    hubPattern: {
        kind: 'pyraminx',
        highlights: ['topTip', 'leftEdge', 'rightEdge', 'bottomEdge'],
        arrows: ['left-right'],
    },
    overview: {
        intro: {
            vi: 'Pyraminx là khối tứ diện đều 4 mặt (Vàng, Xanh dương, Đỏ, Xanh lá), được Uwe Mèffert phổ biến rộng rãi. Đây là một trong những khối Rubik thân thiện nhất cho người mới với tốc độ giải cực nhanh.',
            en: 'Pyraminx is a 4-face regular tetrahedron popularized by Uwe Mèffert. Its clean 120° turns make it one of the most approachable and fastest WCA puzzles.',
        },
        structure: {
            vi: 'Gồm 4 chóp nhỏ xoay độc lập (Tips), 4 tâm trục gắn ngay dưới chóp và 6 viên cạnh 2 màu di chuyển giữa các tầng.',
            en: 'Contains 4 trivial tips, 4 axial centers directly beneath them, and 6 two-color edge pieces.',
        },
        keyFacts: [
            {
                vi: '4 chóp nhỏ (u, l, r, b) không ảnh hưởng đến phần thân — bạn có thể xoay khớp chóp ngay từ giây đầu tiên!',
                en: 'The 4 tips (u, l, r, b) are completely independent — align each tip with its adjacent center right away!',
            },
            {
                vi: 'Tầng cuối của Layer-by-Layer chỉ có ĐÚNG 5 trường hợp L3E, thuộc hết trong 15 phút là giải mượt.',
                en: 'The entire Layer-by-Layer last layer has ONLY 5 L3E cases — master all 5 in 15 minutes.',
            },
        ],
    },
    notationIntro: {
        vi: '4 đỉnh mang tên U (Trên), L (Trước-Trái), R (Trước-Phải), B (Sau). Chữ HOA xoay cả thân + chóp 120°; chữ thường chỉ xoay riêng chóp nhỏ.',
        en: 'Vertices are named U (top), L (front-left), R (front-right), and B (back). UPPERCASE turns body + tip 120°; lowercase turns tips only.',
    },
    notationItems: [
        { symbol: 'U', title: { vi: 'Tầng Đỉnh Trên (U)', en: 'Top Layer (U)' }, desc: { vi: 'Xoay chóp + tầng đỉnh trên 120° CW.', en: 'Turn top vertex body 120° CW.' }, demoAlg: 'U' },
        { symbol: 'R', title: { vi: 'Tầng Đỉnh Phải (R)', en: 'Right Layer (R)' }, desc: { vi: 'Xoay tầng đỉnh trước-phải 120° CW.', en: 'Turn front-right vertex body 120° CW.' }, demoAlg: 'R' },
        { symbol: "R'", title: { vi: 'Đỉnh Phải Ngược (R\')', en: 'Right Prime (R\')' }, desc: { vi: 'Xoay tầng đỉnh phải 120° CCW.', en: 'Turn front-right vertex body 120° CCW.' }, demoAlg: "R'" },
        { symbol: 'L', title: { vi: 'Tầng Đỉnh Trái (L)', en: 'Left Layer (L)' }, desc: { vi: 'Xoay tầng đỉnh trước-trái 120° CW.', en: 'Turn front-left vertex body 120° CW.' }, demoAlg: 'L' },
        { symbol: 'B', title: { vi: 'Tầng Đỉnh Sau (B)', en: 'Back Layer (B)' }, desc: { vi: 'Xoay tầng đỉnh sau 120° CW.', en: 'Turn back vertex body 120° CW.' }, demoAlg: 'B' },
        { symbol: 'u', title: { vi: 'Chóp Trên (u)', en: 'Top Tip (u)' }, desc: { vi: 'Chỉ xoay riêng chóp nhỏ trên cùng 120° CW.', en: 'Turn only the small top tip 120° CW.' }, demoAlg: 'u' },
        { symbol: 'r', title: { vi: 'Chóp Phải (r)', en: 'Right Tip (r)' }, desc: { vi: 'Chỉ xoay riêng chóp nhỏ trước-phải 120° CW.', en: 'Turn only the front-right tip 120° CW.' }, demoAlg: 'r' },
        { symbol: 'l', title: { vi: 'Chóp Trái (l)', en: 'Left Tip (l)' }, desc: { vi: 'Chỉ xoay riêng chóp nhỏ trước-trái 120° CW.', en: 'Turn only the front-left tip 120° CW.' }, demoAlg: 'l' },
    ],
    beginnerTitle: { vi: 'Giải Pyraminx 4 Bước (Layer-by-Layer)', en: 'Pyraminx 4-Step Beginner Method' },
    beginnerIntro: {
        vi: 'Lộ trình 4 bước rõ ràng: Căn chóp → Ghép 3 tâm đáy → Chèn 3 cạnh đáy → Hoàn tất 3 cạnh tầng trên.',
        en: 'Clear 4-step beginner pipeline: Align Tips → Match Bottom Centers → Insert Bottom Edges → Solve Top 3 Edges.',
    },
    beginnerSteps: [
        {
            id: 'pyra-s1-tips',
            number: 1,
            title: { vi: 'Bước 1: Xoay 4 chóp nhỏ khớp màu tâm (Tips)', en: 'Step 1: Align All 4 Corner Tips' },
            goal: { vi: 'Mỗi chóp nhỏ u, l, r, b khớp màu hoàn hảo với mảnh tâm trục ngay sát bên dưới nó.', en: 'Match every small tip with its adjacent axial center.' },
            explanation: {
                vi: 'Mỗi chóp chỉ có 3 trạng thái (tối đa 1 lần xoay 120° là khớp!). Căn hết cả 4 chóp trước để dễ nhìn màu toàn khối.',
                en: 'Each tip is at most 1 twist away from solved. Align all 4 tips first so every face color is immediately readable.',
            },
            cases: [
                {
                    id: 'pyra-b1-tips',
                    code: 'Tips',
                    name: { vi: 'Xoay mẫu 4 chóp nhỏ (u r\' l b\')', en: "Align 4 Tips Demo (u r' l b')" },
                    group: 'pyra-b1',
                    groupLabel: { vi: 'Bước 1', en: 'Step 1' },
                    algorithm: "u r' l b'",
                    maskPreset: 'tips',
                },
            ],
        },
        {
            id: 'pyra-s2-centers',
            number: 2,
            title: { vi: 'Bước 2: Xếp 3 tâm mặt đáy tạo hình phóng xạ', en: 'Step 2: Group 3 Bottom Centers' },
            goal: { vi: 'Đưa 3 viên tâm cùng màu (ví dụ Vàng) về cùng nằm trên mặt đáy.', en: 'Bring 3 matching centers (e.g., Yellow) onto the bottom face.' },
            explanation: {
                vi: 'Tìm đỉnh KHÔNG có màu Vàng — 3 đỉnh còn lại đều chứa màu Vàng! Chỉ cần xoay từng đỉnh thân L, R, B cho tới khi 3 mặt tâm Vàng cùng úp xuống mặt đáy.',
                en: 'Spot the one vertex lacking Yellow — the other 3 vertices all have Yellow centers. Twist L, R, and B until all 3 yellow centers face down.',
            },
            cases: [
                {
                    id: 'pyra-b2-centers',
                    code: 'Centers',
                    name: { vi: 'Xoay tâm 3 đỉnh về đáy (R L\' B)', en: "Align 3 Vertex Centers (R L' B)" },
                    group: 'pyra-b2',
                    groupLabel: { vi: 'Bước 2', en: 'Step 2' },
                    algorithm: "R L' B",
                    maskPreset: 'full',
                },
            ],
        },
        {
            id: 'pyra-s3-bottom-edges',
            number: 3,
            title: { vi: 'Bước 3: Chèn 3 viên cạnh tầng đáy', en: 'Step 3: Insert the 3 Bottom Edges' },
            goal: { vi: 'Hoàn thiện trọn vẹn mặt đáy và dải màu tầng dưới cùng.', en: 'Complete the entire bottom face and lower ring.' },
            explanation: {
                vi: 'Tìm viên cạnh chứa màu đáy (Vàng) trên tầng U, xoay U để màu còn lại của nó khớp mặt bên. Nếu màu Vàng nằm bên PHẢI dùng L\' U\' L (hoặc R U\' R\'); nếu bên TRÁI dùng R U R\' (hoặc L\' U L).',
                en: 'Match a bottom-color edge on U to its side center, then drop it cleanly into the bottom slot using the 3-move insert.',
            },
            cases: [
                {
                    id: 'pyra-b3-right',
                    code: 'Chèn Phải',
                    name: { vi: 'Chèn cạnh đáy bên phải (R U\' R\')', en: "Insert Right Bottom Edge (R U' R')" },
                    group: 'pyra-b3',
                    groupLabel: { vi: 'Bước 3', en: 'Step 3' },
                    algorithm: "R U' R'",
                    maskPreset: 'full',
                },
                {
                    id: 'pyra-b3-left',
                    code: 'Chèn Trái',
                    name: { vi: 'Chèn cạnh đáy bên trái (L\' U L)', en: "Insert Left Bottom Edge (L' U L)" },
                    group: 'pyra-b3',
                    groupLabel: { vi: 'Bước 3', en: 'Step 3' },
                    algorithm: "L' U L",
                    maskPreset: 'full',
                },
            ],
        },
        {
            id: 'pyra-s4-top',
            number: 4,
            title: { vi: 'Bước 4: Hoàn thiện 3 cạnh tầng trên cùng (L3E)', en: 'Step 4: Finish the Top 3 Edges (L3E)' },
            goal: { vi: 'Xoay khớp tâm đỉnh U rồi giải nốt 3 cạnh cuối để về đích!', en: 'Align the top center and solve the final 3 edges!' },
            explanation: {
                vi: 'Chỉ còn tối đa 5 trường hợp L3E (xem đủ 5 thế ở tab Công thức nâng cao). 2 công thức quan trọng nhất là Lật 2 cạnh trước (Sledge + chèn trái) và Xoay vòng 3 cạnh (R U R\' U R U R\').',
                en: 'Only 5 possible L3E cases remain (all 5 listed under Advanced). Start with the 2-Edge Flip and 3-Edge Cycle below.',
            },
            cases: [
                {
                    id: 'pyra-b4-flip',
                    code: 'Lật 2 cạnh',
                    name: { vi: 'Lật 2 cạnh tầng trên (R\' L R L\' U L\' U\' L)', en: "2-Edge Flip (R' L R L' U L' U' L)" },
                    group: 'pyra-b4',
                    groupLabel: { vi: 'Bước 4', en: 'Step 4' },
                    algorithm: "R' L R L' U L' U' L",
                    maskPreset: 'last-layer',
                },
                {
                    id: 'pyra-b4-cycle',
                    code: 'Vòng 3 cạnh',
                    name: { vi: 'Xoay vòng 3 cạnh (R U R\' U R U R\')', en: "3-Edge Cycle (R U R' U R U R')" },
                    group: 'pyra-b4',
                    groupLabel: { vi: 'Bước 4', en: 'Step 4' },
                    algorithm: "R U R' U R U R'",
                    maskPreset: 'last-layer',
                },
            ],
        },
    ],
    advancedSections: [
        {
            id: 'pyra-adv-l3e',
            title: { vi: 'Full L3E — Trọn Bộ 5 Trường Hợp Tầng Cuối', en: 'Full L3E — All 5 Last-Layer Cases' },
            subtitle: {
                vi: 'Thuộc đủ 5 công thức này giúp bạn giải tầng cuối Pyraminx trong đúng 1 nhịp nhìn.',
                en: 'Master all 5 L3E cases to finish any Layer-by-Layer solve in one look.',
            },
            cases: PYRAMINX_L3E_5,
        },
        {
            id: 'pyra-adv-l4e',
            title: { vi: 'Keyhole & L4E — Tổ Hợp Tốc Độ Cao', en: 'Keyhole & L4E — Speed Triggers' },
            subtitle: {
                vi: 'Các cụm xoay nhanh (Sledgehammer, Hedge Slammer, Keyhole) nền tảng cho tốc độ dưới 5 giây.',
                en: 'Core speed triggers (Sledgehammer, Hedge Slammer, Keyhole) for sub-5 solves.',
            },
            cases: PYRAMINX_L4E_KEYHOLE,
        },
    ],
};
