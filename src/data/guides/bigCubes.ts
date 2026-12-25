import type { AlgorithmCase, PuzzleGuideConfig } from './types';

const PARITY_4X4_CASES: readonly AlgorithmCase[] = [
    {
        id: '4x4-oll-parity',
        code: '4x4 OLL Parity',
        name: { vi: 'Lật 1 cặp cạnh đơn (OLL Parity 4x4)', en: 'Single Dedge Flip (4x4 OLL Parity)' },
        group: 'parity-4x4',
        groupLabel: { vi: '4x4 Parity', en: '4x4 Parity' },
        algorithm: "Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw' x'",
        maskPreset: 'oll',
        orientation: 'yellow-up',
        variantId: '4',
        recognition: {
            vi: 'Mặt vàng chỉ có 1 hoặc 3 cạnh lật đúng (số lẻ — bất khả thi trên 3x3). Đặt cặp cạnh lỗi ở TRƯỚC-TRÊN.',
            en: 'Odd number (1 or 3) of oriented yellow dedges. Hold the flipped dedge at Front-Up.',
        },
        pattern: {
            kind: 'cube-parity',
            size: 4,
            top: [
                'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'Y',
                'Y', 'A', 'A', 'Y',
            ],
        },
    },
    {
        id: '4x4-pll-parity-opp',
        code: '4x4 PLL Opp',
        name: { vi: 'Đổi 2 cặp cạnh đối diện (PLL Parity)', en: 'Opposite Dedge Swap (PLL Parity)' },
        group: 'parity-4x4',
        groupLabel: { vi: '4x4 Parity', en: '4x4 Parity' },
        algorithm: '2R2 U2 2R2 Uw2 2R2 Uw2',
        maskPreset: 'pll',
        orientation: 'yellow-up',
        variantId: '4',
        recognition: {
            vi: 'Chỉ có đúng 2 cặp cạnh đối diện nhau bị đổi chỗ (chỉ 6 bước siêu ngắn!).',
            en: 'Only two opposite top dedges are swapped — solved in 6 moves!',
        },
        pattern: {
            kind: 'cube-parity',
            size: 4,
            top: [
                'Y', 'A', 'A', 'Y',
                'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'Y',
                'Y', 'A', 'A', 'Y',
            ],
            arrows: [{ from: [1.5, 0], to: [1.5, 3], bidirectional: true }],
        },
    },
    {
        id: '4x4-pll-parity-adj',
        code: '4x4 PLL Adj',
        name: { vi: 'Đổi 2 cặp cạnh liền kề (Adjacent Parity)', en: 'Adjacent Dedge Swap Parity' },
        group: 'parity-4x4',
        groupLabel: { vi: '4x4 Parity', en: '4x4 Parity' },
        algorithm: "R' U R U' 2R2 U2 2R2 Uw2 2R2 Uw2 U R' U' R",
        maskPreset: 'pll',
        orientation: 'yellow-up',
        variantId: '4',
        recognition: {
            vi: 'Đúng 2 cặp cạnh kề nhau (Trước và Phải) bị đổi chỗ — setup vào PLL Parity cơ bản.',
            en: 'Two adjacent dedges (Front & Right) swapped — setup into opposite PLL Parity.',
        },
        pattern: {
            kind: 'cube-parity',
            size: 4,
            top: [
                'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'A',
                'Y', 'Y', 'Y', 'A',
                'Y', 'A', 'A', 'Y',
            ],
            arrows: [{ from: [1.5, 3], to: [3, 1.5], bidirectional: true }],
        },
    },
];

const L2E_5X5_CASES: readonly AlgorithmCase[] = [
    {
        id: '5x5-edge-parity',
        code: '5x5 Parity',
        name: { vi: 'Lật 2 cánh cạnh cuối cùng (5x5 L2E Parity)', en: 'Single Treadge Wing Flip (5x5 Parity)' },
        group: 'l2e-5x5',
        groupLabel: { vi: '5x5 L2E', en: '5x5 L2E' },
        algorithm: "Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw' x'",
        maskPreset: 'oll',
        orientation: 'yellow-up',
        variantId: '5',
        recognition: {
            vi: 'Viên cạnh giữa đã đúng nhưng 2 viên cánh hai bên bị lật ngược so với viên giữa — dùng ngay OLL Parity!',
            en: 'Middle edge piece oriented while its two flanking wings are flipped — solved with the same Parity alg!',
        },
        pattern: {
            kind: 'cube-parity',
            size: 5,
            top: [
                'Y', 'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'Y', 'Y',
                'Y', 'A', 'Y', 'A', 'Y',
            ],
        },
    },
    {
        id: '5x5-l2e-slice-flip',
        code: '5x5 L2E 1',
        name: { vi: 'Ghép 2 cụm cạnh cuối (Slice-Flip-Slice)', en: 'Last-2-Edges Slice-Flip-Slice' },
        group: 'l2e-5x5',
        groupLabel: { vi: '5x5 L2E', en: '5x5 L2E' },
        algorithm: "Uw' R U R' F R' F' R Uw",
        maskPreset: 'full',
        orientation: 'yellow-up',
        variantId: '5',
        recognition: {
            vi: 'Cánh cạnh trên nằm đối diện cùng hàng với viên giữa — trượt Uw\', lật cạnh rồi trả Uw.',
            en: "Matching wing sits directly across on the upper slice — Uw', flip edge, Uw.",
        },
        pattern: {
            kind: 'cube-parity',
            size: 5,
            top: [
                'G', 'G', 'G', 'G', 'G',
                'A', 'G', 'G', 'G', 'A',
                'A', 'G', 'Y', 'G', 'A',
                'A', 'G', 'G', 'G', 'A',
                'G', 'G', 'G', 'G', 'G',
            ],
            arrows: [{ from: [0, 1], to: [4, 1], bidirectional: true }],
        },
    },
    {
        id: '5x5-l2e-checker',
        code: '5x5 L2E 2',
        name: { vi: 'Đổi chéo 2 cặp cánh đối diện (L2E Wings)', en: 'Opposite Outer Wing Swap' },
        group: 'l2e-5x5',
        groupLabel: { vi: '5x5 L2E', en: '5x5 L2E' },
        algorithm: 'Rw2 F2 U2 2R2 U2 F2 Rw2',
        maskPreset: 'full',
        orientation: 'yellow-up',
        variantId: '5',
        recognition: {
            vi: '2 cụm cạnh đối nhau bị tráo đúng phần cánh bên phải — giải gọn chỉ 7 bước toàn 180°!',
            en: 'Two opposite treadges have swapped right wings — crisp 7-move double-turn algorithm!',
        },
        pattern: {
            kind: 'cube-parity',
            size: 5,
            top: [
                'Y', 'Y', 'Y', 'A', 'Y',
                'Y', 'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'Y', 'Y',
                'Y', 'Y', 'Y', 'A', 'Y',
            ],
            arrows: [{ from: [3, 0], to: [3, 4], bidirectional: true }],
        },
    },
    {
        id: '5x5-l2e-bottom-slice',
        code: '5x5 L2E 3',
        name: { vi: 'Ghép cánh tầng dưới (Dw Flip)', en: 'Lower Wing Slice-Flip' },
        group: 'l2e-5x5',
        groupLabel: { vi: '5x5 L2E', en: '5x5 L2E' },
        algorithm: "Dw R F' U R' F Dw'",
        maskPreset: 'full',
        orientation: 'yellow-up',
        variantId: '5',
        recognition: {
            vi: 'Cánh cần ghép nằm ở lát ngang dưới cùng (Dw) — trượt Dw, lật nhanh rồi trả Dw\'.',
            en: "Target wing sits on the lower slice — Dw, quick flip, Dw'.",
        },
        pattern: {
            kind: 'cube-parity',
            size: 5,
            top: [
                'G', 'G', 'G', 'G', 'G',
                'A', 'G', 'G', 'G', 'A',
                'G', 'G', 'Y', 'G', 'G',
                'A', 'G', 'G', 'G', 'A',
                'G', 'G', 'G', 'G', 'G',
            ],
            arrows: [{ from: [0, 3], to: [4, 3], bidirectional: true }],
        },
    },
];

export const BIG_CUBES_GUIDE: PuzzleGuideConfig = {
    slug: 'big-cubes',
    puzzleId: 'cube',
    category: 'cubes',
    defaultVariantId: '4',
    title: { vi: 'Rubik 4x4 & 5x5 (Big Cubes)', en: '4x4 & 5x5 Big Cubes' },
    tagline: {
        vi: 'Trọn bộ phương pháp Reduction (Tâm → Cạnh → 3x3) cùng công thức Parity 4x4 và L2E 5x5.',
        en: 'Complete Reduction Method (Centers → Edge Pairing → 3x3) plus 4x4 Parity & 5x5 L2E.',
    },
    difficulty: 'advanced',
    stats: { pieces: '56 / 98', turnAngle: '90°', methodsCount: 'Reduction · Parity · L2E' },
    hubPattern: {
        kind: 'cube-parity',
        size: 4,
        top: [
            'Y', 'Y', 'Y', 'Y',
            'Y', 'Y', 'Y', 'Y',
            'Y', 'Y', 'Y', 'Y',
            'Y', 'A', 'A', 'Y',
        ],
    },
    overview: {
        intro: {
            vi: 'Rubik 4x4 (Rubik\'s Revenge) và 5x5 (Professor\'s Cube) không giải trực tiếp từng tầng như 3x3 mà áp dụng chiến lược Reduction: gom các viên tâm và ghép cụm cạnh thành một khối 3x3 khổng lồ.',
            en: '4x4 and 5x5 cubes use the Reduction method: assemble center blocks and pair edges so the entire puzzle reduces into a virtual 3x3.',
        },
        structure: {
            vi: '4x4 có số tầng chẵn (không có tâm cố định) nên phải tự nhớ đúng thứ tự màu giữa các mặt và phát sinh OLL/PLL Parity. 5x5 có tâm cố định nhưng mỗi cạnh gồm 3 mảnh (1 giữa + 2 cánh).',
            en: 'Even-order 4x4 lacks fixed centers and introduces OLL/PLL Parity; odd-order 5x5 restores fixed centers with 3-piece treadges (1 mid + 2 wings).',
        },
        keyFacts: [
            {
                vi: 'Ký hiệu Rw / Uw xoay 2 lớp ngoài cùng lúc; 2R chỉ xoay riêng lớp trong thứ 2.',
                en: 'Rw / Uw turn 2 outer layers together; 2R turns the inner 2nd slice alone.',
            },
            {
                vi: 'Công thức OLL Parity 4x4 dùng được y hệt cho lỗi lật cánh cạnh cuối trên 5x5!',
                en: 'The exact 4x4 OLL Parity algorithm also fixes the single-edge wing flip on 5x5!',
            },
        ],
    },
    notationIntro: {
        vi: 'Big Cubes mở rộng ký hiệu 3x3 với tầng rộng (Rw, Lw, Uw, Dw, 3Rw) và lát trong đơn lẻ (2R, 2U).',
        en: 'Big Cubes extend 3x3 notation with wide moves (Rw, Lw, Uw, Dw, 3Rw) and inner slices (2R, 2U).',
    },
    notationItems: [
        { symbol: 'Rw', title: { vi: '2 Tầng Phải (4x4)', en: 'Right Wide (2 layers)' }, desc: { vi: 'Xoay đồng thời 2 lớp ngoài bên phải.', en: 'Turn the 2 rightmost layers together.' }, demoAlg: 'Rw', variantId: '4' },
        { symbol: 'Uw', title: { vi: '2 Tầng Trên (4x4)', en: 'Up Wide (2 layers)' }, desc: { vi: 'Trượt 2 lớp trên cùng khi ghép cặp cạnh.', en: 'Slice the top 2 layers for edge pairing.' }, demoAlg: 'Uw', variantId: '4' },
        { symbol: '2R', title: { vi: 'Lát Trong Phải (2R)', en: 'Inner Right Slice (2R)' }, desc: { vi: 'Chỉ xoay riêng lớp thứ 2 từ bên phải.', en: 'Turn only the 2nd slice from the right.' }, demoAlg: '2R', variantId: '4' },
        { symbol: '2R2', title: { vi: 'Lát Trong Phải 180°', en: 'Inner Right 180°' }, desc: { vi: 'Bước cốt lõi trong công thức 4x4 PLL Parity.', en: 'Key slice move inside 4x4 PLL Parity.' }, demoAlg: '2R2', variantId: '4' },
        { symbol: '3Rw', title: { vi: '3 Tầng Phải (5x5)', en: '3-Layer Wide Right (5x5)' }, desc: { vi: 'Xoay 3 lớp bên phải cùng lúc trên khối 5x5.', en: 'Turn 3 right layers together on a 5x5 cube.' }, demoAlg: '3Rw', variantId: '5' },
    ],
    beginnerTitle: { vi: 'Quy Trình Reduction 4 Bước (4x4 & 5x5)', en: '4-Step Reduction Method (4x4 & 5x5)' },
    beginnerIntro: {
        vi: 'Áp dụng chung quy trình 4 bước cho mọi khối lớn từ 4x4, 5x5 trở lên.',
        en: 'Master this 4-step pipeline and you can solve 4x4, 5x5, and even larger NxN cubes.',
    },
    beginnerSteps: [
        {
            id: 'big-step-1-centers',
            number: 1,
            title: { vi: 'Bước 1: Ghép 6 khối tâm (2x2 trên 4x4 · 3x3 trên 5x5)', en: 'Step 1: Build All 6 Center Blocks' },
            goal: {
                vi: 'Tạo từng thanh màu rồi ghép thành khối tâm hoàn chỉnh: Trắng → Vàng đối diện → 4 tâm hông đúng thứ tự màu.',
                en: 'Build bars and assemble opposite White & Yellow centers first, then the 4 side centers in WCA order.',
            },
            explanation: {
                vi: 'Ghép 2 tâm đối diện trước (Trắng/Vàng), sau đó luôn chèn thanh tâm mới rồi xoay mặt đó đi và trả lát trong về (Rw U2 Rw\') để không phá hỏng tâm đã làm.',
                en: "After White and Yellow, insert each new center bar with Rw U2 Rw' (or Rw U Rw') so previously solved centers stay intact.",
            },
            cases: [
                {
                    id: 'big-b1-center-bar',
                    code: 'Center Bar',
                    name: { vi: 'Chèn thanh tâm không hỏng tâm cũ (Rw U2 Rw\')', en: "Preserve Centers Insert (Rw U2 Rw')" },
                    group: 'big-b1',
                    groupLabel: { vi: 'Centers', en: 'Centers' },
                    algorithm: "Rw U2 Rw'",
                    startFromSolved: true,
                    maskPreset: 'centers',
                    orientation: 'yellow-up',
                    variantId: '4',
                },
            ],
        },
        {
            id: 'big-step-2-edges',
            number: 2,
            title: { vi: 'Bước 2: Ghép 12 cụm cạnh (Edge Pairing)', en: 'Step 2: Pair All 12 Edges' },
            goal: {
                vi: 'Ghép các mảnh cạnh cùng cặp màu đứng cạnh nhau để biến thành cạnh 3x3.',
                en: 'Group matching wing pieces into unified dedges (4x4) or treadges (5x5).',
            },
            explanation: {
                vi: 'Đặt 2 mảnh cạnh cần ghép ở hàng trước-trái và trước-phải nhưng lệch tầng nhau → trượt Uw để ghép lại → đưa cụm cạnh vừa ghép lên tầng U thay bằng 1 cạnh chưa ghép → trả Uw\' về để khôi phục tâm. Nếu 2 mảnh nằm cùng hàng ngang, dùng công thức lật cạnh dưới đây!',
                en: "Place matching wings across front-left & front-right on different rows, slice Uw, swap out with an unsolved edge on U, and restore Uw'. If they sit on the same row, flip one first with the trigger below!",
            },
            cases: [
                {
                    id: 'big-b2-flip-trigger',
                    code: 'Flip Edge',
                    name: { vi: 'Lật cụm cạnh trước-phải (R U R\' F R\' F\' R)', en: "Flip Front-Right Edge (R U R' F R' F' R)" },
                    group: 'big-b2',
                    groupLabel: { vi: 'Edge Pairing', en: 'Edge Pairing' },
                    algorithm: "R U R' F R' F' R",
                    maskPreset: 'full',
                    orientation: 'yellow-up',
                    variantId: '4',
                },
            ],
        },
        {
            id: 'big-step-3-3x3',
            number: 3,
            title: { vi: 'Bước 3: Giải như một khối Rubik 3x3 (chỉ xoay lớp ngoài)', en: 'Step 3: Solve Like a 3x3 (Outer Layers Only)' },
            goal: {
                vi: 'Dùng nguyên phương pháp 3x3 (LBL hoặc CFOP) chỉ với các mặt ngoài U D L R F B.',
                en: 'Apply your regular 3x3 LBL or CFOP method using outer layers only.',
            },
            explanation: {
                vi: 'Khi tất cả 6 tâm và 12 cụm cạnh đã ghép xong, tuyệt đối không xoay các lớp trong nữa — cứ giải bình thường như 3x3 cho đến tầng cuối cùng.',
                en: 'With all centers and edges reduced, stick strictly to outer turns until you reach the last layer.',
            },
            cases: [],
        },
        {
            id: 'big-step-4-parity',
            number: 4,
            title: { vi: 'Bước 4: Xử lý lỗi Parity ở tầng cuối (4x4)', en: 'Step 4: Resolve Last-Layer Parity (4x4)' },
            goal: {
                vi: 'Khắc phục trường hợp chỉ 1 cạnh bị lật (OLL Parity) hoặc 2 cạnh đổi chỗ nhau (PLL Parity).',
                en: 'Fix odd edge flips (OLL Parity) or two-edge swaps (PLL Parity).',
            },
            explanation: {
                vi: 'Nếu mặt vàng có số cạnh lẻ (1 hoặc 3), chạy OLL Parity trước rồi giải tiếp OLL. Nếu cuối ván còn đúng 2 cạnh đổi chỗ, chạy 6 bước PLL Parity 2R2 U2 2R2 Uw2 2R2 Uw2.',
                en: 'Fix OLL Parity whenever an odd number of yellow dedges appear, and finish with 6-move PLL Parity (2R2 U2 2R2 Uw2 2R2 Uw2) if two dedges remain swapped.',
            },
            cases: [
                {
                    id: 'big-b4-pll-parity',
                    code: 'PLL Parity',
                    name: { vi: '4x4 PLL Parity (6 bước)', en: '4x4 PLL Parity (6 moves)' },
                    group: 'big-b4',
                    groupLabel: { vi: 'Parity', en: 'Parity' },
                    algorithm: '2R2 U2 2R2 Uw2 2R2 Uw2',
                    maskPreset: 'pll',
                    orientation: 'yellow-up',
                    variantId: '4',
                },
            ],
        },
    ],
    advancedSections: [
        {
            id: 'big-4x4-parity',
            title: { vi: 'Bộ Công Thức Parity 4x4', en: '4x4 Parity Algorithms' },
            subtitle: {
                vi: 'Xử lý triệt để OLL Parity và các biến thể PLL Parity phổ biến nhất trên 4x4.',
                en: 'Essential OLL Parity and PLL Parity variants for 4x4.',
            },
            cases: PARITY_4X4_CASES,
        },
        {
            id: 'big-5x5-l2e',
            title: { vi: 'Bộ Công Thức Last 2 Edges (L2E) cho 5x5', en: '5x5 Last 2 Edges (L2E) Algorithms' },
            subtitle: {
                vi: 'Hoàn thiện 2 cụm cạnh 3 mảnh cuối cùng trên 5x5 mà không phá hỏng 10 cạnh còn lại.',
                en: 'Finish the final two 3-piece treadges on 5x5 cleanly without disturbing solved edges.',
            },
            cases: L2E_5X5_CASES,
        },
    ],
};
