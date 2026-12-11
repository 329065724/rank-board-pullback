import {clamp, easeOutCubic, smoothstep} from './theme';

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

// Swap windows measured from the reference (highlight climbs 11 -> 2,
// one row per pass; each pass ends on a beat).
export const SWAPS: Array<[number, number]> = [
	[2, 10],
	[10, 18],
	[18, 26],
	[26, 34],
	[34, 44],
	[44, 48],
	[48, 57],
	[57, 60],
	[60, 72],
];

const passT = (f: number, i: number) =>
	smoothstep((f - SWAPS[i][0]) / (SWAPS[i][1] - SWAPS[i][0]));

export const hlPos = (f: number) => {
	let sum = 0;
	for (let i = 0; i < SWAPS.length; i++) sum += passT(f, i);
	return 10 - sum;
};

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
	if (m === 10) return hlPos(f);
	return m + passT(f, 9 - m);
};

export const scoreAt = (f: number, it: Item) =>
	Math.round(it.scoreStart + (it.scoreEnd - it.scoreStart) * easeOutCubic(clamp((f - 6) / 198)));

export const rankAt = (pos: number) => Math.round(pos) + 1;
