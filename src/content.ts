import {ITEMS, Item} from './data';

export type BoardContent = {
	brand: string;
	cta: string;
	nav: string[];
	title: string;
	badge: string;
	subtitle: string;
	meta: string;
	filterLabel: string;
	filterRight: string;
	filterChip: string;
	colRank: string;
	colProduct: string;
	colScore: string;
	colComposite: string;
	colInterval: string;
	items: Item[];
};

// Motion functions in data.ts assume the climber sits at index 1 (HL).
export const GADGET_CONTENT: BoardContent = {
	brand: '榜单概览',
	cta: '查看榜单',
	nav: ['行情', '企业', '行业', '板块', '趋势'],
	title: '数码好物热榜',
	badge: '综合排名',
	subtitle: '数码好物热度动画演示 · 展示排名变化。',
	meta: '排名攀升动效 · 11款产品 · 示例分值',
	filterLabel: '筛选条件',
	filterRight: '机型',
	filterChip: '综合榜',
	colRank: '机型排名',
	colProduct: '产品',
	colScore: '热度评分',
	colComposite: '综合位次',
	colInterval: '排名区间',
	items: ITEMS,
};

export const GAME_CONTENT: BoardContent = {
	brand: '榜单概览',
	cta: '查看榜单',
	nav: ['热榜', '新游', '品类', '厂商', '趋势'],
	title: '手游热玩榜',
	badge: '综合热度',
	subtitle: '本周手游热度演示 · 展示排名变化。',
	meta: '排名攀升动效 · 11款游戏 · 示例分值',
	filterLabel: '筛选条件',
	filterRight: '平台',
	filterChip: '热度榜',
	colRank: '游戏排名',
	colProduct: '游戏',
	colScore: '热度评分',
	colComposite: '综合位次',
	colInterval: '排名区间',
	items: [
		{
			name: '星轨远征',
			code: 'SG-1102',
			sub: '开放世界 · RPG',
			delta: 6,
			logo: '星',
			logoColor: '#3A3933',
			scoreStart: 1480,
			scoreEnd: 1492,
			composite: 1,
			interval: [1, 4],
		},
		{
			name: '深空回声',
			code: 'SK-2207',
			sub: '科幻射击 · 综合榜',
			delta: 10,
			logo: '深',
			logoColor: '#5B6BE8',
			scoreStart: 1469,
			scoreEnd: 1481,
			composite: 5,
			interval: [1, 17],
		},
		{
			name: '雾都列车',
			code: 'WD-1903',
			sub: '叙事解谜',
			delta: 6,
			logo: '雾',
			logoColor: '#3A3933',
			scoreStart: 1469,
			scoreEnd: 1477,
			composite: 9,
			interval: [4, 18],
		},
		{
			name: '山海食堂',
			code: 'SH-2301',
			sub: '模拟经营',
			delta: 4,
			logo: '山',
			logoColor: '#5B6BE8',
			scoreStart: 1465,
			scoreEnd: 1473,
			composite: 11,
			interval: [5, 19],
		},
		{
			name: '霓虹街区',
			code: 'NH-2108',
			sub: '竞速',
			delta: 10,
			logo: '霓',
			logoColor: '#5B6BE8',
			scoreStart: 1462,
			scoreEnd: 1470,
			composite: 13,
			interval: [4, 31],
		},
		{
			name: '纸上王国',
			code: 'ZS-2410',
			sub: '策略',
			delta: 6,
			logo: '纸',
			logoColor: '#3A3933',
			scoreStart: 1459,
			scoreEnd: 1466,
			composite: 15,
			interval: [5, 29],
		},
		{
			name: '熔岩矿工',
			code: 'RY-2205',
			sub: '休闲',
			delta: 5,
			logo: '熔',
			logoColor: '#5B6BE8',
			scoreStart: 1454,
			scoreEnd: 1461,
			composite: 25,
			interval: [13, 40],
		},
		{
			name: '云端牧场',
			code: 'YD-2306',
			sub: '养成',
			delta: 5,
			logo: '云',
			logoColor: '#3A3933',
			scoreStart: 1450,
			scoreEnd: 1457,
			composite: 33,
			interval: [18, 47],
		},
		{
			name: '月光邮局',
			code: 'YG-2402',
			sub: '治愈',
			delta: 5,
			logo: '月',
			logoColor: '#5B6BE8',
			scoreStart: 1448,
			scoreEnd: 1454,
			composite: 38,
			interval: [19, 48],
		},
		{
			name: '极地求生',
			code: 'JD-2109',
			sub: '生存',
			delta: 4,
			logo: '极',
			logoColor: '#3A3933',
			scoreStart: 1446,
			scoreEnd: 1452,
			composite: 40,
			interval: [21, 51],
		},
		{
			name: '齿轮之城',
			code: 'CL-2504',
			sub: '沙盒',
			delta: 4,
			logo: '齿',
			logoColor: '#5B6BE8',
			scoreStart: 1441,
			scoreEnd: 1446,
			composite: 49,
			interval: [39, 60],
		},
	],
};
