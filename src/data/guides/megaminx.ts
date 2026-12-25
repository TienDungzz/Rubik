import type { AlgorithmCase, PuzzleGuideConfig } from './types';

const MEGAMINX_4LLL_EO: readonly AlgorithmCase[] = [
    {
        id: 'mega-eo-bar',
        code: 'EO 1 (Bar)',
        name: { vi: 'Tạo ngôi sao từ 3 cạnh liền (F R U R\' U\' F\')', en: "Star EO — Bar (F R U R' U' F')" },
        group: 'mega-eo',
        groupLabel: { vi: '1. EO — Ngôi sao (3)', en: '1. EO — Star (3)' },
        algorithm: "F R U R' U' F'",
        maskPreset: 'last-layer',
        recognition: {
            vi: '3 cạnh đã đúng hướng tạo thành cung liền, 2 cạnh trước-phải bị lật — giống hệt 3x3!',
            en: "3 adjacent edges oriented, 2 edges flipped — identical to 3x3 F R U R' U' F'!",
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, false, false, true, true],
            cornerHighlights: [false, false, false, false, false],
        },
    },
    {
        id: 'mega-eo-v',
        code: 'EO 2 (V-Shape)',
        name: { vi: 'Tạo ngôi sao từ hình chữ V (F U R U\' R\' F\')', en: "Star EO — V-Shape (F U R U' R' F')" },
        group: 'mega-eo',
        groupLabel: { vi: '1. EO — Ngôi sao (3)', en: '1. EO — Star (3)' },
        algorithm: "F U R U' R' F'",
        maskPreset: 'last-layer',
        recognition: {
            vi: '3 cạnh đúng hướng tách nhau hình chữ V (2 cạnh cách nhau 1 ô) — chạy ngược lại của EO 1.',
            en: 'Inverse of EO 1 for separated V-shaped oriented edges.',
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, false, true, false, true],
            cornerHighlights: [false, false, false, false, false],
        },
    },
    {
        id: 'mega-eo-dot',
        code: 'EO 3 (1 Edge)',
        name: { vi: 'Chỉ 1 cạnh đúng hướng (4 cạnh lật)', en: 'Star EO — Single Edge (4 Flipped)' },
        group: 'mega-eo',
        groupLabel: { vi: '1. EO — Ngôi sao (3)', en: '1. EO — Star (3)' },
        algorithm: "F R U R' U' F' U F U R U' R' F'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Chỉ duy nhất 1 cạnh ngôi sao hướng lên đỉnh — kết hợp EO 1 + U + EO 2 giải trọn 4 cạnh.',
            en: 'Only 1 star edge oriented — combines EO 1 + U + EO 2 to orient all 4 flipped edges.',
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, false, false, false, false],
            cornerHighlights: [false, false, false, false, false],
        },
    },
];

const MEGAMINX_4LLL_CO: readonly AlgorithmCase[] = [
    {
        id: 'mega-co-sune',
        code: 'CO Sune',
        name: { vi: 'Sune ngũ giác (Lật 3 góc)', en: 'Megaminx Sune (3 Corners)' },
        group: 'mega-co',
        groupLabel: { vi: '2. CO — Lật góc (3)', en: '2. CO — Corners (3)' },
        algorithm: "R U R' U R U2' R'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Ngôi sao 5 cánh đã xong + 2 góc đã đúng; 3 góc còn lại xoay hướng bằng Sune (chú ý U2\' trên ngũ giác!).',
            en: "5-point star + 2 corners oriented; orient 3 corners using pentagonal Sune (note U2'!).",
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, true, true, true, true],
            cornerHighlights: [true, false, false, false, true],
        },
    },
    {
        id: 'mega-co-antisune',
        code: 'CO Antisune',
        name: { vi: 'Antisune ngũ giác (Lật 3 góc ngược)', en: 'Megaminx Antisune' },
        group: 'mega-co',
        groupLabel: { vi: '2. CO — Lật góc (3)', en: '2. CO — Corners (3)' },
        algorithm: "R U2 R' U' R U' R'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Nghịch đảo chính xác của Megaminx Sune — lật 3 góc theo chiều ngược lại.',
            en: 'Exact inverse of Megaminx Sune.',
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, true, true, true, true],
            cornerHighlights: [false, true, true, false, false],
        },
    },
    {
        id: 'mega-co-pi',
        code: 'CO Double',
        name: { vi: 'Double Sune (Lật 4 góc)', en: 'Double Sune (4 Corners)' },
        group: 'mega-co',
        groupLabel: { vi: '2. CO — Lật góc (3)', en: '2. CO — Corners (3)' },
        algorithm: "R U R' U R U' R' U R U2' R'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Chỉ 1 góc đã đúng hướng, 4 góc còn lại cần lật đồng thời.',
            en: '1 corner oriented, remaining 4 corners oriented in one flowing R/U algorithm.',
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, true, true, true, true],
            cornerHighlights: [true, false, false, false, false],
        },
    },
];

const MEGAMINX_4LLL_EP_CP: readonly AlgorithmCase[] = [
    {
        id: 'mega-ep-3cycle',
        code: 'EP 1',
        name: { vi: 'Hoán vị 3 cạnh ngũ giác (R2 U2\' R2\' ...)', en: '3-Edge Pentagonal Cycle (EP)' },
        group: 'mega-ep-cp',
        groupLabel: { vi: '3 & 4. EP & CP (4)', en: '3 & 4. EP & CP (4)' },
        algorithm: "R2 U2' R2' U' R2 U2' R2'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Đổi vòng 3 cạnh ngôi sao rất mượt chỉ dùng 2 mặt R và U (7 bước).',
            en: 'Smooth 7-move <R, U> 3-edge cycle for aligning star colors.',
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, true, true, false, false],
            cornerHighlights: [true, true, true, true, true],
        },
    },
    {
        id: 'mega-ep-adj',
        code: 'EP 2',
        name: { vi: 'Hoán vị 2 cặp cạnh đối (R U R\' U\' ...)', en: 'Double Edge Swap (EP 2)' },
        group: 'mega-ep-cp',
        groupLabel: { vi: '3 & 4. EP & CP (4)', en: '3 & 4. EP & CP (4)' },
        algorithm: "R U R' F' R U R' U' R' F R2 U' R'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Công thức quen thuộc giống Jb-Perm trên 3x3 áp dụng trực tiếp trên tầng cuối Megaminx!',
            en: 'Classic Jb-style flow applied directly on the Megaminx last layer!',
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, true, false, true, true],
            cornerHighlights: [true, true, true, true, true],
        },
    },
    {
        id: 'mega-cp-niklas',
        code: 'CP 1',
        name: { vi: 'Xoay vòng 3 góc cuối (Niklas ngũ giác)', en: '3-Corner Cycle (Pentagonal Niklas)' },
        group: 'mega-ep-cp',
        groupLabel: { vi: '3 & 4. EP & CP (4)', en: '3 & 4. EP & CP (4)' },
        algorithm: "R U2' L' U2 R' U2' L U2",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Hoán vị 3 viên góc tầng cuối theo chiều thuận bằng Niklas ngũ giác (dùng U2/U2\' cách 2 mặt).',
            en: 'Pentagonal Niklas commutator (using U2/U2\' across 2 faces) cycling 3 top corners cleanly.',
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, true, true, true, true],
            cornerHighlights: [true, true, true, false, false],
        },
    },
    {
        id: 'mega-cp-rev',
        code: 'CP 2',
        name: { vi: 'Xoay vòng 3 góc ngược (Reverse Niklas)', en: 'Reverse 3-Corner Cycle' },
        group: 'mega-ep-cp',
        groupLabel: { vi: '3 & 4. EP & CP (4)', en: '3 & 4. EP & CP (4)' },
        algorithm: "L' U2 R U2' L U2 R' U2'",
        maskPreset: 'last-layer',
        recognition: {
            vi: 'Đối xứng gương của CP 1 — xoay vòng 3 góc cuối theo chiều ngược lại.',
            en: 'Mirror of CP 1 — cycles 3 corners in reverse.',
        },
        pattern: {
            kind: 'megaminx',
            centerHighlight: true,
            edgeHighlights: [true, true, true, true, true],
            cornerHighlights: [false, false, true, true, true],
        },
    },
];

export const MEGAMINX_GUIDE: PuzzleGuideConfig = {
    slug: 'megaminx',
    puzzleId: 'megaminx',
    category: 'special',
    defaultVariantId: '3',
    title: { vi: 'Megaminx (Thập Nhị Diện 12 Mặt)', en: 'Megaminx Dodecahedron' },
    tagline: {
        vi: '62 mảnh xoay góc 72° ngũ giác — từ xây tầng F2L/S2L đến trọn bộ 4-Look Last Layer (4LLL).',
        en: '62 pieces with 72° pentagonal turns — from F2L/S2L layers to full 4-Look Last Layer (4LLL).',
    },
    difficulty: 'expert',
    stats: { pieces: '62', turnAngle: '72°', methodsCount: 'LBL · Full 4LLL' },
    hubPattern: {
        kind: 'megaminx',
        centerHighlight: true,
        edgeHighlights: [true, true, false, true, false],
        cornerHighlights: [false, true, false, false, false],
    },
    overview: {
        intro: {
            vi: 'Megaminx là khối thập nhị diện đều 12 mặt ngũ giác với 12 màu khác nhau. Trông có vẻ đồ sộ với 62 mảnh, nhưng nếu bạn đã giải được 3x3 thì tư duy giải Megaminx hoàn toàn tương đồng!',
            en: 'Megaminx is a 12-face dodecahedron with 62 pieces. Despite its intimidating look, if you can solve a 3x3 you already understand over 80% of Megaminx!',
        },
        structure: {
            vi: 'Gồm 12 tâm ngũ giác cố định, 30 viên cạnh (2 màu) và 20 viên góc (3 màu). Mỗi bước xoay là 72° (1/5 vòng tròn; U2 là 144°, U2\' là -144°).',
            en: 'Contains 12 fixed pentagonal centers, 30 two-color edges, and 20 three-color corners turning in 72° increments (U2 = 144°, U2\' = -144°).',
        },
        keyFacts: [
            {
                vi: 'Không bao giờ có Parity như 4x4 — mọi tầng dưới đều giải bằng F2L trực quan, chỉ cần công thức ở đúng 1 mặt ngũ giác cuối cùng!',
                en: 'Zero parity errors — build all lower layers intuitively like 3x3 F2L and only need algorithms on the final top pentagon!',
            },
            {
                vi: 'Lưu ý quan trọng: Trên ngũ giác, U2 (+144°) và U2\' (-144°) là HAI VỊ TRÍ KHÁC NHAU (khác với 3x3 nơi U2 = U2\' = 180°).',
                en: "Key difference from 3x3: On a pentagon, U2 (+144°) and U2' (-144°) land on DIFFERENT positions!",
            },
        ],
    },
    notationIntro: {
        vi: 'Mặt đỉnh là U, bao quanh là 5 mặt ngũ giác: F (Trước), R (Trước-Phải), BR (Sau-Phải), BL (Sau-Trái), L (Trước-Trái). Mỗi nhịp xoay 72°.',
        en: 'Top is U, ringed by 5 pentagonal faces: F (Front), R (Front-Right), BR (Back-Right), BL (Back-Left), L (Front-Left). Each turn is 72°.',
    },
    notationItems: [
        { symbol: 'U', title: { vi: 'Mặt Đỉnh (72°)', en: 'Up Face (72°)' }, desc: { vi: 'Xoay mặt ngũ giác trên cùng 72° CW.', en: 'Turn top pentagon 72° CW.' }, demoAlg: 'U' },
        { symbol: "U'", title: { vi: 'Đỉnh Ngược (-72°)', en: 'Up Prime (-72°)' }, desc: { vi: 'Xoay mặt ngũ giác trên cùng 72° CCW.', en: 'Turn top pentagon 72° CCW.' }, demoAlg: "U'" },
        { symbol: 'U2', title: { vi: 'Đỉnh 2 Nhịp (+144°)', en: 'Up Double (+144°)' }, desc: { vi: 'Xoay mặt U hai nhịp 144° CW (khác U2\').', en: 'Turn U two clicks (+144° CW, distinct from U2\').' }, demoAlg: 'U2' },
        { symbol: 'F', title: { vi: 'Mặt Trước (F)', en: 'Front Face (F)' }, desc: { vi: 'Xoay mặt ngũ giác phía trước 72° CW.', en: 'Turn front pentagon 72° CW.' }, demoAlg: 'F' },
        { symbol: 'R', title: { vi: 'Mặt Trước-Phải (R)', en: 'Front-Right Face (R)' }, desc: { vi: 'Xoay mặt trước-phải 72° CW.', en: 'Turn front-right pentagon 72° CW.' }, demoAlg: 'R' },
        { symbol: 'L', title: { vi: 'Mặt Trước-Trái (L)', en: 'Front-Left Face (L)' }, desc: { vi: 'Xoay mặt trước-trái 72° CW.', en: 'Turn front-left pentagon 72° CW.' }, demoAlg: 'L' },
        { symbol: 'BR', title: { vi: 'Mặt Sau-Phải (BR)', en: 'Back-Right Face (BR)' }, desc: { vi: 'Xoay mặt sau-phải 72° CW.', en: 'Turn back-right pentagon 72° CW.' }, demoAlg: 'BR' },
        { symbol: 'BL', title: { vi: 'Mặt Sau-Trái (BL)', en: 'Back-Left Face (BL)' }, desc: { vi: 'Xoay mặt sau-trái 72° CW.', en: 'Turn back-left pentagon 72° CW.' }, demoAlg: 'BL' },
    ],
    beginnerTitle: { vi: 'Giải Megaminx 6 Giai Đoạn (Layer-by-Layer)', en: 'Megaminx 6-Stage Beginner Guide' },
    beginnerIntro: {
        vi: 'Giải từng vành ngũ giác từ đáy lên đỉnh giống hệt logic 3x3 — bạn chỉ cần vài công thức ngắn cho mặt cuối cùng.',
        en: 'Build from the bottom pentagon upward using familiar 3x3 logic, then finish the final face in 4 clean steps.',
    },
    beginnerSteps: [
        {
            id: 'mega-s1-star',
            number: 1,
            title: { vi: 'Bước 1: Dựng Ngôi Sao Đáy (White Star)', en: 'Step 1: Build the Bottom Star' },
            goal: { vi: 'Ghép 5 viên cạnh màu đáy quanh tâm đáy sao cho 5 màu hông khớp đúng 5 tâm kề bên.', en: 'Place all 5 bottom edges matching the 5 surrounding side centers.' },
            explanation: {
                vi: 'Tương tự bước Chữ thập trắng 3x3 nhưng có 5 cánh thay vì 4! Chỉ cần xoay trực quan từng cạnh vào đúng tâm.',
                en: 'Identical to the 3x3 White Cross, just with 5 star points instead of 4.',
            },
            cases: [],
        },
        {
            id: 'mega-s2-f2l',
            number: 2,
            title: { vi: 'Bước 2: Giải 5 góc & 5 cạnh tầng dưới (F2L)', en: 'Step 2: Solve First-Layer Corners & F2L Edges' },
            goal: { vi: 'Hoàn thiện trọn vẹn mặt đáy cùng 5 khe góc-cạnh bao quanh.', en: 'Complete the bottom face and all 5 surrounding corner-edge pairs.' },
            explanation: {
                vi: 'Chèn từng góc bằng R U R\' U\' và chèn từng cạnh kề bằng U R U\' R\' U\' F\' U F — giống hệt 3x3!',
                en: "Insert each corner with R U R' U' and each adjacent edge with U R U' R' U' F' U F — identical to 3x3!",
            },
            cases: [
                {
                    id: 'mega-b2-edge',
                    code: 'F2L Edge',
                    name: { vi: 'Chèn cạnh F2L sang phải (U R U\' R\' U\' F\' U F)', en: "Insert F2L Edge Right (U R U' R' U' F' U F)" },
                    group: 'mega-b2',
                    groupLabel: { vi: 'F2L', en: 'F2L' },
                    algorithm: "U R U' R' U' F' U F",
                    maskPreset: 'full',
                },
            ],
        },
        {
            id: 'mega-s3-s2l',
            number: 3,
            title: { vi: 'Bước 3: Xây vành giữa S2L (5 mặt bên trên)', en: 'Step 3: Build the Middle Ring (S2L)' },
            goal: { vi: 'Hoàn thành dần từng mặt ngũ giác ở vành giữa cho tới khi chỉ còn duy nhất 1 mặt đỉnh U.', en: 'Solve each side pentagon sequentially until only the top U face remains.' },
            explanation: {
                vi: 'Lần lượt chọn từng mặt ở vành giữa làm mặt trước, ghép cạnh đáy của mặt đó trước rồi chèn 2 cặp F2L của mặt đó. Lặp lại cho cả 5 mặt xung quanh!',
                en: 'Work face by face around the middle ring: place the lower edge first, then insert its 2 adjacent F2L pairs until only the top pentagon is left.',
            },
            cases: [],
        },
        {
            id: 'mega-s4-eo',
            number: 4,
            title: { vi: 'Bước 4: Tạo ngôi sao 5 cánh tầng cuối (EO)', en: 'Step 4: Form the Top 5-Point Star (EO)' },
            goal: { vi: 'Lật cả 5 viên cạnh mặt đỉnh U hướng cùng màu lên trên.', en: 'Orient all 5 top-layer edges to form a complete star.' },
            explanation: {
                vi: 'Áp dụng ngay công thức quen thuộc F R U R\' U\' F\' cho đến khi cả 5 cánh ngôi sao đều sáng màu đỉnh!',
                en: "Apply the familiar F R U R' U' F' until all 5 top star edges point upward!",
            },
            cases: [
                {
                    id: 'mega-b4-eo',
                    code: 'EO Star',
                    name: { vi: 'Lật cạnh tạo ngôi sao (F R U R\' U\' F\')', en: "Orient Star Edges (F R U R' U' F')" },
                    group: 'mega-b4',
                    groupLabel: { vi: 'EO', en: 'EO' },
                    algorithm: "F R U R' U' F'",
                    maskPreset: 'last-layer',
                },
            ],
        },
        {
            id: 'mega-s5-ep',
            number: 5,
            title: { vi: 'Bước 5: Căn đúng màu 5 cạnh ngôi sao (EP)', en: 'Step 5: Align All 5 Star Edges (EP)' },
            goal: { vi: 'Đưa cả 5 cánh ngôi sao về khớp màu với 5 mặt ngũ giác xung quanh.', en: 'Match every top star edge to its adjacent side face.' },
            explanation: {
                vi: 'Xoay tầng U để khớp ít nhất 2 cạnh, sau đó dùng Sune ngũ giác R U R\' U R U2\' R\' để xoay vòng 3 cạnh còn lại.',
                en: "Match at least 2 edges on U, then cycle the remaining 3 edges with pentagonal Sune (R U R' U R U2' R').",
            },
            cases: [
                {
                    id: 'mega-b5-sune',
                    code: 'Sune 72°',
                    name: { vi: 'Xoay vòng 3 cạnh ngôi sao (R U R\' U R U2\' R\')', en: "Pentagonal Sune (R U R' U R U2' R')" },
                    group: 'mega-b5',
                    groupLabel: { vi: 'EP', en: 'EP' },
                    algorithm: "R U R' U R U2' R'",
                    maskPreset: 'last-layer',
                },
            ],
        },
        {
            id: 'mega-s6-corners',
            number: 6,
            title: { vi: 'Bước 6: Xếp vị trí & Lật 5 góc cuối hoàn thành!', en: 'Step 6: Permute & Orient the Final 5 Corners!' },
            goal: { vi: 'Đưa 5 góc cuối về đúng chỗ bằng Niklas rồi lật góc hoàn thiện cả 12 mặt.', en: 'Cycle corners home with Niklas and orient them to complete all 12 faces!' },
            explanation: {
                vi: 'Dùng Niklas ngũ giác R U2\' L\' U2 R\' U2\' L U2 để xoay vòng 3 góc về đúng vị trí, sau đó giữ cố định khối và lặp cụm lật góc kết hợp xoay U để hoàn thiện cả 12 mặt!',
                en: "Use pentagonal Niklas (R U2' L' U2 R' U2' L U2) to position corners, then orient any twisted corners in place and celebrate solving all 62 pieces!",
            },
            cases: [
                {
                    id: 'mega-b6-niklas',
                    code: 'CP Niklas',
                    name: { vi: 'Xoay vòng 3 góc cuối (R U2\' L\' U2 R\' U2\' L U2)', en: "Pentagonal 3-Corner Cycle (R U2' L' U2 R' U2' L U2)" },
                    group: 'mega-b6',
                    groupLabel: { vi: 'Hoàn thiện', en: 'Finish' },
                    algorithm: "R U2' L' U2 R' U2' L U2",
                    maskPreset: 'last-layer',
                },
            ],
        },
    ],
    advancedSections: [
        {
            id: 'mega-adv-eo',
            title: { vi: '4LLL Bước 1: EO — Định Hướng Ngôi Sao (3 mẫu)', en: '4LLL Step 1: EO — Star Orientation (3)' },
            subtitle: {
                vi: 'Chỉ có đúng 3 trường hợp cạnh lật trên tầng cuối Megaminx.',
                en: 'All 3 possible edge-orientation states on the final pentagon.',
            },
            cases: MEGAMINX_4LLL_EO,
        },
        {
            id: 'mega-adv-co',
            title: { vi: '4LLL Bước 2: CO — Định Hướng Góc Ngũ Giác', en: '4LLL Step 2: CO — Corner Orientation' },
            subtitle: {
                vi: 'Các công thức Sune / Antisune / Double-Sune tối ưu cho bước xoay 72°.',
                en: 'Fast Sune, Antisune, and Double-Sune triggers tailored for 72° turns.',
            },
            cases: MEGAMINX_4LLL_CO,
        },
        {
            id: 'mega-adv-ep-cp',
            title: { vi: '4LLL Bước 3 & 4: EP & CP — Hoán Vị Cạnh & Góc', en: '4LLL Steps 3 & 4: EP & CP' },
            subtitle: {
                vi: 'Hoàn thiện màu hông 5 cạnh và 5 góc tầng cuối siêu gọn.',
                en: 'Clean edge and corner permutation algorithms to finish the 12th face.',
            },
            cases: MEGAMINX_4LLL_EP_CP,
        },
    ],
};
