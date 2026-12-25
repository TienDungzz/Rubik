import type { AlgorithmCase, PuzzleGuideConfig } from './types';

const MIRROR_SHAPE_OLL: readonly AlgorithmCase[] = [
    {
        id: 'mirror-oll-line',
        code: 'Flat Line',
        name: { vi: 'Làm phẳng vạch ngang tầng trên', en: 'Flatten Horizontal Bar' },
        group: 'mirror-oll',
        groupLabel: { vi: 'Shape OLL (6)', en: 'Shape OLL (6)' },
        algorithm: "F R U R' U' F'",
        maskPreset: 'full',
        recognition: {
            vi: '3 mảnh giữa tạo thành một dải phẳng ngang bằng mặt tâm; 2 cạnh trước-sau nhô cao hoặc lồi lệch.',
            en: 'A flush 3-block horizontal bar sits level with the center while front/back edges protrude.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [0, 0, 0, 2, 2, 2, 0, 0, 0],
            highlightIndices: [3, 4, 5],
        },
    },
    {
        id: 'mirror-oll-l',
        code: 'Flat L',
        name: { vi: 'Làm phẳng góc chữ L (Wide f)', en: 'Flatten L-Shape (Wide f)' },
        group: 'mirror-oll',
        groupLabel: { vi: 'Shape OLL (6)', en: 'Shape OLL (6)' },
        algorithm: "f R U R' U' f'",
        maskPreset: 'full',
        recognition: {
            vi: '2 cạnh kề nhau nằm bằng mặt tâm tạo góc vuông L ở góc trước-phải — giải chỉ 6 bước.',
            en: 'Two adjacent edges sit flush with the top center forming an L — solved in 6 moves.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [0, 2, 0, 2, 2, 0, 0, 0, 0],
            highlightIndices: [1, 3, 4],
        },
    },
    {
        id: 'mirror-oll-sune',
        code: 'Shape Sune',
        name: { vi: 'Sune cân phẳng 3 góc lồi', en: 'Shape Sune (Level 3 Corners)' },
        group: 'mirror-oll',
        groupLabel: { vi: 'Shape OLL (6)', en: 'Shape OLL (6)' },
        algorithm: "R U R' U R U2 R'",
        maskPreset: 'full',
        recognition: {
            vi: 'Dấu cộng trên đã phẳng hoàn toàn + 1 góc trước-trái phẳng; 3 góc còn lại dựng đứng lệch chiều cao.',
            en: 'Top cross + front-left corner are completely flush; remaining 3 corners tilt off-plane.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [0, 2, 0, 2, 2, 2, 2, 2, 0],
            highlightIndices: [1, 3, 4, 5, 6, 7],
        },
    },
    {
        id: 'mirror-oll-antisune',
        code: 'Shape Antisune',
        name: { vi: 'Antisune cân phẳng 3 góc ngược', en: 'Shape Antisune' },
        group: 'mirror-oll',
        groupLabel: { vi: 'Shape OLL (6)', en: 'Shape OLL (6)' },
        algorithm: "R U2 R' U' R U' R'",
        maskPreset: 'full',
        recognition: {
            vi: 'Nghịch đảo của Shape Sune khi góc phẳng duy nhất nằm ở vị trí đối xứng.',
            en: 'Inverse of Shape Sune with one flush corner in the opposite orientation.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [0, 2, 2, 2, 2, 2, 0, 2, 0],
            highlightIndices: [1, 2, 3, 4, 5, 7],
        },
    },
    {
        id: 'mirror-oll-h',
        code: 'Shape H',
        name: { vi: 'Cân phẳng 4 góc (Cross + 0 góc phẳng)', en: 'Shape H (4 Raised Corners)' },
        group: 'mirror-oll',
        groupLabel: { vi: 'Shape OLL (6)', en: 'Shape OLL (6)' },
        algorithm: "R U2 R' U' R U R' U' R U' R'",
        maskPreset: 'full',
        recognition: {
            vi: 'Dấu cộng phẳng hoàn hảo nhưng cả 4 góc đều bị xoay dựng lên theo cặp đối xứng trước/sau.',
            en: 'Flush cross with all 4 corners sticking up in front/back symmetric pairs.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [0, 2, 0, 2, 2, 2, 0, 2, 0],
            highlightIndices: [1, 3, 4, 5, 7],
        },
    },
    {
        id: 'mirror-oll-t',
        code: 'Shape Chameleon',
        name: { vi: 'Cân phẳng 2 góc bên trái (r U R\' U\' r\' F R F\')', en: 'Shape Chameleon (2 Corners)' },
        group: 'mirror-oll',
        groupLabel: { vi: 'Shape OLL (6)', en: 'Shape OLL (6)' },
        algorithm: "r U R' U' r' F R F'",
        maskPreset: 'full',
        recognition: {
            vi: 'Toàn bộ nửa phải mặt trên đã phẳng thành khối 2x3, chỉ 2 góc bên trái bị lật chiều cao.',
            en: 'Right 2x3 block is completely flat while the left 2 corners sit raised.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [0, 2, 2, 2, 2, 2, 0, 2, 2],
            highlightIndices: [1, 2, 3, 4, 5, 7, 8],
        },
    },
];

const MIRROR_SHAPE_PLL: readonly AlgorithmCase[] = [
    {
        id: 'mirror-pll-t',
        code: 'T-Shape',
        name: { vi: 'Hoán vị chữ T căn viền ngoài', en: 'Mirror T-Perm' },
        group: 'mirror-pll',
        groupLabel: { vi: 'Shape PLL (4)', en: 'Shape PLL (4)' },
        algorithm: "R U R' U' R' F R2 U' R' U' R U R' F'",
        maskPreset: 'full',
        recognition: {
            vi: 'Mặt trên phẳng 100%, viền mặt trái thẳng hàng hoàn hảo nhưng 2 góc bên phải thò thụt chéo kích thước.',
            en: 'Top face is flat and left edge flush, while the two right corners protrude asymmetrically.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [2, 1, 2, 1, 1, 1, 2, 1, 2],
            highlightIndices: [2, 3, 5, 8],
        },
    },
    {
        id: 'mirror-pll-ua',
        code: 'Ua-Shape',
        name: { vi: 'Xoay vòng 3 cạnh lệch bề ngang (Ua)', en: 'Mirror Ua-Perm (3-Edge)' },
        group: 'mirror-pll',
        groupLabel: { vi: 'Shape PLL (4)', en: 'Shape PLL (4)' },
        algorithm: "R U' R U R U R U' R' U' R2",
        maskPreset: 'full',
        recognition: {
            vi: 'Cả 4 góc và mặt sau đều phẳng gọn; 3 viên cạnh còn lại có độ dày không khớp mặt bên.',
            en: 'All 4 corners and back bar sit flush; remaining 3 edges swap thickness profiles CCW.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [2, 2, 2, 1, 2, 1, 2, 1, 2],
            highlightIndices: [3, 5, 7],
        },
    },
    {
        id: 'mirror-pll-ub',
        code: 'Ub-Shape',
        name: { vi: 'Xoay vòng 3 cạnh ngược chiều (Ub)', en: 'Mirror Ub-Perm (3-Edge)' },
        group: 'mirror-pll',
        groupLabel: { vi: 'Shape PLL (4)', en: 'Shape PLL (4)' },
        algorithm: "R2 U R U R' U' R' U' R' U R'",
        maskPreset: 'full',
        recognition: {
            vi: 'Ngược chiều với Ua-Shape — dịch vòng 3 cạnh cùng chiều kim đồng hồ để khớp độ dày.',
            en: 'Clockwise counterpart to Ua-Shape for matching outer edge depths.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [2, 2, 2, 1, 2, 1, 2, 1, 2],
            highlightIndices: [3, 5, 7],
        },
    },
    {
        id: 'mirror-pll-h',
        code: 'H-Shape',
        name: { vi: 'Đổi 2 cặp cạnh đối diện (H-Perm)', en: 'Mirror H-Perm (Opposite Edges)' },
        group: 'mirror-pll',
        groupLabel: { vi: 'Shape PLL (4)', en: 'Shape PLL (4)' },
        algorithm: 'M2 U M2 U2 M2 U M2',
        maskPreset: 'full',
        recognition: {
            vi: '4 góc đã thẳng tắp như khối vuông, 2 cặp cạnh đối diện lồi/lõm ngược kích thước nhau.',
            en: 'All 4 corners flush; opposite thick/thin edges sit inverted across the center.',
        },
        pattern: {
            kind: 'mirror-shape',
            heights: [2, 1, 2, 1, 2, 1, 2, 1, 2],
            highlightIndices: [1, 3, 5, 7],
        },
    },
];

export const MIRROR_CUBE_GUIDE: PuzzleGuideConfig = {
    slug: 'mirror',
    puzzleId: 'mirror',
    category: 'special',
    defaultVariantId: '3',
    title: { vi: 'Mirror Cube (3x3 Biến Hình)', en: 'Mirror Cube (3x3 Bump)' },
    tagline: {
        vi: 'Đơn sắc ánh kim — giải hoàn toàn bằng tư duy hình khối, độ dày và mặt phẳng.',
        en: 'Monochrome metallic gold — solved purely by height, thickness, and flush-face geometry.',
    },
    difficulty: 'intermediate',
    stats: { pieces: '26', turnAngle: '90°', methodsCount: 'Shape LBL · OLL/PLL' },
    hubPattern: {
        kind: 'mirror-shape',
        heights: [0, 1, 2, 1, 2, 2, 0, 1, 2],
        highlightIndices: [2, 4, 5, 8],
    },
    overview: {
        intro: {
            vi: 'Mirror Cube (Bump Cube) có cơ chế lõi hệt Rubik 3x3 nhưng thay toàn bộ 6 màu bằng 1 sắc ánh kim duy nhất. Thay vào đó, mọi mảnh đều có kích thước dài-rộng-cao riêng biệt nên khối biến dạng cực kỳ bắt mắt khi trộn.',
            en: 'Mirror Cube shares the exact 3x3 core yet replaces color with 26 uniquely proportioned blocks that shapeshift dramatically into abstract sculptures when scrambled.',
        },
        structure: {
            vi: 'Trên mỗi trục X/Y/Z có 3 lớp độ dày khác nhau (Mỏng · Vừa · Dày). Thay vì tìm "màu trùng tâm", bạn sẽ tìm mảnh có CHIỀU CAO phẳng khít với viên tâm!',
            en: 'Each axis splits into thin, medium, and thick slices. Instead of matching sticker colors, you match exact flush height against each center cap.',
        },
        keyFacts: [
            {
                vi: 'Bí quyết số 1: Luôn chọn mặt có viên tâm DÀY NHẤT (hoặc MỎNG NHẤT) làm tầng đáy đầu tiên vì các mảnh cao nhất/thấp nhất cực dễ nhận diện bằng mắt.',
                en: 'Golden rule: Always start on the thickest or thinnest center cap — extreme block heights are effortless to spot.',
            },
            {
                vi: 'Không cần học công thức mới nếu đã biết 3x3: mọi tổ hợp LBL, OLL và PLL đều chạy giống hệt nhau!',
                en: 'Every 3x3 algorithm works identically once you translate "yellow up" into "flush with the top center".',
            },
        ],
    },
    notationIntro: {
        vi: 'Mirror Cube dùng nguyên bộ ký hiệu 3x3 (R, L, U, D, F, B, M, f). Khi khối đang lồi lõm, luôn căn góc cầm theo 6 viên tâm làm chuẩn.',
        en: 'Mirror Cube uses standard 3x3 notation (R, L, U, D, F, B, M, f). Anchor your grip to the 6 centers even while layers jut out.',
    },
    notationItems: [
        { symbol: 'R', title: { vi: 'Lớp Phải (Dày)', en: 'Right (Thick Layer)' }, desc: { vi: 'Xoay lớp bên phải 90° CW.', en: 'Turn the right bump layer 90° CW.' }, demoAlg: 'R' },
        { symbol: "R'", title: { vi: 'Lớp Phải Ngược', en: 'Right Prime' }, desc: { vi: 'Xoay lớp bên phải 90° CCW.', en: 'Turn the right bump layer 90° CCW.' }, demoAlg: "R'" },
        { symbol: 'U', title: { vi: 'Lớp Trên', en: 'Up Layer' }, desc: { vi: 'Xoay lớp đỉnh 90° CW.', en: 'Turn the top layer 90° CW.' }, demoAlg: 'U' },
        { symbol: 'L', title: { vi: 'Lớp Trái (Mỏng)', en: 'Left (Thin Layer)' }, desc: { vi: 'Xoay lớp mỏng bên trái 90° CW.', en: 'Turn the thin left layer 90° CW.' }, demoAlg: 'L' },
        { symbol: 'F', title: { vi: 'Mặt Trước', en: 'Front Layer' }, desc: { vi: 'Xoay mặt trước 90° CW.', en: 'Turn the front layer 90° CW.' }, demoAlg: 'F' },
        { symbol: 'M', title: { vi: 'Lát Giữa (M)', en: 'Middle Slice (M)' }, desc: { vi: 'Xoay lát giữa dùng trong H-Perm.', en: 'Middle slice used in H-Perm.' }, demoAlg: 'M' },
    ],
    beginnerTitle: { vi: 'Giải Mirror Cube 6 Bước Theo Hình Khối', en: 'Mirror Cube 6-Step Shape Method' },
    beginnerIntro: {
        vi: 'Quy trình 6 bước được tối ưu riêng cho mắt đọc hình khối (không dùng màu sắc) với mô phỏng trực tiếp trên khối Mirror ánh vàng.',
        en: 'A dedicated 6-step workflow tuned for reading block geometry and flush faces directly on our brushed-gold 3D Mirror Cube.',
    },
    beginnerSteps: [
        {
            id: 'mirror-s1-cross',
            number: 1,
            title: { vi: 'Bước 1: Chọn tâm dày nhất & dựng Chữ thập phẳng đáy', en: 'Step 1: Anchor Thickest Center & Build Flush Cross' },
            goal: { vi: 'Tìm 4 viên cạnh có chiều cao bằng khít viên tâm đáy và phẳng đều với 4 tâm bên hông.', en: 'Match 4 edges whose height sits completely flush with both the bottom and side centers.' },
            explanation: {
                vi: 'Đặt mặt có tâm nhô dày nhất ở đáy (D). Xoay từng viên cạnh lớn xuống thử khớp với tâm đáy: nếu cạnh phẳng lì mặt đáy và không bị bậc thang với tâm bên hông tức là đúng vị trí!',
                en: 'Hold the thickest center on bottom (D). Test each tall edge against it — a correct edge feels completely flat on both the bottom and adjacent side center.',
            },
            cases: [
                {
                    id: 'mirror-b1-flip',
                    code: 'Lật cạnh',
                    name: { vi: 'Đảo chiều dày cạnh bị lệch (F\' U L\' U\')', en: "Flip Protruding Cross Edge (F' U L' U')" },
                    group: 'mirror-b',
                    groupLabel: { vi: 'Cơ bản', en: 'Beginner' },
                    algorithm: "F' U L' U'",
                    maskPreset: 'full',
                },
            ],
        },
        {
            id: 'mirror-s2-corners',
            number: 2,
            title: { vi: 'Bước 2: Chèn 4 góc tầng 1 khớp độ lớn', en: 'Step 2: Seat First-Layer Corners by Volume' },
            goal: { vi: 'Hoàn thiện trọn vẹn tầng đáy thành một khối hộp phẳng không lồi lõm.', en: 'Complete the entire bottom layer into a clean, flat rectangular slab.' },
            explanation: {
                vi: 'Ước lượng khoảng trống ở khe góc trước-phải (hẹp hay rộng?), chọn viên góc có kích thước tương ứng đặt phía trên khe rồi lặp R U R\' U\' cho đến khi mặt đáy và 2 mặt bên phẳng khít.',
                en: "Eyeball the width/depth of the open front-right corner slot, place the matching block above it, and repeat R U R' U' until all 3 sides sit flush.",
            },
            cases: [
                {
                    id: 'mirror-b2-corner',
                    code: 'Góc tầng 1',
                    name: { vi: 'Chèn góc Mirror tầng 1 (R U R\' U\')', en: "Insert Mirror Corner (R U R' U')" },
                    group: 'mirror-b',
                    groupLabel: { vi: 'Cơ bản', en: 'Beginner' },
                    algorithm: "R U R' U'",
                    maskPreset: 'full',
                },
            ],
        },
        {
            id: 'mirror-s3-middle',
            number: 3,
            title: { vi: 'Bước 3: Ghép 4 cạnh tầng 2 theo độ rộng khe', en: 'Step 3: Solve Middle-Layer Edges by Slot Width' },
            goal: { vi: 'Lấp kín 4 khe cạnh giữa để 2 tầng dưới tạo thành khối chữ nhật hoàn chỉnh.', en: 'Fill all 4 middle slots so the lower two layers form a solid flat block.' },
            explanation: {
                vi: 'Xoay tầng U để 1 cạnh phẳng đều với tâm mặt trước. Kiểm tra xem mặt trên của viên cạnh có khớp chiều rộng khe bên PHẢI hay bên TRÁI rồi chèn bằng công thức tương ứng.',
                en: 'Align a top edge flush with the front center, check whether its thickness fits the right or left middle gap, and insert with the standard edge trigger.',
            },
            cases: [
                {
                    id: 'mirror-b3-right',
                    code: 'Khe Phải',
                    name: { vi: 'Chèn cạnh tầng 2 sang PHẢI', en: 'Insert Middle Edge RIGHT' },
                    group: 'mirror-b',
                    groupLabel: { vi: 'Tầng 2', en: 'Layer 2' },
                    algorithm: "U R U' R' U' F' U F",
                    maskPreset: 'full',
                },
                {
                    id: 'mirror-b3-left',
                    code: 'Khe Trái',
                    name: { vi: 'Chèn cạnh tầng 2 sang TRÁI', en: 'Insert Middle Edge LEFT' },
                    group: 'mirror-b',
                    groupLabel: { vi: 'Tầng 2', en: 'Layer 2' },
                    algorithm: "U' L' U L U F U' F'",
                    maskPreset: 'full',
                },
            ],
        },
        {
            id: 'mirror-s4-flat-cross',
            number: 4,
            title: { vi: 'Bước 4: Làm phẳng dấu cộng tầng trên', en: 'Step 4: Flatten the Top Cross' },
            goal: { vi: 'Đưa cả 4 viên cạnh tầng trên nằm ngang bằng với viên tâm trên cùng.', en: 'Bring all 4 top edges flush with the top center height.' },
            explanation: {
                vi: 'Nhìn từ ngang tầm mắt: cạnh nào phẳng ngang tâm là "đúng mặt vàng", cạnh nào nhô lên hoặc thụt xuống là bị ngược. Đặt vạch phẳng nằm ngang (hoặc chữ L góc 9 giờ) rồi xoay F R U R\' U\' F\'.',
                en: "View at eye level: edges level with the top center count as oriented. Place a flat bar horizontally (or L at top-left) and apply F R U R' U' F'.",
            },
            cases: [
                {
                    id: 'mirror-b4-cross',
                    code: 'Flat Cross',
                    name: { vi: 'Làm phẳng dấu cộng (F R U R\' U\' F\')', en: "Flatten Top Cross (F R U R' U' F')" },
                    group: 'mirror-b',
                    groupLabel: { vi: 'Tầng 3', en: 'Last Layer' },
                    algorithm: "F R U R' U' F'",
                    maskPreset: 'full',
                },
            ],
        },
        {
            id: 'mirror-s5-flat-top',
            number: 5,
            title: { vi: 'Bước 5: Làm phẳng toàn bộ mặt trên (Sune)', en: 'Step 5: Flatten the Entire Top Surface (Sune)' },
            goal: { vi: 'Cả 9 mảnh mặt trên tạo thành 1 mặt phẳng nhẵn duy nhất.', en: 'Level all 9 top blocks into one flat plane.' },
            explanation: {
                vi: 'Tương tự bước OLL góc 3x3: lặp lại Sune R U R\' U R U2 R\' cho đến khi không còn góc nào nhô cao hơn mặt tâm.',
                en: "Repeat Sune (R U R' U R U2 R') until every corner sits completely level with the top center.",
            },
            cases: [
                {
                    id: 'mirror-b5-sune',
                    code: 'Sune',
                    name: { vi: 'Cân phẳng 4 góc mặt trên (Sune)', en: 'Level Top Corners (Sune)' },
                    group: 'mirror-b',
                    groupLabel: { vi: 'Tầng 3', en: 'Last Layer' },
                    algorithm: "R U R' U R U2 R'",
                    maskPreset: 'full',
                },
            ],
        },
        {
            id: 'mirror-s6-align-sides',
            number: 6,
            title: { vi: 'Bước 6: Căn phẳng viền 4 mặt hông về khối lập phương!', en: 'Step 6: Align Side Profiles Back to a Cube!' },
            goal: { vi: 'Đưa các góc và cạnh mặt trên về đúng bề rộng tương ứng để đóng kín khối lập phương.', en: 'Permute top blocks until all 4 side walls sit completely flush.' },
            explanation: {
                vi: 'Tìm 1 mặt bên có 2 góc tầng trên phẳng thẳng hàng với nhau (tương đương "đèn pha"), đặt mặt đó sang TRÁI rồi chạy T-Perm, cuối cùng dùng Ua/Ub-Perm hoàn thiện 3 cạnh!',
                en: 'Find a side where two top corners align flush (equivalent to headlights), hold it on the LEFT, run T-Perm, then cycle remaining edges with Ua/Ub!',
            },
            cases: [
                {
                    id: 'mirror-b6-tperm',
                    code: 'T-Perm',
                    name: { vi: 'Đổi góc lệch hông (T-Perm)', en: 'Fix Side Protrusions (T-Perm)' },
                    group: 'mirror-b',
                    groupLabel: { vi: 'Hoàn thiện', en: 'Finish' },
                    algorithm: "R U R' U' R' F R2 U' R' U' R U R' F'",
                    maskPreset: 'full',
                },
            ],
        },
    ],
    advancedSections: [
        {
            id: 'mirror-adv-oll',
            title: { vi: 'Shape OLL — Làm Phẳng Mặt Trên Trong 1 Nhìn', en: 'Shape OLL — One-Look Top Leveling' },
            subtitle: {
                vi: 'Nhận diện các mẫu lồi/lõm phổ biến nhất trên Mirror Cube để làm phẳng mặt trên thật nhanh.',
                en: 'Read raised/flush height profiles to level the entire top face in one algorithm.',
            },
            cases: MIRROR_SHAPE_OLL,
        },
        {
            id: 'mirror-adv-pll',
            title: { vi: 'Shape PLL — Căn Chỉnh Viền Hông Nhanh', en: 'Shape PLL — Fast Side Alignment' },
            subtitle: {
                vi: 'Các công thức hoán vị dễ xoay nhất khi cầm khối lệch tâm (ưu tiên R, U, M).',
                en: 'The smoothest fingertrick PLLs for asymmetric shapeshifting blocks.',
            },
            cases: MIRROR_SHAPE_PLL,
        },
    ],
};
