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
    {
        slug: '3x3',
        puzzleId: 'cube',
        category: 'cubes',
        defaultVariantId: '3',
        title: { vi: 'Rubik 3x3 Cổ Điển', en: "Classic 3x3 Rubik's Cube" },
        tagline: {
            vi: 'Từ 7 bước Layer-by-Layer cho người mới đến hệ thống CFOP (F2L, OLL, PLL).',
            en: 'From 7-step Layer-by-Layer beginner flow to full CFOP (F2L, OLL, PLL).',
        },
        difficulty: 'beginner',
        stats: { pieces: '26', turnAngle: '90°', methodsCount: 'LBL · CFOP' },
        hubPattern: {
            kind: 'cube-top',
            size: 3,
            top: ['Y', 'G', 'Y', 'Y', 'Y', 'Y', 'Y', 'G', 'Y'],
            topEdge: ['.', 'Y', '.'],
            bottomEdge: ['.', 'Y', '.'],
        },
        overview: {
            intro: {
                vi: 'Rubik 3x3x3 là khối xoay kinh điển do Ernő Rubik phát minh năm 1974 với hơn 43 tỷ tỷ trạng thái có thể xảy ra. Dù số trạng thái khổng lồ, mọi vị trí đều có thể giải gọn gàng theo từng tầng.',
                en: "Invented by Ernő Rubik in 1974, the 3x3x3 cube has over 43 quintillion permutations. Despite that staggering number, any scramble can be solved systematically layer by layer.",
            },
            structure: {
                vi: 'Gồm 6 viên tâm cố định xác định màu mỗi mặt, 12 viên cạnh (2 màu) và 8 viên góc (3 màu). Hiểu rõ 3 loại mảnh này giúp bạn nắm ngay lý do mỗi công thức hoạt động.',
                en: 'Built from 6 fixed center caps defining face colors, 12 two-color edges, and 8 three-color corners. Understanding piece roles unlocks every algorithm.',
            },
            keyFacts: [
                {
                    vi: '6 viên tâm không đổi vị trí tương đối: Trắng đối Vàng, Xanh lá đối Xanh dương, Đỏ đối Cam.',
                    en: '6 fixed centers define opposite faces: White↔Yellow, Green↔Blue, Red↔Orange.',
                },
                {
                    vi: 'Người mới nên học Layer-by-Layer 7 bước trước, sau đó chuyển dần sang 2-Look CFOP rồi Full OLL/PLL.',
                    en: 'Start with 7-step Layer-by-Layer, then upgrade smoothly to 2-Look CFOP and Full OLL/PLL.',
                },
            ],
        },
        notationIntro: {
            vi: 'Ký hiệu WCA đặt tên theo 6 mặt nhìn từ người cầm khối. Chữ đơn xoay 90° theo chiều kim đồng hồ, thêm dấu phẩy (\') xoay ngược chiều, thêm số 2 xoay 180°.',
            en: "WCA notation names each face from the solver's viewpoint. A bare letter turns 90° clockwise, prime (') turns counter-clockwise, and 2 turns 180°.",
        },
        notationItems: [
            {
                symbol: 'R',
                title: { vi: 'Mặt Phải (Right)', en: 'Right Face' },
                desc: {
                    vi: 'Xoay mặt bên phải 90° theo chiều kim đồng hồ (đẩy lên phía sau).',
                    en: 'Turn the right face 90° clockwise (away from you).',
                },
                demoAlg: 'R',
            },
            {
                symbol: "R'",
                title: { vi: 'Phải Ngược (Right Prime)', en: 'Right Counter-Clockwise' },
                desc: {
                    vi: 'Xoay mặt bên phải 90° ngược chiều kim đồng hồ (kéo xuống phía trước).',
                    en: 'Turn the right face 90° counter-clockwise (toward you).',
                },
                demoAlg: "R'",
            },
            {
                symbol: 'U',
                title: { vi: 'Mặt Trên (Up)', en: 'Up Face' },
                desc: {
                    vi: 'Xoay tầng trên cùng 90° theo chiều kim đồng hồ (từ phải sang trái).',
                    en: 'Turn the top layer 90° clockwise (right to left).',
                },
                demoAlg: 'U',
            },
            {
                symbol: 'L',
                title: { vi: 'Mặt Trái (Left)', en: 'Left Face' },
                desc: {
                    vi: 'Xoay mặt trái 90° theo chiều kim đồng hồ (kéo xuống phía trước).',
                    en: 'Turn the left face 90° clockwise (down toward you).',
                },
                demoAlg: 'L',
            },
            {
                symbol: 'F',
                title: { vi: 'Mặt Trước (Front)', en: 'Front Face' },
                desc: {
                    vi: 'Xoay mặt đối diện bạn 90° theo chiều kim đồng hồ.',
                    en: 'Turn the front face 90° clockwise.',
                },
                demoAlg: 'F',
            },
            {
                symbol: 'D',
                title: { vi: 'Mặt Dưới (Down)', en: 'Down Face' },
                desc: {
                    vi: 'Xoay tầng đáy 90° theo chiều kim đồng hồ nhìn từ dưới lên.',
                    en: 'Turn the bottom layer 90° clockwise looking from underneath.',
                },
                demoAlg: 'D',
            },
            {
                symbol: 'B',
                title: { vi: 'Mặt Sau (Back)', en: 'Back Face' },
                desc: {
                    vi: 'Xoay mặt phía sau 90° theo chiều kim đồng hồ nhìn từ sau.',
                    en: 'Turn the back face 90° clockwise looking from behind.',
                },
                demoAlg: 'B',
            },
            {
                symbol: 'M',
                title: { vi: 'Tầng Giữa (Middle)', en: 'Middle Slice' },
                desc: {
                    vi: 'Xoay tầng giữa nằm giữa L và R cùng chiều với mặt L.',
                    en: 'Turn the slice between L and R following the L direction.',
                },
                demoAlg: 'M',
            },
            {
                symbol: 'Rw',
                title: { vi: 'Tầng Rộng Phải (Wide Right)', en: 'Wide Right (2 layers)' },
                desc: {
                    vi: 'Xoay đồng thời cả 2 tầng bên phải (mặt R + tầng giữa M).',
                    en: 'Turn both the right outer layer and the adjacent middle layer together.',
                },
                demoAlg: 'Rw',
            },
            {
                symbol: 'x',
                title: { vi: 'Xoay Cả Khối (Cube Rotation)', en: 'Whole Cube Rotation (x)' },
                desc: {
                    vi: 'Xoay toàn bộ khối Rubik quanh trục X theo chiều mặt R (không xoay riêng tầng).',
                    en: 'Rotate the entire cube around the X axis following R.',
                },
                demoAlg: 'x',
            },
        ],
        beginnerTitle: {
            vi: 'Hướng Dẫn Cơ Bản 3x3 (Layer-by-Layer)',
            en: "3x3 Beginner's Method (Layer-by-Layer)",
        },
        beginnerIntro: {
            vi: 'Lộ trình cơ bản giúp bạn giải hoàn chỉnh khối 3x3 chỉ với vài công thức ngắn dễ nhớ. Mỗi bước đi kèm mô phỏng 3D xoay từng nhịp.',
            en: 'Learn to solve the entire 3x3 cube step by step with just a handful of easy triggers and interactive 3D playback.',
        },
        beginnerSteps: [
            {
                id: '3x3-b-trigger',
                number: 1,
                title: { vi: 'Đưa góc tầng 1 bằng tổ hợp R U R\' U\'', en: 'Insert First-Layer Corners (Sexy Move)' },
                goal: {
                    vi: 'Hoàn thiện mặt trắng đáy và đúng màu cạnh tầng 1.',
                    en: 'Complete the white bottom layer with matching side colors.',
                },
                explanation: {
                    vi: 'Đặt viên góc chứa màu trắng ngay phía trên vị trí đích ở góc trước-phải rồi lặp lại tổ hợp 4 bước R U R\' U\' cho tới khi mặt trắng úp xuống đáy.',
                    en: "Position the target corner directly above the front-right slot and repeat the 4-move trigger R U R' U' until it drops cleanly into place.",
                },
                cases: [
                    {
                        id: '3x3-sexy-move',
                        code: 'Trigger',
                        name: { vi: 'Tổ hợp cơ bản R U R\' U\'', en: "Right Trigger (R U R' U')" },
                        group: 'beginner',
                        groupLabel: { vi: 'Cơ bản', en: 'Beginner' },
                        algorithm: "R U R' U'",
                        maskPreset: 'f2l',
                        orientation: 'yellow-up',
                    },
                ],
            },
            {
                id: '3x3-b-oll-sample',
                number: 2,
                title: { vi: 'Định hướng chữ thập vàng (Yellow Cross)', en: 'Orient the Yellow Cross' },
                goal: {
                    vi: 'Lật các viên cạnh tầng trên để tạo dấu cộng vàng.',
                    en: 'Flip top-layer edges to form a yellow cross on U.',
                },
                explanation: {
                    vi: 'Giữ vạch ngang màu vàng nằm ngang (hoặc chữ L ở góc trên-trái) rồi thực hiện F R U R\' U\' F\'.',
                    en: "Hold a yellow line horizontally (or L-shape at top-left) and apply F R U R' U' F'.",
                },
                cases: [
                    {
                        id: '3x3-yellow-cross',
                        code: 'OLL 45',
                        name: { vi: 'Tạo dấu cộng vàng từ vạch ngang', en: 'Line to Yellow Cross' },
                        group: 'beginner',
                        groupLabel: { vi: 'Cơ bản', en: 'Beginner' },
                        algorithm: "F R U R' U' F'",
                        maskPreset: 'oll',
                        orientation: 'yellow-up',
                        showBackHints: true,
                    },
                ],
            },
        ],
        advancedSections: [
            {
                id: '3x3-oll',
                title: { vi: 'OLL — Định hướng tầng cuối', en: 'OLL — Orient Last Layer' },
                subtitle: {
                    vi: 'Lật toàn bộ mặt trên về màu vàng chỉ trong 1 công thức (sẽ mở rộng đủ 57 OLL ở Giai đoạn 3).',
                    en: 'Orient all top stickers to yellow in one look (expanding to Full 57 OLL in Stage 3).',
                },
                cases: [
                    {
                        id: 'oll-28',
                        code: 'OLL 28',
                        name: { vi: 'Stealth / 2 cạnh liền kề', en: 'Stealth (Adjacent Edges)' },
                        group: 'oll-edges',
                        groupLabel: { vi: 'Edges Only', en: 'Edges Only' },
                        algorithm: "r U R' U' M U R U' R'",
                        maskPreset: 'oll',
                        orientation: 'yellow-up',
                        showBackHints: true,
                        recognition: {
                            vi: '4 góc đã vàng, 2 cạnh liền kề bị lật ngược.',
                            en: 'All 4 corners oriented; 2 adjacent edges flipped.',
                        },
                        pattern: {
                            kind: 'cube-top',
                            size: 3,
                            top: ['Y', 'Y', 'Y', 'Y', 'Y', 'G', 'Y', 'G', 'Y'],
                            rightEdge: ['.', 'Y', '.'],
                            bottomEdge: ['.', 'Y', '.'],
                        },
                    },
                    {
                        id: 'oll-57',
                        code: 'OLL 57',
                        name: { vi: 'Mummy / 2 cạnh đối diện (Mẫu Ruwix)', en: 'Mummy (Opposite Edges)' },
                        group: 'oll-edges',
                        groupLabel: { vi: 'Edges Only', en: 'Edges Only' },
                        algorithm: "L' R U R' U' L R' F R F'",
                        maskPreset: 'oll',
                        orientation: 'yellow-up',
                        showBackHints: true,
                        recognition: {
                            vi: '4 góc và 2 cạnh trái-phải đã vàng; 2 cạnh trước-sau lật ngược.',
                            en: '4 corners + left/right edges yellow; front & back edges flipped.',
                        },
                        pattern: {
                            kind: 'cube-top',
                            size: 3,
                            top: ['Y', 'G', 'Y', 'Y', 'Y', 'Y', 'Y', 'G', 'Y'],
                            topEdge: ['.', 'Y', '.'],
                            bottomEdge: ['.', 'Y', '.'],
                        },
                    },
                    {
                        id: 'oll-27',
                        code: 'OLL 27',
                        name: { vi: 'Sune', en: 'Sune' },
                        group: 'oll-cross',
                        groupLabel: { vi: 'Cross / 2-Look', en: 'Cross / 2-Look' },
                        algorithm: "R U R' U R U2 R'",
                        maskPreset: 'oll',
                        orientation: 'yellow-up',
                        showBackHints: true,
                        recognition: {
                            vi: 'Chữ thập vàng + 1 góc vàng ở trước-trái; góc trước-phải có mặt vàng hướng ra trước.',
                            en: 'Yellow cross + front-left corner oriented; front-right yellow faces front.',
                        },
                        pattern: {
                            kind: 'cube-top',
                            size: 3,
                            top: ['G', 'Y', 'G', 'Y', 'Y', 'Y', 'Y', 'Y', 'G'],
                            topEdge: ['.', '.', 'Y'],
                            rightEdge: ['.', '.', 'Y'],
                            bottomEdge: ['.', '.', 'Y'],
                        },
                    },
                ],
            },
            {
                id: '3x3-pll',
                title: { vi: 'PLL — Hoán vị tầng cuối', en: 'PLL — Permute Last Layer' },
                subtitle: {
                    vi: 'Sắp xếp toàn bộ cạnh và góc tầng cuối về đúng màu (sẽ mở rộng đủ 21 PLL ở Giai đoạn 3).',
                    en: 'Permute all last-layer edges and corners in one look (Full 21 PLL in Stage 3).',
                },
                cases: [
                    {
                        id: 'pll-t',
                        code: 'T-Perm',
                        name: { vi: 'Hoán vị chữ T', en: 'T Permutation' },
                        group: 'pll-adj',
                        groupLabel: { vi: 'Adjacent Swap', en: 'Adjacent Swap' },
                        algorithm: "R U R' U' R' F R2 U' R' U' R U R' F'",
                        maskPreset: 'pll',
                        orientation: 'yellow-up',
                        showBackHints: true,
                        recognition: {
                            vi: 'Đèn pha (2 góc cùng màu) ở mặt trái, 2 thanh block ở trên-trái và dưới-trái.',
                            en: 'Headlights on the left with matching 2x1 bars on front-left and back-left.',
                        },
                        pattern: {
                            kind: 'cube-top',
                            size: 3,
                            top: ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'],
                            arrows: [
                                { from: [2, 0], to: [2, 2], bidirectional: true },
                                { from: [0, 1], to: [2, 1], bidirectional: true },
                            ],
                        },
                    },
                    {
                        id: 'pll-h',
                        code: 'H-Perm',
                        name: { vi: 'Hoán vị chữ H (đối cạnh)', en: 'H Permutation' },
                        group: 'pll-edges',
                        groupLabel: { vi: 'Edges Only', en: 'Edges Only' },
                        algorithm: 'M2 U M2 U2 M2 U M2',
                        maskPreset: 'pll',
                        orientation: 'yellow-up',
                        showBackHints: true,
                        recognition: {
                            vi: '4 góc đã đúng, 2 cặp cạnh đối diện đổi chỗ cho nhau.',
                            en: 'All 4 corners solved; both pairs of opposite edges swap.',
                        },
                        pattern: {
                            kind: 'cube-top',
                            size: 3,
                            top: ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'],
                            arrows: [
                                { from: [1, 0], to: [1, 2], bidirectional: true },
                                { from: [0, 1], to: [2, 1], bidirectional: true },
                            ],
                        },
                    },
                ],
            },
        ],
    },
    {
        slug: '2x2',
        puzzleId: 'cube',
        category: 'cubes',
        defaultVariantId: '2',
        title: { vi: 'Rubik 2x2 (Pocket Cube)', en: '2x2 Pocket Cube' },
        tagline: {
            vi: 'Khối 8 góc tốc độ cao — từ Layer-by-Layer 3 bước đến Ortega (OLL + PBL).',
            en: 'Fast 8-corner cube — from 3-step Layer-by-Layer to Ortega (OLL + PBL).',
        },
        difficulty: 'beginner',
        stats: { pieces: '8', turnAngle: '90°', methodsCount: 'LBL · Ortega' },
        hubPattern: {
            kind: 'cube-top',
            size: 2,
            top: ['Y', 'G', 'Y', 'G'],
            rightEdge: ['Y', 'Y'],
        },
        overview: {
            intro: {
                vi: 'Rubik 2x2 chỉ gồm 8 viên góc, tương đương bỏ toàn bộ tâm và cạnh của 3x3. Tuy nhỏ gọn nhưng không có tâm cố định nên cần ghi nhớ thứ tự màu chuẩn.',
                en: 'The 2x2 consists solely of 8 corners. With no fixed centers, knowing the standard color scheme makes first-face planning effortless.',
            },
            structure: {
                vi: 'Chỉ có 8 mảnh góc 3 màu. Mọi công thức góc của 3x3 đều áp dụng được, và phương pháp Ortega rút ngắn chỉ còn 3 bước siêu nhanh.',
                en: 'Only 8 three-color corner pieces. Ortega lets you build any bottom face (even unpermuted), orient top, and permute both layers together.',
            },
            keyFacts: [
                {
                    vi: 'Không có lỗi Parity đơn lẻ như 4x4.',
                    en: 'No parity errors — every state maps directly to corner permutations.',
                },
                {
                    vi: 'Phương pháp Ortega chỉ cần học 12 công thức ngắn để đạt dưới 5 giây.',
                    en: 'Ortega needs only 12 short algorithms to reach sub-5-second solves.',
                },
            ],
        },
        notationIntro: {
            vi: '2x2 dùng các ký hiệu mặt ngoài cơ bản R, L, U, D, F, B (không có tầng giữa M/E/S).',
            en: '2x2 uses outer face turns R, L, U, D, F, B (no middle slices).',
        },
        notationItems: [
            { symbol: 'R', title: { vi: 'Mặt Phải', en: 'Right' }, desc: { vi: 'Xoay nửa phải 90° CW.', en: 'Turn right layer 90° CW.' }, demoAlg: 'R', variantId: '2' },
            { symbol: "R'", title: { vi: 'Phải Ngược', en: 'Right Prime' }, desc: { vi: 'Xoay nửa phải 90° CCW.', en: 'Turn right layer 90° CCW.' }, demoAlg: "R'", variantId: '2' },
            { symbol: 'U', title: { vi: 'Mặt Trên', en: 'Up' }, desc: { vi: 'Xoay tầng trên 90° CW.', en: 'Turn top layer 90° CW.' }, demoAlg: 'U', variantId: '2' },
            { symbol: 'F', title: { vi: 'Mặt Trước', en: 'Front' }, desc: { vi: 'Xoay mặt trước 90° CW.', en: 'Turn front face 90° CW.' }, demoAlg: 'F', variantId: '2' },
            { symbol: 'R2', title: { vi: 'Phải 180°', en: 'Right Double' }, desc: { vi: 'Xoay nửa phải 180°.', en: 'Turn right layer 180°.' }, demoAlg: 'R2', variantId: '2' },
        ],
        beginnerTitle: { vi: 'Giải 2x2 Cơ Bản (3 Bước)', en: '2x2 Beginner Method (3 Steps)' },
        beginnerIntro: {
            vi: 'Giải tầng trắng đầu tiên, định hướng mặt vàng bằng Sune, sau đó hoán vị 2 góc cuối.',
            en: 'Build the white layer, orient yellow with Sune, and finish with one corner swap.',
        },
        beginnerSteps: [
            {
                id: '2x2-b-oll',
                number: 1,
                title: { vi: 'Lật mặt vàng tầng trên (Sune)', en: 'Orient Yellow Layer (Sune)' },
                goal: { vi: 'Đưa toàn bộ 4 góc trên về màu vàng.', en: 'Turn all 4 top stickers yellow.' },
                explanation: {
                    vi: 'Dùng công thức Sune R U R\' U R U2 R\' để lật 3 góc cùng lúc.',
                    en: "Use Sune (R U R' U R U2 R') to twist three corners at once.",
                },
                cases: [
                    {
                        id: '2x2-sune',
                        code: 'OLL',
                        name: { vi: 'Sune 2x2', en: '2x2 Sune' },
                        group: '2x2-oll',
                        groupLabel: { vi: '2x2 OLL', en: '2x2 OLL' },
                        algorithm: "R U R' U R U2 R'",
                        maskPreset: 'oll',
                        orientation: 'yellow-up',
                        showBackHints: true,
                        variantId: '2',
                    },
                ],
            },
        ],
        advancedSections: [
            {
                id: '2x2-ortega',
                title: { vi: 'Ortega — PBL (Hoán vị 2 tầng)', en: 'Ortega — PBL (Permute Both Layers)' },
                subtitle: {
                    vi: 'Hoán vị đồng thời cả tầng trên và tầng đáy trong một công thức ngắn (mở rộng đầy đủ 12 công thức ở Giai đoạn 3).',
                    en: 'Permute both layers simultaneously in one short algorithm (full Ortega library in Stage 3).',
                },
                cases: [
                    {
                        id: '2x2-pbl-adj-adj',
                        code: 'PBL 1',
                        name: { vi: 'Đổi 2 góc kề trên & dưới', en: 'Adjacent Swap Both Layers' },
                        group: 'pbl',
                        groupLabel: { vi: 'PBL', en: 'PBL' },
                        algorithm: "R2 U' B2 U2 R2 U' R2",
                        maskPreset: 'full',
                        orientation: 'yellow-up',
                        variantId: '2',
                        recognition: {
                            vi: 'Cả tầng trên và tầng đáy đều có 1 thanh 2 màu khớp nhau đặt ở mặt trước.',
                            en: 'Both top and bottom layers have a solved bar held in front.',
                        },
                        pattern: {
                            kind: 'cube-top',
                            size: 2,
                            top: ['Y', 'Y', 'Y', 'Y'],
                            arrows: [{ from: [0, 0], to: [1, 0], bidirectional: true }],
                        },
                    },
                ],
            },
        ],
    },
    {
        slug: 'big-cubes',
        puzzleId: 'cube',
        category: 'cubes',
        defaultVariantId: '4',
        title: { vi: 'Rubik 4x4 & 5x5 (Big Cubes)', en: '4x4 & 5x5 Big Cubes' },
        tagline: {
            vi: 'Phương pháp Reduction (Ghép tâm → Ghép cạnh → Giải 3x3) và xử lý lỗi Parity.',
            en: 'Reduction method (Centers → Edge Pairing → 3x3 Stage) plus OLL & PLL Parity.',
        },
        difficulty: 'advanced',
        stats: { pieces: '56 / 98', turnAngle: '90°', methodsCount: 'Reduction · Parity' },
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
                vi: '4x4 (Rubik\'s Revenge) và 5x5 (Professor\'s Cube) không giải trực tiếp từng tầng như 3x3 mà áp dụng chiến lược Reduction: gom các viên tâm và viên cạnh ghép thành một khối 3x3 ảo.',
                en: "4x4 and 5x5 cubes use the Reduction method: group center blocks and pair edges so the puzzle reduces into a virtual 3x3 cube.",
            },
            structure: {
                vi: '4x4 có số tầng chẵn nên không có tâm cố định và xuất hiện OLL/PLL Parity. 5x5 có tâm cố định nhưng thêm cạnh giữa (wing + mid edge).',
                en: 'Even-order 4x4 lacks fixed centers and introduces OLL/PLL Parity; odd-order 5x5 restores fixed centers with 3-piece treadges.',
            },
            keyFacts: [
                {
                    vi: 'Ký hiệu Rw / Uw xoay 2 tầng ngoài cùng lúc; 2R xoay riêng tầng trong thứ 2.',
                    en: 'Rw / Uw turn 2 outer layers together; 2R turns the inner 2nd slice alone.',
                },
                {
                    vi: '50% ván chơi 4x4 sẽ gặp OLL Parity và 50% gặp PLL Parity — cần công thức riêng.',
                    en: '50% of 4x4 solves encounter OLL Parity and 50% encounter PLL Parity.',
                },
            ],
        },
        notationIntro: {
            vi: 'Big Cubes bổ sung ký hiệu tầng rộng (Rw, Lw, Uw, Fw) và tầng trong (2R, 2U) để ghép tâm, ghép cạnh và xử lý Parity.',
            en: 'Big Cubes add wide turns (Rw, Lw, Uw, Fw) and inner slices (2R, 2U) for pairing and parity.',
        },
        notationItems: [
            { symbol: 'Rw', title: { vi: '2 Tầng Phải', en: 'Right Wide (2 layers)' }, desc: { vi: 'Xoay 2 lớp bên phải cùng lúc.', en: 'Turn the 2 rightmost layers together.' }, demoAlg: 'Rw', variantId: '4' },
            { symbol: 'Uw', title: { vi: '2 Tầng Trên', en: 'Up Wide (2 layers)' }, desc: { vi: 'Xoay 2 lớp trên cùng để ghép cặp cạnh.', en: 'Turn the top 2 layers to slice-pair edges.' }, demoAlg: 'Uw', variantId: '4' },
            { symbol: '2R', title: { vi: 'Lớp Trong Phải', en: 'Inner Right Slice' }, desc: { vi: 'Chỉ xoay riêng lớp trong thứ 2 bên phải.', en: 'Turn only the 2nd inner slice from the right.' }, demoAlg: '2R', variantId: '4' },
            { symbol: '2R2', title: { vi: 'Lớp Trong Phải 180°', en: 'Inner Right 180°' }, desc: { vi: 'Bước then chốt trong công thức PLL Parity 4x4.', en: 'Core slice turn inside 4x4 PLL Parity.' }, demoAlg: '2R2', variantId: '4' },
        ],
        beginnerTitle: { vi: 'Quy Trình Reduction 4x4 / 5x5', en: '4x4 / 5x5 Reduction Method' },
        beginnerIntro: {
            vi: 'Nắm 3 bước nền tảng: gom 6 tâm, ghép 12 cụm cạnh và giải lỗi Parity ở tầng cuối.',
            en: 'Master the 3 pillars: build 6 centers, pair 12 edges, and resolve last-layer parity.',
        },
        beginnerSteps: [
            {
                id: 'big-edge-flip',
                number: 1,
                title: { vi: 'Đảo hướng cặp cạnh khi ghép Edge Pairing', en: 'Flipping an Edge During Pairing' },
                goal: { vi: 'Đảo ngược viên cạnh trước-phải mà không làm hỏng các tâm đã ghép.', en: 'Flip the front-right edge pair while preserving solved centers.' },
                explanation: {
                    vi: 'Khi hai mảnh cạnh đối nhau nằm cùng tầng nhưng ngược màu, dùng cụm lật cạnh R U R\' F R\' F\' R trước khi ghép Uw\'.',
                    en: "When matching wings sit in the same horizontal slice flipped, run R U R' F R' F' R to invert one wing cleanly.",
                },
                cases: [
                    {
                        id: '4x4-flip-edge',
                        code: 'Flip',
                        name: { vi: 'Công thức lật cạnh (Flipping Alg)', en: 'Edge Flipping Trigger' },
                        group: 'pairing',
                        groupLabel: { vi: 'Edge Pairing', en: 'Edge Pairing' },
                        algorithm: "R U R' F R' F' R",
                        maskPreset: 'full',
                        orientation: 'yellow-up',
                        variantId: '4',
                    },
                ],
            },
        ],
        advancedSections: [
            {
                id: 'big-parity',
                title: { vi: 'Công Thức Parity (4x4 & 5x5)', en: 'Parity Algorithms (4x4 & 5x5)' },
                subtitle: {
                    vi: 'Các tình huống đặc trưng không bao giờ xảy ra trên 3x3 (sẽ bổ sung đầy đủ L2E 4x4 & 5x5 ở Giai đoạn 3).',
                    en: 'Special big-cube cases impossible on 3x3 (full L2E & 5x5 cases in Stage 3).',
                },
                cases: [
                    {
                        id: '4x4-pll-parity',
                        code: 'PLL Parity',
                        name: { vi: 'Đổi 2 cặp cạnh đối diện (4x4)', en: 'Opposite Edge Parity (4x4)' },
                        group: 'parity',
                        groupLabel: { vi: 'Parity', en: 'Parity' },
                        algorithm: '2R2 U2 2R2 Uw2 2R2 Uw2',
                        maskPreset: 'pll',
                        orientation: 'yellow-up',
                        variantId: '4',
                        recognition: {
                            vi: 'Toàn bộ tầng cuối đã đúng trừ đúng 2 cặp cạnh đối diện bị tráo chỗ.',
                            en: 'Only two opposite top dedges need to swap.',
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
                ],
            },
        ],
    },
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
