import { deriveCubeOllPattern } from './cubePatternDeriver';
import { FULL_OLL_57_CASES, TWO_LOOK_OLL_CASES } from './cube3x3Oll';
import { FULL_PLL_21_CASES } from './cube3x3Pll';
import type { AlgorithmCase, PuzzleGuideConfig } from './types';

const F2L_ESSENTIAL_CASES: readonly AlgorithmCase[] = [
    {
        id: 'f2l-1',
        code: 'F2L 1',
        name: { vi: 'Chèn cặp F2L cơ bản (Mặt phải)', en: 'Basic Right Insertion' },
        group: 'f2l',
        groupLabel: { vi: 'F2L Tiêu Biểu (8)', en: 'Essential F2L (8)' },
        algorithm: "U R U' R'",
        maskPreset: 'f2l',
        orientation: 'yellow-up',
        recognition: {
            vi: 'Góc trắng hướng sang phải, cạnh tương ứng nằm đối diện sẵn sàng ghép thẳng vào khe trước-phải.',
            en: 'White faces right with matching edge ready across U for direct 4-move insert.',
        },
        pattern: {
            kind: 'cube-top',
            size: 3,
            top: ['G', 'G', 'G', 'G', 'Y', 'G', 'G', 'G', 'W'],
            rightEdge: ['.', '.', 'R'],
        },
    },
    {
        id: 'f2l-2',
        code: 'F2L 2',
        name: { vi: 'Chèn cặp F2L cơ bản (Mặt trước)', en: 'Basic Front Insertion' },
        group: 'f2l',
        groupLabel: { vi: 'F2L Tiêu Biểu (8)', en: 'Essential F2L (8)' },
        algorithm: "U' F' U F",
        maskPreset: 'f2l',
        orientation: 'yellow-up',
        recognition: {
            vi: 'Góc trắng hướng ra trước, ghép trực tiếp vào khe bằng mặt F.',
            en: 'White faces front; insert cleanly via front face.',
        },
        pattern: {
            kind: 'cube-top',
            size: 3,
            top: ['G', 'G', 'G', 'G', 'Y', 'G', 'G', 'G', 'W'],
            bottomEdge: ['.', '.', 'E'],
        },
    },
    {
        id: 'f2l-3',
        code: 'F2L 3',
        name: { vi: 'Cặp dính sẵn chèn bằng R U R\'', en: 'Paired Block Insert' },
        group: 'f2l',
        groupLabel: { vi: 'F2L Tiêu Biểu (8)', en: 'Essential F2L (8)' },
        algorithm: "R U R'",
        maskPreset: 'f2l',
        orientation: 'yellow-up',
        recognition: {
            vi: 'Cặp góc + cạnh đã ghép chuẩn trên tầng U, đưa thẳng xuống khe chỉ trong 3 bước.',
            en: 'Pre-paired corner+edge block drops right into the slot in 3 moves.',
        },
        pattern: {
            kind: 'cube-top',
            size: 3,
            top: ['G', 'G', 'G', 'G', 'Y', 'R', 'G', 'G', 'R'],
        },
    },
    {
        id: 'f2l-4',
        code: 'F2L 4',
        name: { vi: 'Mặt trắng góc ngửa lên trên (White Up)', en: 'Corner White Facing Up' },
        group: 'f2l',
        groupLabel: { vi: 'F2L Tiêu Biểu (8)', en: 'Essential F2L (8)' },
        algorithm: "R U2 R' U' R U R'",
        maskPreset: 'f2l',
        orientation: 'yellow-up',
        recognition: {
            vi: 'Mặt trắng của góc đang quay lên mặt U — đưa cạnh khớp tâm rồi xoay R U2 R\' để ghép cặp.',
            en: "Corner's white sticker points straight up; pair with R U2 R' then insert.",
        },
        pattern: {
            kind: 'cube-top',
            size: 3,
            top: ['G', 'G', 'G', 'G', 'Y', 'G', 'G', 'G', 'W'],
        },
    },
    {
        id: 'f2l-5',
        code: 'F2L 5',
        name: { vi: 'Tách cặp dính sai hướng (Split Pair)', en: 'Split Wrongly Connected Pair' },
        group: 'f2l',
        groupLabel: { vi: 'F2L Tiêu Biểu (8)', en: 'Essential F2L (8)' },
        algorithm: "R U' R' U2 R U R'",
        maskPreset: 'f2l',
        orientation: 'yellow-up',
        recognition: {
            vi: 'Góc và cạnh dính liền nhau nhưng lệch màu; hạ góc xuống để tách rồi ghép lại.',
            en: 'Corner & edge touch incorrectly; hide corner to separate and re-pair.',
        },
        pattern: {
            kind: 'cube-top',
            size: 3,
            top: ['G', 'G', 'G', 'G', 'Y', 'E', 'G', 'G', 'R'],
        },
    },
    {
        id: 'f2l-6',
        code: 'F2L 6',
        name: { vi: 'Góc đã ở trong khe nhưng bị lật', en: 'Corner Twisted in Slot' },
        group: 'f2l',
        groupLabel: { vi: 'F2L Tiêu Biểu (8)', en: 'Essential F2L (8)' },
        algorithm: "R U' R' U R U' R'",
        maskPreset: 'f2l',
        orientation: 'yellow-up',
        recognition: {
            vi: 'Góc nằm sẵn ở khe trước-phải nhưng sai chiều trắng, còn cạnh ở tầng trên.',
            en: 'Corner sits twisted in slot while edge rests on U.',
        },
        pattern: {
            kind: 'cube-top',
            size: 3,
            top: ['G', 'G', 'G', 'G', 'Y', 'R', 'G', 'G', 'G'],
        },
    },
    {
        id: 'f2l-7',
        code: 'F2L 7',
        name: { vi: 'Cạnh đã ở trong khe nhưng bị ngược', en: 'Flipped Edge in Slot' },
        group: 'f2l',
        groupLabel: { vi: 'F2L Tiêu Biểu (8)', en: 'Essential F2L (8)' },
        algorithm: "R U' R' U R U2 R' U R U' R'",
        maskPreset: 'f2l',
        orientation: 'yellow-up',
        recognition: {
            vi: 'Góc và cạnh đều nằm đúng khe nhưng viên cạnh bị lật ngược màu.',
            en: 'Both pieces in slot with the edge flipped in place.',
        },
        pattern: {
            kind: 'cube-top',
            size: 3,
            top: ['G', 'G', 'G', 'G', 'Y', 'G', 'G', 'G', 'G'],
        },
    },
    {
        id: 'f2l-8',
        code: 'F2L 8',
        name: { vi: 'Chèn bằng Sledgehammer (Tránh đảo hướng)', en: 'Sledgehammer Insertion' },
        group: 'f2l',
        groupLabel: { vi: 'F2L Tiêu Biểu (8)', en: 'Essential F2L (8)' },
        algorithm: "R' F R F'",
        maskPreset: 'f2l',
        orientation: 'yellow-up',
        recognition: {
            vi: 'Chèn cặp F2L cuối bằng Sledgehammer giúp định hướng thêm cạnh vàng cho OLL đẹp hơn.',
            en: 'Insert the last F2L pair via Sledgehammer to influence top-layer edge orientation.',
        },
        pattern: {
            kind: 'cube-top',
            size: 3,
            top: ['G', 'G', 'G', 'G', 'Y', 'Y', 'G', 'Y', 'G'],
        },
    },
];

export const CUBE_3X3_GUIDE: PuzzleGuideConfig = {
    slug: '3x3',
    puzzleId: 'cube',
    category: 'cubes',
    defaultVariantId: '3',
    title: { vi: 'Rubik 3x3 Cổ Điển', en: "Classic 3x3 Rubik's Cube" },
    tagline: {
        vi: 'Trọn bộ 7 bước Layer-by-Layer cho người mới đến hệ thống CFOP đầy đủ (F2L, 57 OLL, 21 PLL).',
        en: 'Complete 7-step Layer-by-Layer beginner flow plus full CFOP (F2L, 57 OLL, 21 PLL).',
    },
    difficulty: 'beginner',
    stats: { pieces: '26', turnAngle: '90°', methodsCount: 'LBL · Full CFOP' },
    hubPattern: deriveCubeOllPattern("L' R U R' U' L R' F R F'", 3),
    overview: {
        intro: {
            vi: 'Rubik 3x3x3 là khối xoay kinh điển do Ernő Rubik phát minh năm 1974 với hơn 43 tỷ tỷ trạng thái có thể xảy ra. Dù số trạng thái khổng lồ, mọi vị trí đều giải gọn gàng theo từng tầng.',
            en: "Invented by Ernő Rubik in 1974, the 3x3x3 cube has over 43 quintillion permutations. Despite that staggering number, any scramble solves cleanly layer by layer.",
        },
        structure: {
            vi: 'Gồm 6 viên tâm cố định xác định màu mỗi mặt, 12 viên cạnh (2 màu) và 8 viên góc (3 màu). Tâm không bao giờ đổi chỗ cho nhau.',
            en: 'Built from 6 fixed center caps defining each face color, 12 two-color edges, and 8 three-color corners.',
        },
        keyFacts: [
            {
                vi: 'Quy ước màu chuẩn WCA: Trắng đối Vàng, Xanh lá đối Xanh dương, Đỏ đối Cam.',
                en: 'Standard WCA opposite pairs: White↔Yellow, Green↔Blue, Red↔Orange.',
            },
            {
                vi: 'Lộ trình khuyến nghị: 7 bước cơ bản (dưới 2 phút) → 2-Look OLL/PLL (dưới 45 giây) → F2L + Full PLL 21 + Full OLL 57 (dưới 15 giây).',
                en: 'Recommended roadmap: 7-Step LBL (sub-2m) → 2-Look OLL/PLL (sub-45s) → F2L + Full 21 PLL + Full 57 OLL (sub-15s).',
            },
        ],
    },
    notationIntro: {
        vi: 'Ký hiệu WCA đặt tên theo 6 mặt nhìn từ người cầm khối. Chữ đơn xoay 90° chiều kim đồng hồ, dấu phẩy (\') xoay ngược chiều, số 2 xoay 180°.',
        en: "WCA notation names each face from the solver's view. A bare letter turns 90° clockwise, prime (') turns counter-clockwise, and 2 turns 180°.",
    },
    notationItems: [
        { symbol: 'R', title: { vi: 'Mặt Phải (Right)', en: 'Right Face' }, desc: { vi: 'Xoay mặt phải 90° theo chiều kim đồng hồ (đẩy lên).', en: 'Turn right face 90° clockwise.' }, demoAlg: 'R' },
        { symbol: "R'", title: { vi: 'Phải Ngược', en: 'Right Prime' }, desc: { vi: 'Xoay mặt phải 90° ngược chiều kim đồng hồ (kéo xuống).', en: 'Turn right face 90° counter-clockwise.' }, demoAlg: "R'" },
        { symbol: 'U', title: { vi: 'Mặt Trên (Up)', en: 'Up Face' }, desc: { vi: 'Xoay tầng trên 90° CW (từ phải sang trái).', en: 'Turn top layer 90° clockwise.' }, demoAlg: 'U' },
        { symbol: "U'", title: { vi: 'Trên Ngược', en: 'Up Prime' }, desc: { vi: 'Xoay tầng trên 90° CCW (từ trái sang phải).', en: 'Turn top layer 90° counter-clockwise.' }, demoAlg: "U'" },
        { symbol: 'L', title: { vi: 'Mặt Trái (Left)', en: 'Left Face' }, desc: { vi: 'Xoay mặt trái 90° CW (kéo xuống).', en: 'Turn left face 90° clockwise.' }, demoAlg: 'L' },
        { symbol: 'F', title: { vi: 'Mặt Trước (Front)', en: 'Front Face' }, desc: { vi: 'Xoay mặt trước 90° CW.', en: 'Turn front face 90° clockwise.' }, demoAlg: 'F' },
        { symbol: 'D', title: { vi: 'Mặt Dưới (Down)', en: 'Down Face' }, desc: { vi: 'Xoay tầng đáy 90° CW nhìn từ dưới lên.', en: 'Turn bottom layer 90° clockwise.' }, demoAlg: 'D' },
        { symbol: 'B', title: { vi: 'Mặt Sau (Back)', en: 'Back Face' }, desc: { vi: 'Xoay mặt sau 90° CW nhìn từ phía sau.', en: 'Turn back face 90° clockwise.' }, demoAlg: 'B' },
        { symbol: 'M', title: { vi: 'Tầng Giữa (Middle)', en: 'Middle Slice (M)' }, desc: { vi: 'Xoay tầng giữa nằm giữa L và R cùng chiều với L.', en: 'Turn slice between L and R following L.' }, demoAlg: 'M' },
        { symbol: 'Rw', title: { vi: 'Tầng Rộng Phải (r)', en: 'Wide Right (r/Rw)' }, desc: { vi: 'Xoay đồng thời mặt R và tầng giữa M.', en: 'Turn right face and middle slice together.' }, demoAlg: 'Rw' },
        { symbol: 'f', title: { vi: 'Tầng Rộng Trước (Fw)', en: 'Wide Front (f/Fw)' }, desc: { vi: 'Xoay đồng thời mặt F và tầng S (rất hay gặp trong OLL).', en: 'Turn front two layers together (common in OLL).' }, demoAlg: 'f' },
        { symbol: 'x', title: { vi: 'Xoay Cả Khối (x)', en: 'Whole Cube Rotation (x)' }, desc: { vi: 'Xoay toàn bộ khối Rubik quanh trục X theo chiều R.', en: 'Rotate entire cube along X following R.' }, demoAlg: 'x' },
    ],
    beginnerTitle: {
        vi: 'Hướng Dẫn Giải 3x3 Cơ Bản (7 Bước Layer-by-Layer)',
        en: "3x3 Beginner's Guide (7-Step Layer-by-Layer)",
    },
    beginnerIntro: {
        vi: 'Lộ trình 7 bước kinh điển giống Ruwix giúp người mới giải trọn vẹn khối 3x3 mà chỉ cần nhớ vài tổ hợp rất ngắn. Đặt mặt Trắng ở đáy (D) và Vàng ở đỉnh (U).',
        en: 'The classic 7-step beginner roadmap. Hold White on the bottom (D) and Yellow on top (U), and follow each interactive 3D step.',
    },
    beginnerSteps: [
        {
            id: '3x3-step-1-cross',
            number: 1,
            title: { vi: 'Bước 1: Tạo chữ thập trắng ở đáy (White Cross)', en: 'Step 1: Build the White Cross' },
            goal: {
                vi: 'Đưa 4 viên cạnh trắng xuống mặt đáy (D) sao cho màu bên hông khớp đúng 4 tâm xung quanh.',
                en: 'Place all 4 white edges on the bottom face matching all 4 side centers.',
            },
            explanation: {
                vi: 'Cách dễ nhất cho người mới: đưa 4 cạnh trắng lên quanh tâm Vàng tạo hình "Hoa Cúc" (Daisy), xoay tầng U cho màu cạnh khớp tâm bên hông rồi xoay 180° (F2) đưa xuống đáy. Nếu 1 cạnh bị lật ngược ở mặt trước, dùng công thức lật cạnh dưới đây.',
                en: 'Start by surrounding the Yellow center with 4 white edges ("Daisy"), align each side color with its center, and turn F2 down. If a front white edge is flipped, fix it with the 4-move flip below.',
            },
            tips: [
                {
                    vi: 'Luôn kiểm tra màu hông của cạnh trắng có trùng với tâm Xanh/Đỏ/Cam/Xanh dương không.',
                    en: 'Always verify every white edge matches its adjacent side center color.',
                },
            ],
            cases: [
                {
                    id: '3x3-b1-flip-edge',
                    code: 'Lật cạnh',
                    name: { vi: 'Lật viên cạnh trắng bị ngược', en: 'Flip Inverted Cross Edge' },
                    group: 'b1',
                    groupLabel: { vi: 'Cross', en: 'Cross' },
                    algorithm: "F' U L' U'",
                    maskPreset: 'cross',
                    orientation: 'yellow-up',
                },
            ],
        },
        {
            id: '3x3-step-2-corners',
            number: 2,
            title: { vi: 'Bước 2: Giải 4 góc tầng 1 (First Layer Corners)', en: 'Step 2: Solve First-Layer Corners' },
            goal: {
                vi: 'Hoàn thiện trọn vẹn mặt Trắng ở đáy cùng dải màu tầng 1 khớp 4 mặt bên.',
                en: 'Complete the entire white bottom face and matching first-layer side ring.',
            },
            explanation: {
                vi: 'Tìm viên góc có màu trắng ở tầng trên (U), xoay tầng U để đưa nó nằm ngay phía trên khe đích (góc trước-phải). Lặp lại tổ hợp 4 bước R U R\' U\' (từ 1 đến 5 lần) cho tới khi viên góc khớp hoàn toàn.',
                en: "Place a white corner directly above its target front-right slot on U, then repeat R U R' U' until the white sticker faces down and side colors match.",
            },
            tips: [
                {
                    vi: 'Nếu góc trắng hướng sang trái, bạn có thể dùng phiên bản tay trái L\' U\' L U cho nhanh hơn.',
                    en: "Use the left-hand mirror L' U' L U when inserting into the front-left slot.",
                },
            ],
            cases: [
                {
                    id: '3x3-b2-right-corner',
                    code: 'Tay phải',
                    name: { vi: 'Chèn góc tầng 1 (R U R\' U\')', en: "Right Corner Trigger (R U R' U')" },
                    group: 'b2',
                    groupLabel: { vi: 'Tầng 1', en: 'Layer 1' },
                    algorithm: "R U R' U'",
                    maskPreset: 'f2l',
                    orientation: 'yellow-up',
                },
            ],
        },
        {
            id: '3x3-step-3-f2l',
            number: 3,
            title: { vi: 'Bước 3: Giải 4 cạnh tầng 2 (Second Layer Edges)', en: 'Step 3: Solve Second-Layer Edges' },
            goal: {
                vi: 'Đưa 4 viên cạnh không có màu vàng vào đúng 4 vị trí giữa của tầng 2.',
                en: 'Insert the 4 non-yellow edges into the middle layer.',
            },
            explanation: {
                vi: 'Xoay tầng U để màu mặt trước của viên cạnh khớp tâm tạo hình chữ T ngược. Xem màu mặt trên của cạnh cần đi sang PHẢI hay sang TRÁI rồi áp dụng 1 trong 2 công thức đối xứng dưới đây.',
                en: 'Match the front sticker of a top non-yellow edge to its center, then insert it either to the RIGHT or LEFT middle slot using the two mirror algorithms below.',
            },
            cases: [
                {
                    id: '3x3-b3-right-edge',
                    code: 'Sang Phải',
                    name: { vi: 'Đưa cạnh tầng 2 sang PHẢI', en: 'Insert Middle Edge to RIGHT' },
                    group: 'b3',
                    groupLabel: { vi: 'Tầng 2', en: 'Layer 2' },
                    algorithm: "U R U' R' U' F' U F",
                    maskPreset: 'f2l',
                    orientation: 'yellow-up',
                },
                {
                    id: '3x3-b3-left-edge',
                    code: 'Sang Trái',
                    name: { vi: 'Đưa cạnh tầng 2 sang TRÁI', en: 'Insert Middle Edge to LEFT' },
                    group: 'b3',
                    groupLabel: { vi: 'Tầng 2', en: 'Layer 2' },
                    algorithm: "U' L' U L U F U' F'",
                    maskPreset: 'f2l',
                    orientation: 'yellow-up',
                },
            ],
        },
        {
            id: '3x3-step-4-yellow-cross',
            number: 4,
            title: { vi: 'Bước 4: Tạo chữ thập vàng (Yellow Cross)', en: 'Step 4: Form the Yellow Cross' },
            goal: {
                vi: 'Lật 4 viên cạnh tầng trên để tạo dấu cộng vàng ở mặt U (chưa cần đúng màu hông).',
                en: 'Orient the 4 top edges to form a yellow cross on U.',
            },
            explanation: {
                vi: 'Chỉ quan tâm dấu chấm, chữ L (đặt ở góc 9 giờ — trên-trái) hoặc vạch ngang (đặt nằm ngang). Lặp lại công thức 6 bước F R U R\' U\' F\' theo chuỗi: Chấm → Chữ L → Vạch ngang → Dấu cộng.',
                en: "Hold an L-shape at top-left (9 o'clock) or a horizontal line, and apply F R U R' U' F' until the yellow cross appears.",
            },
            cases: [
                {
                    id: '3x3-b4-cross',
                    code: 'Cross',
                    name: { vi: 'F R U R\' U\' F\' (Vạch ngang → Dấu cộng)', en: "Yellow Cross (F R U R' U' F')" },
                    group: 'b4',
                    groupLabel: { vi: 'Tầng 3', en: 'Last Layer' },
                    algorithm: "F R U R' U' F'",
                    maskPreset: 'oll',
                    orientation: 'yellow-up',
                    showBackHints: true,
                },
            ],
        },
        {
            id: '3x3-step-5-align-edges',
            number: 5,
            title: { vi: 'Bước 5: Căn đúng màu 4 cạnh vàng', en: 'Step 5: Align Yellow Cross Edges' },
            goal: {
                vi: 'Đưa cả 4 viên cạnh chữ thập vàng về đúng màu 4 mặt bên.',
                en: 'Match all 4 top-layer edge side colors with their side centers.',
            },
            explanation: {
                vi: 'Xoay tầng U để có ít nhất 2 cạnh trùng màu tâm. Đặt 2 cạnh đã đúng ở mặt SAU và mặt PHẢI (hoặc nếu đối diện nhau thì chạy 1 lần rồi xoay lại), sau đó thực hiện công thức Sune + U.',
                en: 'Rotate U until two edges match their side centers; hold them at Back and Right, then execute Sune + U to swap Front & Left edges.',
            },
            cases: [
                {
                    id: '3x3-b5-sune-edges',
                    code: 'Swap Edges',
                    name: { vi: 'Đổi 2 cạnh kề trước & trái (Sune + U)', en: 'Swap Front & Left Edges' },
                    group: 'b5',
                    groupLabel: { vi: 'Cạnh U', en: 'U Edges' },
                    algorithm: "R U R' U R U2 R' U",
                    maskPreset: 'pll',
                    orientation: 'yellow-up',
                    showBackHints: true,
                },
            ],
        },
        {
            id: '3x3-step-6-position-corners',
            number: 6,
            title: { vi: 'Bước 6: Đưa 4 góc vàng về đúng vị trí (Niklas)', en: 'Step 6: Position Yellow Corners (Niklas)' },
            goal: {
                vi: 'Mỗi góc vàng nằm đúng vị trí giữa 3 màu tâm của nó (chưa cần mặt vàng hướng lên).',
                en: 'Cycle corners until all 4 sit in their correct home positions.',
            },
            explanation: {
                vi: 'Tìm 1 viên góc đã nằm đúng vị trí (dù bị xoay hướng), giữ nó ở góc TRƯỚC-PHẢI rồi thực hiện công thức Niklas U R U\' L\' U R\' U\' L để xoay vòng 3 góc còn lại.',
                en: "Hold one correctly positioned corner at front-right and run Niklas (U R U' L' U R' U' L) until all 4 corners sit in place.",
            },
            cases: [
                {
                    id: '3x3-b6-niklas',
                    code: 'Niklas',
                    name: { vi: 'Xoay vòng 3 góc vàng (U R U\' L\' U R\' U\' L)', en: "3-Corner Cycle (U R U' L' U R' U' L)" },
                    group: 'b6',
                    groupLabel: { vi: 'Góc U', en: 'U Corners' },
                    algorithm: "U R U' L' U R' U' L",
                    maskPreset: 'pll',
                    orientation: 'yellow-up',
                    showBackHints: true,
                },
            ],
        },
        {
            id: '3x3-step-7-orient-corners',
            number: 7,
            title: { vi: 'Bước 7: Lật góc vàng hoàn thiện khối Rubik!', en: 'Step 7: Twist Final Yellow Corners!' },
            goal: {
                vi: 'Lật từng góc vàng ở vị trí trước-phải cho tới khi hoàn thành 6 mặt.',
                en: 'Orient each remaining yellow corner to finish the entire cube!',
            },
            explanation: {
                vi: 'QUAN TRỌNG: Giữ nguyên vị trí cả khối Rubik! Lặp lại R\' D\' R D (2 hoặc 4 lần) cho đến khi góc trước-phải quay mặt vàng lên trên. Sau đó CHỈ xoay tầng U để đưa góc lỗi tiếp theo vào trước-phải rồi lặp lại R\' D\' R D. Tầng dưới nhìn rối tạm thời nhưng sẽ tự hồi phục hoàn hảo ở góc cuối!',
                en: "CRITICAL: Do NOT rotate the whole cube! Repeat R' D' R D until the front-right corner turns yellow up, then turn ONLY U to bring the next unoriented corner to front-right and repeat. The bottom restores automatically on the final corner!",
            },
            tips: [
                {
                    vi: 'Nhớ hoàn tất đủ 4 nhịp R\' D\' R D (đừng quên bước D cuối cùng trước khi xoay U!).',
                    en: "Always finish the final D turn of R' D' R D before turning U to the next corner.",
                },
            ],
            cases: [
                {
                    id: '3x3-b7-twist-corners',
                    code: 'Final',
                    name: { vi: 'Lật 2 góc cuối bằng R\' D\' R D', en: "Orient 2 Final Corners (R' D' R D)" },
                    group: 'b7',
                    groupLabel: { vi: 'Hoàn thiện', en: 'Finish' },
                    algorithm: "R' D' R D R' D' R D U R' D' R D R' D' R D R' D' R D R' D' R D U'",
                    maskPreset: 'oll',
                    orientation: 'yellow-up',
                    showBackHints: true,
                },
            ],
        },
    ],
    advancedSections: [
        {
            id: '3x3-f2l',
            title: { vi: 'F2L — Ghép cặp 2 tầng đầu (8 mẫu nền tảng)', en: 'F2L — First Two Layers (8 Essentials)' },
            subtitle: {
                vi: 'Giải đồng thời góc tầng 1 và cạnh tầng 2 — yếu tố giúp giảm thời gian mạnh nhất trong CFOP.',
                en: 'Solve first-layer corners and middle edges simultaneously — the biggest speed boost in CFOP.',
            },
            cases: F2L_ESSENTIAL_CASES,
        },
        {
            id: '3x3-2look-oll',
            title: { vi: '2-Look OLL (10 công thức khởi đầu CFOP)', en: '2-Look OLL (10 Essential Cases)' },
            subtitle: {
                vi: 'Chỉ cần học 10 công thức (3 tạo chữ thập + 7 lật góc) để định hướng mặt vàng trong tối đa 2 bước.',
                en: 'Learn just 10 cases (3 edge orientations + 7 cross corner cases) to finish OLL in 2 looks.',
            },
            cases: TWO_LOOK_OLL_CASES,
        },
        {
            id: '3x3-full-oll',
            title: { vi: 'Full OLL — Trọn bộ 57 công thức (OLL 1 → 57)', en: 'Full OLL — All 57 Algorithms (OLL 1–57)' },
            subtitle: {
                vi: 'Định hướng toàn bộ mặt vàng chỉ trong 1 lần nhìn. Sơ đồ 2D và mô phỏng 3D khớp toán học 100%.',
                en: 'Orient the entire yellow face in one look. All 57 2D patterns and 3D demos are mathematically verified.',
            },
            cases: FULL_OLL_57_CASES,
        },
        {
            id: '3x3-full-pll',
            title: { vi: 'Full PLL — Trọn bộ 21 công thức', en: 'Full PLL — All 21 Algorithms' },
            subtitle: {
                vi: 'Hoán vị toàn bộ cạnh và góc tầng cuối trong 1 công thức duy nhất để về đích.',
                en: 'Permute all last-layer corners and edges in a single look to complete the solve.',
            },
            cases: FULL_PLL_21_CASES,
        },
    ],
};
