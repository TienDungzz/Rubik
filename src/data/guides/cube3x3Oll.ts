import { deriveCubeOllPattern } from './cubePatternDeriver';
import type { AlgorithmCase, LocalizedText } from './types';

interface RawOllEntry {
    num: number;
    name: LocalizedText;
    group: string;
    groupLabel: LocalizedText;
    algorithm: string;
    recognition: LocalizedText;
    isTwoLook?: boolean;
}

const GROUPS = {
    dot: { vi: 'Nhóm Dot (0 cạnh)', en: 'Dot Shapes' },
    cross: { vi: 'Nhóm Cross / 2-Look', en: 'Cross / 2-Look OCLL' },
    edges: { vi: 'Chỉ lật cạnh (Edges)', en: 'All Corners Oriented' },
    square: { vi: 'Nhóm Hình Vuông', en: 'Square Shapes' },
    lightning: { vi: 'Nhóm Tia Sét', en: 'Lightning Shapes' },
    fish: { vi: 'Nhóm Con Cá', en: 'Fish Shapes' },
    knight: { vi: 'Nhóm Quân Mã', en: 'Knight Move Shapes' },
    awkward: { vi: 'Nhóm Awkward', en: 'Awkward Shapes' },
    t: { vi: 'Nhóm Chữ T', en: 'T-Shapes' },
    c: { vi: 'Nhóm Chữ C', en: 'C-Shapes' },
    w: { vi: 'Nhóm Chữ W', en: 'W-Shapes' },
    p: { vi: 'Nhóm Chữ P', en: 'P-Shapes' },
    l: { vi: 'Nhóm Chữ L nhỏ', en: 'Small L-Shapes' },
    line: { vi: 'Nhóm Vạch Thẳng (I)', en: 'Line / I-Shapes' },
} as const;

const RAW_OLL_57: readonly RawOllEntry[] = [
    // --- DOT SHAPES (8) ---
    {
        num: 1,
        name: { vi: 'Runway (Chấm đối xứng)', en: 'Runway' },
        group: 'oll-dot',
        groupLabel: GROUPS.dot,
        algorithm: "R U2 R2 F R F' U2 R' F R F'",
        recognition: {
            vi: 'Chỉ tâm vàng sáng; 2 thanh 3 màu vàng ở mặt trái và mặt phải.',
            en: 'Dot center with full 3-sticker yellow bars on both left and right.',
        },
    },
    {
        num: 2,
        name: { vi: 'Zamboni', en: 'Zamboni' },
        group: 'oll-dot',
        groupLabel: GROUPS.dot,
        algorithm: "F R U R' U' F' f R U R' U' f'",
        recognition: {
            vi: 'Tâm vàng đơn lẻ, 1 thanh 3 màu bên trái và 2 góc vàng ở trước/sau.',
            en: 'Dot center with a 3-bar on the left and front/back headlights.',
        },
        isTwoLook: true,
    },
    {
        num: 3,
        name: { vi: 'Anti-Nazi / Chấm 1 góc trước-phải', en: 'Anti-Mouse (Dot + 1 Corner)' },
        group: 'oll-dot',
        groupLabel: GROUPS.dot,
        algorithm: "f R U R' U' f' U' F R U R' U' F'",
        recognition: {
            vi: 'Tâm vàng + 1 góc vàng ở góc sau-trái (nhìn hướng đèn đơn bên phải).',
            en: 'Dot center plus one oriented corner with matching side edge.',
        },
    },
    {
        num: 4,
        name: { vi: 'Chấm 1 góc đối gương', en: 'Mouse (Mirrored Dot + 1 Corner)' },
        group: 'oll-dot',
        groupLabel: GROUPS.dot,
        algorithm: "f R U R' U' f' U F R U R' U' F'",
        recognition: {
            vi: 'Đối xứng gương của OLL 3 — 1 góc đã vàng nằm đối diện bên còn lại.',
            en: 'Mirror of OLL 3 with one oriented corner on the opposite side.',
        },
    },
    {
        num: 17,
        name: { vi: 'Slash / Dấu gạch chéo', en: 'Slash (Diagonal Corners)' },
        group: 'oll-dot',
        groupLabel: GROUPS.dot,
        algorithm: "R U R' U R' F R F' U2 R' F R F'",
        recognition: {
            vi: 'Tâm vàng nối chéo với 2 góc vàng đối diện tạo thành đường chéo 3 ô.',
            en: 'Center and two opposite corners form a 3-sticker diagonal slash.',
        },
    },
    {
        num: 18,
        name: { vi: 'Crown (Vương miện)', en: 'Crown' },
        group: 'oll-dot',
        groupLabel: GROUPS.dot,
        algorithm: "r U R' U R U2 r2 U' R U' R' U2 r",
        recognition: {
            vi: 'Tâm + 2 góc liền kề phía sau tạo hình vương miện, đèn pha mặt trước.',
            en: 'Center plus two back corners oriented with front headlights.',
        },
    },
    {
        num: 19,
        name: { vi: 'Bunny (Tai thỏ)', en: 'Bunny' },
        group: 'oll-dot',
        groupLabel: GROUPS.dot,
        algorithm: "r' R U R U R' U' r R2 F R F'",
        recognition: {
            vi: 'Tâm + 2 góc sau vàng, 2 góc trước hướng sang hai bên trái/phải.',
            en: 'Center plus two back corners oriented; front corners face outward.',
        },
    },
    {
        num: 20,
        name: { vi: 'X-Shape (Chữ X)', en: 'X-Shape (Checkers)' },
        group: 'oll-dot',
        groupLabel: GROUPS.dot,
        algorithm: "r U R' U' M2 U R U' R' U' M'",
        recognition: {
            vi: 'Tâm + cả 4 góc đều vàng tạo hình chữ X hoàn hảo, 4 cạnh đều lật.',
            en: 'Center and all 4 corners yellow forming a clean X; all 4 edges flipped.',
        },
    },

    // --- SQUARE SHAPES (2) ---
    {
        num: 5,
        name: { vi: 'Right Back Wide Sune (Ô vuông 2x2)', en: 'Right Square' },
        group: 'oll-square',
        groupLabel: GROUPS.square,
        algorithm: "r' U2 R U R' U r",
        recognition: {
            vi: 'Khối vuông vàng 2x2 ở góc sau-trái, dễ nhận diện và siêu nhanh.',
            en: '2x2 yellow square block in the back-left corner.',
        },
    },
    {
        num: 6,
        name: { vi: 'Right Front Wide Antisune (Ô vuông gương)', en: 'Left Square' },
        group: 'oll-square',
        groupLabel: GROUPS.square,
        algorithm: "r U2 R' U' R U' r'",
        recognition: {
            vi: 'Khối vuông vàng 2x2 ở góc trước-trái (đối xứng OLL 5).',
            en: '2x2 yellow square block in the front-left corner (mirror of OLL 5).',
        },
    },

    // --- LIGHTNING SHAPES (6) ---
    {
        num: 7,
        name: { vi: 'Wide Sune (Tia sét nhỏ)', en: 'Wide Sune (Small Lightning)' },
        group: 'oll-lightning',
        groupLabel: GROUPS.lightning,
        algorithm: "r U R' U R U2 r'",
        recognition: {
            vi: 'Hình tia sét nhỏ dạng Wide Sune — công thức gần hệt Sune nhưng dùng r.',
            en: 'Small lightning bolt solved with wide-R Sune.',
        },
    },
    {
        num: 8,
        name: { vi: 'Left Wide Sune (Tia sét nhỏ gương)', en: 'Left Wide Sune' },
        group: 'oll-lightning',
        groupLabel: GROUPS.lightning,
        algorithm: "l' U' L U' L' U2 l",
        recognition: {
            vi: 'Đối xứng gương của OLL 7 — giải bằng Wide Sune tay trái.',
            en: 'Mirror of OLL 7 solved with left wide Sune.',
        },
    },
    {
        num: 11,
        name: { vi: 'Downstairs (Tia sét bậc thang)', en: 'Downstairs' },
        group: 'oll-lightning',
        groupLabel: GROUPS.lightning,
        algorithm: "r' R2 U R' U R U2 R' U M'",
        recognition: {
            vi: 'Tia sét 4 ô lệch phải kèm khối 2 màu vàng bên hông.',
            en: 'Stepped lightning bolt with side pair.',
        },
    },
    {
        num: 12,
        name: { vi: 'Upstairs (Tia sét bậc thang gương)', en: 'Upstairs' },
        group: 'oll-lightning',
        groupLabel: GROUPS.lightning,
        algorithm: "M' R' U' R U' R' U2 R U' M",
        recognition: {
            vi: 'Đối xứng gương của OLL 11.',
            en: 'Mirror of OLL 11.',
        },
    },
    {
        num: 39,
        name: { vi: 'Fung / Tia sét lớn phải', en: 'Big Lightning (Right)' },
        group: 'oll-lightning',
        groupLabel: GROUPS.lightning,
        algorithm: "L F' L' U' L U F U' L'",
        recognition: {
            vi: 'Tia sét lớn đối xứng tâm gồm 5 ô vàng zích-zắc.',
            en: '5-sticker big lightning bolt across the top.',
        },
    },
    {
        num: 40,
        name: { vi: 'Anti-Fung / Tia sét lớn trái', en: 'Big Lightning (Left)' },
        group: 'oll-lightning',
        groupLabel: GROUPS.lightning,
        algorithm: "R' F R U R' U' F' U R",
        recognition: {
            vi: 'Đối xứng gương của OLL 39 — giải rất thuận tay phải.',
            en: 'Mirror of OLL 39 — very fingertrick-friendly on right hand.',
        },
    },

    // --- FISH SHAPES (4) ---
    {
        num: 9,
        name: { vi: 'Kite (Cánh diều / Cá nhỏ)', en: 'Kite' },
        group: 'oll-fish',
        groupLabel: GROUPS.fish,
        algorithm: "R U R' U' R' F R2 U R' U' F'",
        recognition: {
            vi: 'Hình con cá 4 ô với 2 góc vàng dính vào 2 cạnh vuông góc.',
            en: 'Fish shape with opposite corner head.',
        },
    },
    {
        num: 10,
        name: { vi: 'Anti-Kite (Cá nhỏ gương)', en: 'Anti-Kite' },
        group: 'oll-fish',
        groupLabel: GROUPS.fish,
        algorithm: "R U R' U R' F R F' R U2 R'",
        recognition: {
            vi: 'Đối xứng gương của OLL 9.',
            en: 'Mirror of OLL 9.',
        },
    },
    {
        num: 35,
        name: { vi: 'Fish Salad (Cá lớn)', en: 'Fish Salad' },
        group: 'oll-fish',
        groupLabel: GROUPS.fish,
        algorithm: "R U2 R2 F R F' R U2 R'",
        recognition: {
            vi: 'Khối 2x2 gắn chéo thêm 1 góc vàng thành hình con cá có vây.',
            en: '2x2 block connected diagonally to a single corner.',
        },
    },
    {
        num: 37,
        name: { vi: 'Mounted Fish (Cá gắn chéo)', en: 'Mounted Fish' },
        group: 'oll-fish',
        groupLabel: GROUPS.fish,
        algorithm: "F R' F' R U R U' R'",
        recognition: {
            vi: 'Một trong những OLL ngắn nhất (8 bước): Sledgehammer ngược + R U R\' U\'.',
            en: 'Ultra-short 8-move OLL: F R\' F\' R U R U\' R\'.',
        },
    },

    // --- KNIGHT MOVE SHAPES (4) ---
    {
        num: 13,
        name: { vi: 'Gun / Quân mã 1', en: 'Gun (Knight 1)' },
        group: 'oll-knight',
        groupLabel: GROUPS.knight,
        algorithm: "F U R U' R2 F' R U R U' R'",
        recognition: {
            vi: 'Hàng ngang 3 ô + 1 góc lệch kiểu chữ L quân mã.',
            en: '3-sticker bar plus knight-offset corner with a front 3-bar.',
        },
    },
    {
        num: 14,
        name: { vi: 'Anti-Gun / Quân mã 2', en: 'Anti-Gun (Knight 2)' },
        group: 'oll-knight',
        groupLabel: GROUPS.knight,
        algorithm: "R' F R U R' F' R F U' F'",
        recognition: {
            vi: 'Đối xứng gương của OLL 13.',
            en: 'Mirror of OLL 13.',
        },
    },
    {
        num: 15,
        name: { vi: 'Squeegee / Quân mã 3', en: 'Squeegee (Knight 3)' },
        group: 'oll-knight',
        groupLabel: GROUPS.knight,
        algorithm: "l' U' l L' U' L U l' U l",
        recognition: {
            vi: 'Hình quân mã kèm cặp sticker vàng đơn lẻ mặt trước.',
            en: 'Knight shape without the 3-sticker bar.',
        },
    },
    {
        num: 16,
        name: { vi: 'Anti-Squeegee / Quân mã 4', en: 'Anti-Squeegee (Knight 4)' },
        group: 'oll-knight',
        groupLabel: GROUPS.knight,
        algorithm: "r U r' R U R' U' r U' r'",
        recognition: {
            vi: 'Đối xứng gương của OLL 15, giải cực mượt bằng tay phải.',
            en: 'Mirror of OLL 15 with smooth right-hand wide triggers.',
        },
    },

    // --- CROSS / 2-LOOK OCLL SHAPES (7) ---
    {
        num: 21,
        name: { vi: 'H (Cross đối xứng 2 đèn pha)', en: 'H (Double Headlights)' },
        group: 'oll-cross',
        groupLabel: GROUPS.cross,
        algorithm: "R U2 R' U' R U R' U' R U' R'",
        recognition: {
            vi: 'Chữ thập vàng + 2 cặp đèn pha vàng ở mặt trước và mặt sau.',
            en: 'Yellow cross with headlights on both front and back faces.',
        },
        isTwoLook: true,
    },
    {
        num: 22,
        name: { vi: 'Pi (Cross 1 đèn pha + 2 lệch)', en: 'Pi (Bruno)' },
        group: 'oll-cross',
        groupLabel: GROUPS.cross,
        algorithm: "R U2 R2 U' R2 U' R2 U2 R",
        recognition: {
            vi: 'Chữ thập vàng, 1 cặp đèn pha bên trái và 2 góc phải quay ra trước/sau.',
            en: 'Yellow cross with left headlights and right corners facing front/back.',
        },
        isTwoLook: true,
    },
    {
        num: 23,
        name: { vi: 'Headlights (U / Đèn pha)', en: 'Headlights (U-Case)' },
        group: 'oll-cross',
        groupLabel: GROUPS.cross,
        algorithm: "R2 D' R U2 R' D R U2 R",
        recognition: {
            vi: 'Chữ thập + 2 góc sau đã vàng, 2 góc trước tạo cặp đèn pha nhìn thẳng bạn.',
            en: '2 back corners oriented, 2 front corners forming headlights facing you.',
        },
        isTwoLook: true,
    },
    {
        num: 24,
        name: { vi: 'Chameleon (T / Tắc kè)', en: 'Chameleon (T-Case)' },
        group: 'oll-cross',
        groupLabel: GROUPS.cross,
        algorithm: "r U R' U' r' F R F'",
        recognition: {
            vi: 'Chữ thập + 2 góc bên phải đã vàng, 2 góc trái hướng ngược nhau trước/sau.',
            en: 'Right 2 corners oriented; left corners point forward and backward.',
        },
        isTwoLook: true,
    },
    {
        num: 25,
        name: { vi: 'Bowtie (L / Nơ bướm)', en: 'Bowtie (L-Case)' },
        group: 'oll-cross',
        groupLabel: GROUPS.cross,
        algorithm: "F' r U R' U' r' F R",
        recognition: {
            vi: 'Chữ thập + 2 góc đối chéo nhau đã vàng tạo hình chiếc nơ.',
            en: 'Cross plus two diagonally opposite oriented corners.',
        },
        isTwoLook: true,
    },
    {
        num: 26,
        name: { vi: 'Antisune', en: 'Antisune' },
        group: 'oll-cross',
        groupLabel: GROUPS.cross,
        algorithm: "R U2 R' U' R U' R'",
        recognition: {
            vi: 'Chữ thập + 1 góc vàng; công thức ngược lại của Sune.',
            en: 'Cross plus one corner — exact inverse of Sune.',
        },
        isTwoLook: true,
    },
    {
        num: 27,
        name: { vi: 'Sune', en: 'Sune' },
        group: 'oll-cross',
        groupLabel: GROUPS.cross,
        algorithm: "R U R' U R U2 R'",
        recognition: {
            vi: 'Chữ thập + 1 góc trước-trái vàng, góc trước-phải có màu vàng quay ra trước.',
            en: 'Cross + front-left corner yellow with front-right yellow sticker facing you.',
        },
        isTwoLook: true,
    },

    // --- EDGES ONLY / ALL CORNERS ORIENTED (2) ---
    {
        num: 28,
        name: { vi: 'Stealth (2 cạnh kề lật)', en: 'Stealth (Adjacent Edges)' },
        group: 'oll-edges',
        groupLabel: GROUPS.edges,
        algorithm: "r U R' U' M U R U' R'",
        recognition: {
            vi: 'Cả 4 góc đã vàng, chỉ 2 cạnh liền kề bị lật ngược.',
            en: 'All 4 corners yellow; 2 adjacent edges flipped.',
        },
    },
    {
        num: 57,
        name: { vi: 'Mummy (2 cạnh đối diện — Mẫu Ruwix)', en: 'Mummy (Opposite Edges)' },
        group: 'oll-edges',
        groupLabel: GROUPS.edges,
        algorithm: "L' R U R' U' L R' F R F'",
        recognition: {
            vi: '4 góc và 2 cạnh trái-phải vàng, 2 cạnh trước-sau lật ngược tạo hình chữ H.',
            en: '4 corners + left/right edges yellow; front & back edges flipped.',
        },
    },

    // --- AWKWARD SHAPES (4) ---
    {
        num: 29,
        name: { vi: 'Spotted Chameleon (Awkward 1)', en: 'Spotted Chameleon' },
        group: 'oll-awkward',
        groupLabel: GROUPS.awkward,
        algorithm: "R U R' U' R U' R' F' U' F R U R'",
        recognition: {
            vi: 'Hình chữ L lớn lệch 1 góc kèm đèn pha trước/phải.',
            en: 'Awkward 5-sticker shape with side headlights.',
        },
    },
    {
        num: 30,
        name: { vi: 'Anti-Spotted Chameleon (Awkward 2)', en: 'Anti-Spotted Chameleon' },
        group: 'oll-awkward',
        groupLabel: GROUPS.awkward,
        algorithm: "F R' F R2 U' R' U' R U R' F2",
        recognition: {
            vi: 'Đối xứng gương của OLL 29.',
            en: 'Mirror of OLL 29.',
        },
    },
    {
        num: 41,
        name: { vi: 'Awkward Fish (Awkward 3)', en: 'Awkward Fish' },
        group: 'oll-awkward',
        groupLabel: GROUPS.awkward,
        algorithm: "R U R' U R U2 R' F R U R' U' F'",
        recognition: {
            vi: 'Sune + F R U R\' U\' F\' — cực kỳ dễ thuộc!',
            en: "Literally Sune followed by F R U R' U' F' — super easy to memorize!",
        },
    },
    {
        num: 42,
        name: { vi: 'Lefty Awkward Fish (Awkward 4)', en: 'Lefty Awkward Fish' },
        group: 'oll-awkward',
        groupLabel: GROUPS.awkward,
        algorithm: "R' U' R U' R' U2 R F R U R' U' F'",
        recognition: {
            vi: 'Back-Sune + F R U R\' U\' F\' — đối xứng OLL 41.',
            en: "Back-Sune followed by F R U R' U' F' — mirror of OLL 41.",
        },
    },

    // --- P-SHAPES (4) ---
    {
        num: 31,
        name: { vi: 'Couch (Chữ P ngược 1)', en: 'Couch (P-Shape 1)' },
        group: 'oll-p',
        groupLabel: GROUPS.p,
        algorithm: "R' U' F U R U' R' F' R",
        recognition: {
            vi: 'Hình chữ P 5 ô, có thanh 2 màu vàng ở cạnh trái.',
            en: '5-sticker P-shape with side bar.',
        },
    },
    {
        num: 32,
        name: { vi: 'Anti-Couch (Chữ P ngược 2)', en: 'Anti-Couch (P-Shape 2)' },
        group: 'oll-p',
        groupLabel: GROUPS.p,
        algorithm: "L U F' U' L' U L F L'",
        recognition: {
            vi: 'Đối xứng gương của OLL 31.',
            en: 'Mirror of OLL 31.',
        },
    },
    {
        num: 43,
        name: { vi: 'Anti-P (Chữ P tiêu chuẩn 1)', en: 'Anti-P' },
        group: 'oll-p',
        groupLabel: GROUPS.p,
        algorithm: "R' U' F' U F R",
        recognition: {
            vi: 'Siêu ngắn 6 bước! Chữ P đi kèm thanh 3 màu vàng bên trái.',
            en: 'Ultra-short 6-move P-shape with a full 3-sticker bar on the side.',
        },
    },
    {
        num: 44,
        name: { vi: 'P-Shape (Chữ P tiêu chuẩn 2)', en: 'P-Shape' },
        group: 'oll-p',
        groupLabel: GROUPS.p,
        algorithm: "f R U R' U' f'",
        recognition: {
            vi: '6 bước huyền thoại f (R U R\' U\') f\' — cũng là công thức L-Shape của 2-Look OLL!',
            en: "Classic 6-move wide trigger f (R U R' U') f' — also used in 2-Look OLL!",
        },
        isTwoLook: true,
    },

    // --- T-SHAPES (2) ---
    {
        num: 33,
        name: { vi: 'Key (Chữ T ngắn)', en: 'Key (T-Shape 1)' },
        group: 'oll-t',
        groupLabel: GROUPS.t,
        algorithm: "R U R' U' R' F R F'",
        recognition: {
            vi: 'Hình chữ T 5 ô — Sexy Move + Sledgehammer (8 bước kinh điển).',
            en: 'T-shape solved in 8 moves: Sexy Move + Sledgehammer.',
        },
    },
    {
        num: 45,
        name: { vi: 'Suit Up (Chữ T chuẩn — 2-Look Line)', en: 'Suit Up (T-Shape 2)' },
        group: 'oll-t',
        groupLabel: GROUPS.t,
        algorithm: "F R U R' U' F'",
        recognition: {
            vi: 'Công thức 6 bước quen thuộc nhất thế giới: F (R U R\' U\') F\'.',
            en: "The iconic 6-move algorithm F (R U R' U') F' — also solves 2-Look Line!",
        },
        isTwoLook: true,
    },

    // --- C-SHAPES (2) ---
    {
        num: 34,
        name: { vi: 'City (Chữ C 1)', en: 'City (C-Shape 1)' },
        group: 'oll-c',
        groupLabel: GROUPS.c,
        algorithm: "R U R2 U' R' F R U R U' F'",
        recognition: {
            vi: 'Hình chữ C 5 ô không có thanh 3 màu dọc bên hông.',
            en: 'C-shape with split front/back stickers.',
        },
    },
    {
        num: 46,
        name: { vi: 'Seein\' Headlights (Chữ C 2)', en: 'C-Shape (Bar)' },
        group: 'oll-c',
        groupLabel: GROUPS.c,
        algorithm: "R' U' R' F R F' U R",
        recognition: {
            vi: 'Chữ C kèm thanh 3 ô vàng bên phải — giải cực gọn 8 bước.',
            en: '8-move C-shape with a 3-sticker yellow bar.',
        },
    },

    // --- W-SHAPES (2) ---
    {
        num: 36,
        name: { vi: 'Sea-Mew (Chữ W trái)', en: 'Wario (W-Shape 1)' },
        group: 'oll-w',
        groupLabel: GROUPS.w,
        algorithm: "L' U' L U' L' U L U L F' L' F",
        recognition: {
            vi: '5 ô vàng tạo hình bậc thang chữ W nghiêng.',
            en: '5-sticker W-staircase shape.',
        },
    },
    {
        num: 38,
        name: { vi: 'Mario (Chữ W phải)', en: 'Mario (W-Shape 2)' },
        group: 'oll-w',
        groupLabel: GROUPS.w,
        algorithm: "R U R' U R U' R' U' R' F R F'",
        recognition: {
            vi: 'Đối xứng gương của OLL 36, dùng toàn bộ tay phải rất thuận.',
            en: 'Mirror of OLL 36 — comfortable right-hand flow.',
        },
    },

    // --- SMALL L-SHAPES (6) ---
    {
        num: 47,
        name: { vi: 'Anti-Breakneck (Chữ L nhỏ 1)', en: 'Small L 1' },
        group: 'oll-l',
        groupLabel: GROUPS.l,
        algorithm: "F' L' U' L U L' U' L U F",
        recognition: {
            vi: 'Chữ L nhỏ 3 ô kèm 2 cặp đèn ở hai bên.',
            en: 'Small 3-sticker L-shape solved with double left inverse sexy.',
        },
    },
    {
        num: 48,
        name: { vi: 'Breakneck (Chữ L nhỏ 2)', en: 'Small L 2' },
        group: 'oll-l',
        groupLabel: GROUPS.l,
        algorithm: "F R U R' U' R U R' U' F'",
        recognition: {
            vi: 'F + 2 lần (R U R\' U\') + F\' — siêu dễ thuộc!',
            en: "F + double (R U R' U') + F' — effortless to memorize!",
        },
    },
    {
        num: 49,
        name: { vi: 'Right Back Squeezy (Chữ L nhỏ 3)', en: 'Small L 3' },
        group: 'oll-l',
        groupLabel: GROUPS.l,
        algorithm: "r U' r2 U r2 U r2 U' r",
        recognition: {
            vi: 'Chữ L nhỏ kèm 2 thanh dài, giải hoàn toàn bằng cụm r và U.',
            en: 'Pure 2-gen <r, U> small L algorithm.',
        },
    },
    {
        num: 50,
        name: { vi: 'Right Front Squeezy (Chữ L nhỏ 4)', en: 'Small L 4' },
        group: 'oll-l',
        groupLabel: GROUPS.l,
        algorithm: "r' U r2 U' r2 U' r2 U r'",
        recognition: {
            vi: 'Đối xứng gương của OLL 49 (<r, U> siêu mượt).',
            en: 'Mirror of OLL 49 — pure <r, U> moves.',
        },
    },
    {
        num: 53,
        name: { vi: 'Frying Pan (Chữ L nhỏ 5)', en: 'Frying Pan (Small L 5)' },
        group: 'oll-l',
        groupLabel: GROUPS.l,
        algorithm: "l' U2 L U L' U' L U L' U l",
        recognition: {
            vi: 'Chữ L nhỏ kèm thanh 3 màu bên hông, dùng wide l.',
            en: 'Small L with side 3-bar, solved with wide-L triggers.',
        },
    },
    {
        num: 54,
        name: { vi: 'Anti-Frying Pan (Chữ L nhỏ 6)', en: 'Anti-Frying Pan (Small L 6)' },
        group: 'oll-l',
        groupLabel: GROUPS.l,
        algorithm: "r U2 R' U' R U R' U' R U' r'",
        recognition: {
            vi: 'Đối xứng gương của OLL 53 — dùng tay phải wide-R.',
            en: 'Mirror of OLL 53 using right-hand wide-R triggers.',
        },
    },

    // --- LINE / I-SHAPES (4) ---
    {
        num: 51,
        name: { vi: 'Bottlecap (Vạch ngang 1)', en: 'Bottlecap (Line 1)' },
        group: 'oll-line',
        groupLabel: GROUPS.line,
        algorithm: "f R U R' U' R U R' U' f'",
        recognition: {
            vi: 'Vạch ngang 3 ô vàng — f + 2 lần (R U R\' U\') + f\'.',
            en: "Horizontal 3-bar solved with f + double (R U R' U') + f'.",
        },
    },
    {
        num: 52,
        name: { vi: 'Rice Cooker (Vạch dọc 2)', en: 'Rice Cooker (Line 2)' },
        group: 'oll-line',
        groupLabel: GROUPS.line,
        algorithm: "R U R' U R U' B U' B' R'",
        recognition: {
            vi: 'Vạch 3 ô kèm 1 thanh 3 màu bên trái và 2 góc lệch bên phải.',
            en: 'Line with one full 3-bar on the left side.',
        },
    },
    {
        num: 55,
        name: { vi: 'Highway (Vạch thẳng 2 thanh đối)', en: 'Highway (Line 3)' },
        group: 'oll-line',
        groupLabel: GROUPS.line,
        algorithm: "R U2 R2 U' R U' R' U2 F R F'",
        recognition: {
            vi: 'Vạch 3 ô đi kèm 2 thanh 3 màu vàng song song hai bên.',
            en: '3-sticker line flanked by full 3-bars on both opposite sides.',
        },
    },
    {
        num: 56,
        name: { vi: 'Streetlights (Vạch ngang đèn pha)', en: 'Streetlights (Line 4)' },
        group: 'oll-line',
        groupLabel: GROUPS.line,
        algorithm: "r U r' U R U' R' U R U' R' r U' r'",
        recognition: {
            vi: 'Vạch ngang với 2 cặp đèn pha vàng ở cả trước và sau.',
            en: 'Horizontal line with headlights on both front and back.',
        },
    },
];

export const FULL_OLL_57_CASES: readonly AlgorithmCase[] = RAW_OLL_57.map((entry) => ({
    id: `oll-${entry.num}`,
    code: `OLL ${entry.num}`,
    name: entry.name,
    group: entry.group,
    groupLabel: entry.groupLabel,
    algorithm: entry.algorithm,
    maskPreset: 'oll',
    orientation: 'yellow-up',
    showBackHints: true,
    recognition: entry.recognition,
    pattern: deriveCubeOllPattern(entry.algorithm, 3),
}));

export const TWO_LOOK_OLL_CASES: readonly AlgorithmCase[] = RAW_OLL_57.filter(
    (entry) => entry.isTwoLook
).map((entry) => ({
    id: `2look-oll-${entry.num}`,
    code: `OLL ${entry.num}`,
    name: entry.name,
    group: '2look-oll',
    groupLabel: { vi: '2-Look OLL (10)', en: '2-Look OLL (10)' },
    algorithm: entry.algorithm,
    maskPreset: 'oll',
    orientation: 'yellow-up',
    showBackHints: true,
    recognition: entry.recognition,
    pattern: deriveCubeOllPattern(entry.algorithm, 3),
}));
