export const PAGE_W = 1140;
export const PAGE_H = 1920;
export const ROW_H = 76;
export const HEADER_BOT = 614;

export const C = {
	beige: '#D7D5CA',
	card: '#FBFBF9',
	ink: '#1B1A18',
	sub: '#3B3A36',
	gray: '#6E6D66',
	faint: '#8B8A83',
	divider: '#ECEBE6',
	headerLine: '#E7E6E0',
	bandA: '#F3FCF6',
	bandB: '#EBFAF0',
	green: '#37D98F',
	pill: '#EFEEE9',
	black: '#201F1C',
	blue: '#5B6BE8',
};

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

export const smoothstep = (p: number) => {
	const t = clamp(p);
	return t * t * (3 - 2 * t);
};

export const easeOutCubic = (p: number) => {
	const t = clamp(p);
	return 1 - Math.pow(1 - t, 3);
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Key = [number, number];

export const keyframe = (keys: Key[], f: number) => {
	if (f <= keys[0][0]) return keys[0][1];
	for (let i = 1; i < keys.length; i++) {
		if (f <= keys[i][0]) {
			const [f0, v0] = keys[i - 1];
			const [f1, v1] = keys[i];
			const t = smoothstep((f - f0) / (f1 - f0));
			return lerp(v0, v1, t);
		}
	}
	return keys[keys.length - 1][1];
};

export const FONT = 'Inter, "Noto Sans SC", sans-serif';
