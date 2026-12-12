import {clamp, easeOutCubic} from './theme';
import {HL_POS} from './climb';

export type Item = {
	name: string;
	code: string;
	sub: string;
	delta: number;
	logo: string;
	logoColor: string;
	scoreStart: number;
	scoreEnd: number;
	composite: number;
	interval: [number, number];
};

// Final table order (top to bottom). Item index 1 is the highlighted climber.
export const ITEMS: Item[] = [
	{
		name: '曜石 X100 Pro',
		code: 'XM-2501',
		sub: '影像旗舰',
		delta: 6,
		logo: '曜',
		logoColor: '#3A3933',
		scoreStart: 1480,
		scoreEnd: 1492,
		composite: 1,
		interval: [1, 4],
	},
	{
		name: '极光 V30 Ultra',
		code: 'AG-2602',
		sub: '全能旗舰 · 综合榜',
		delta: 10,
		logo: '极',
		logoColor: '#5B6BE8',
		scoreStart: 1469,
		scoreEnd: 1481,
		composite: 5,
		interval: [1, 17],
	},
	{
		name: '岚图 P9',
		code: 'LT-2505',
		sub: '轻薄影像',
		delta: 6,
		logo: '岚',
		logoColor: '#3A3933',
		scoreStart: 1469,
		scoreEnd: 1477,
		composite: 9,
		interval: [4, 18],
	},
	{
		name: '澈影 S1',
		code: 'CY-2510',
		sub: '专业影像',
		delta: 4,
		logo: '澈',
		logoColor: '#5B6BE8',
		scoreStart: 1465,
		scoreEnd: 1473,
		composite: 11,
		interval: [5, 19],
	},
	{
		name: '元界 Z Flip',
		code: 'YJ-2503',
		sub: '折叠屏',
		delta: 10,
		logo: '元',
		logoColor: '#5B6BE8',
		scoreStart: 1462,
		scoreEnd: 1470,
		composite: 13,
		interval: [4, 31],
	},
	{
		name: '微光 Note 12',
		code: 'WG-2508',
		sub: '轻薄直屏',
		delta: 6,
		logo: '微',
		logoColor: '#3A3933',
		scoreStart: 1459,
		scoreEnd: 1466,
		composite: 15,
		interval: [5, 29],
	},
	{
		name: '岩心 R7',
		code: 'YX-2509',
		sub: '性能电竞',
		delta: 5,
		logo: '岩',
		logoColor: '#5B6BE8',
		scoreStart: 1454,
		scoreEnd: 1461,
		composite: 25,
		interval: [13, 40],
	},
	{
		name: '苍穹 Fold 5',
		code: 'CQ-2504',
		sub: '折叠旗舰',
		delta: 5,
		logo: '苍',
		logoColor: '#3A3933',
		scoreStart: 1450,
		scoreEnd: 1457,
		composite: 33,
		interval: [18, 47],
	},
	{
		name: '绘界 Pad X',
		code: 'HJ-2601',
		sub: '创作平板',
		delta: 5,
		logo: '绘',
		logoColor: '#5B6BE8',
		scoreStart: 1448,
		scoreEnd: 1454,
		composite: 38,
		interval: [19, 48],
	},
	{
		name: '云杉 C60',
		code: 'YS-2507',
		sub: '长续航',
		delta: 4,
		logo: '云',
		logoColor: '#3A3933',
		scoreStart: 1446,
		scoreEnd: 1452,
		composite: 40,
		interval: [21, 51],
	},
	{
		name: '砺石 Mini 3',
		code: 'LS-2511',
		sub: '小屏旗舰',
		delta: 4,
		logo: '砺',
		logoColor: '#5B6BE8',
		scoreStart: 1441,
		scoreEnd: 1446,
		composite: 49,
		interval: [39, 60],
	},
];

export const HL = 1;

// Highlight-row position: continuous glide measured from the reference
// (see src/climb.ts). Rows are displaced by a conveyor rule tied to this
// curve, so nothing ever dwells between slot crossings.
export const hlPos = (f: number) => HL_POS[Math.max(0, Math.min(239, Math.round(f)))];

// Initial row index: the climber starts last; every other row keeps its
// order but sits one slot higher.
const initIndex = (i: number) => {
	if (i === HL) return 10;
	if (i === 0) return 0;
	return i - 1;
};

export const rowPos = (f: number, i: number) => {
	const m = initIndex(i);
	if (m === 0) return 0;
	const p = hlPos(f);
	if (m === 10) return p;
	return m + clamp(m + 1 - p, 0, 1);
};

export const scoreAt = (f: number, it: Item) =>
	Math.round(it.scoreStart + (it.scoreEnd - it.scoreStart) * easeOutCubic(clamp((f - 6) / 198)));

export const rankAt = (pos: number) => Math.round(pos) + 1;
