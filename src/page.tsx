import React from 'react';
import {C, FONT, HEADER_BOT, PAGE_H, PAGE_W, ROW_H} from './theme';
import {Item} from './data';
import {BoardContent} from './content';

export type RowView = {
	item: Item;
	pos: number;
	rank: number;
	score: number;
	blur: number;
	hl: boolean;
};

const Info: React.FC<{color?: string; size?: number}> = ({color = '#A9A8A0', size = 13}) => (
	<svg width={size} height={size} viewBox="0 0 14 14" style={{display: 'block'}}>
		<circle cx="7" cy="7" r="5.7" fill="none" stroke={color} strokeWidth="1.1" />
		<circle cx="7" cy="4.1" r="0.85" fill={color} />
		<rect x="6.35" y="5.9" width="1.3" height="4" rx="0.65" fill={color} />
	</svg>
);

const Sort: React.FC<{color?: string}> = ({color = '#9A9992'}) => (
	<svg width="10" height="14" viewBox="0 0 10 14" style={{display: 'block'}}>
		<path d="M5 1.6 L8 5.2 H2 Z" fill={color} />
		<path d="M5 12.4 L2 8.8 H8 Z" fill={color} />
	</svg>
);

const ArrowDown: React.FC = () => (
	<svg width="12" height="12" viewBox="0 0 12 12" style={{display: 'block'}}>
		<path d="M6 1.5 V9" stroke="#6E6D66" strokeWidth="1.4" strokeLinecap="round" />
		<path d="M2.8 6.4 L6 9.9 L9.2 6.4" fill="none" stroke="#6E6D66" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

const Caret: React.FC = () => (
	<svg width="9" height="6" viewBox="0 0 9 6" style={{display: 'block'}}>
		<path d="M1 1.2 L4.5 4.8 L8 1.2" fill="none" stroke="#8B8A83" strokeWidth="1.2" strokeLinecap="round" />
	</svg>
);

const Grid: React.FC = () => (
	<svg width="17" height="17" viewBox="0 0 17 17" style={{display: 'block'}}>
		{[0, 1].map((r) =>
			[0, 1].map((c) => (
				<rect key={`${r}${c}`} x={c * 9.4} y={r * 9.4} width="7.2" height="7.2" rx="1.6" fill="#4A4945" />
			)),
		)}
	</svg>
);

const Sliders: React.FC = () => (
	<svg width="15" height="13" viewBox="0 0 15 13" style={{display: 'block'}}>
		<path d="M1 2.2 H14 M1 6.5 H14 M1 10.8 H14" stroke="#8E8D86" strokeWidth="1.3" strokeLinecap="round" />
		<circle cx="5" cy="2.2" r="1.7" fill="#FBFBF9" stroke="#8E8D86" strokeWidth="1.2" />
		<circle cx="10.4" cy="6.5" r="1.7" fill="#FBFBF9" stroke="#8E8D86" strokeWidth="1.2" />
		<circle cx="6.6" cy="10.8" r="1.7" fill="#FBFBF9" stroke="#8E8D86" strokeWidth="1.2" />
	</svg>
);

const Target: React.FC = () => (
	<svg width="12" height="12" viewBox="0 0 12 12" style={{display: 'block'}}>
		<circle cx="6" cy="6" r="4.6" fill="none" stroke="#A3A29A" strokeWidth="1.1" />
		<circle cx="6" cy="6" r="1.5" fill="#A3A29A" />
	</svg>
);

const Trophy: React.FC = () => (
	<svg width="15" height="15" viewBox="0 0 15 15" style={{display: 'block'}}>
		<path d="M4 2 H11 V5.2 C11 7.4 9.5 8.6 7.5 8.6 C5.5 8.6 4 7.4 4 5.2 Z" fill="#E3B04B" />
		<path d="M4 3 H2.4 C2.4 5 3.2 6 4.6 6.2 M11 3 H12.6 C12.6 5 11.8 6 10.4 6.2" fill="none" stroke="#D9A23B" strokeWidth="1.1" strokeLinecap="round" />
		<rect x="6.7" y="8.6" width="1.6" height="2.2" fill="#C99632" />
		<rect x="4.6" y="11" width="5.8" height="2" rx="0.8" fill="#D9A23B" />
	</svg>
);

const RangeArrow: React.FC = () => (
	<svg width="13" height="10" viewBox="0 0 15 10" style={{display: 'block'}}>
		<path d="M6.2 5 H1.4 M3.2 2.8 L1 5 L3.2 7.2" fill="none" stroke="#8C8B84" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
		<path d="M8.8 5 H13.6 M11.8 2.8 L14 5 L11.8 7.2" fill="none" stroke="#8C8B84" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

const NAV_X = [330, 427, 540, 607, 675];
const NAV_CARET = [false, true, true, true, true];

export const BoardPage: React.FC<{rows: RowView[]; hlPos: number; headerBlur: number; content: BoardContent}> = ({
	rows,
	hlPos,
	headerBlur,
	content,
}) => {
	const bandTop = HEADER_BOT + hlPos * ROW_H - 11;
	const hb = headerBlur;
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: PAGE_H, background: C.beige, fontFamily: FONT, overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 0, top: 246, width: PAGE_W, height: 1250, background: C.card}} />

			{/* nav */}
			<div style={{position: 'absolute', left: 0, top: 246, width: PAGE_W, height: 54, filter: hb ? `blur(${hb}px)` : undefined}}>
				<div style={{position: 'absolute', left: 40, top: 18, display: 'flex', alignItems: 'center', gap: 9}}>
					<Grid />
					<span style={{fontSize: 16, fontWeight: 500, color: '#332F2A', letterSpacing: 0.2}}>{content.brand}</span>
				</div>
				<div style={{position: 'absolute', left: 415, top: 7, width: 62, height: 40, borderRadius: 9, background: C.pill}} />
				{content.nav.map((label, i) => (
					<div key={label} style={{position: 'absolute', left: NAV_X[i], top: 17, display: 'flex', alignItems: 'center', gap: 5}}>
						<span style={{fontSize: 16, fontWeight: 500, color: i === 1 ? '#26251F' : '#55534E'}}>{label}</span>
						{NAV_CARET[i] ? <Caret /> : null}
					</div>
				))}
				<div style={{position: 'absolute', left: 1065, top: 8, width: 92, height: 38, background: C.black, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<span style={{fontSize: 15, fontWeight: 500, color: '#F5F4EF', letterSpacing: 0.3}}>{content.cta}</span>
				</div>
			</div>

			{/* title block */}
			<div style={{position: 'absolute', left: 34, top: 306, filter: hb ? `blur(${hb}px)` : undefined}}>
				<div style={{display: 'flex', alignItems: 'flex-start', gap: 20}}>
					<span style={{fontSize: 42, fontWeight: 800, color: '#17160F', lineHeight: '50px', letterSpacing: -0.6}}>{content.title}</span>
					<div style={{marginTop: 8, height: 34, padding: '0 12px', borderRadius: 7, background: '#F2EFE6', display: 'flex', alignItems: 'center', gap: 7}}>
						<Trophy />
						<span style={{fontSize: 15, fontWeight: 500, color: '#6B5E3F'}}>{content.badge}</span>
					</div>
				</div>
				<div style={{marginTop: 8, fontSize: 19, fontWeight: 500, color: C.sub, letterSpacing: 0.2}}>{content.subtitle}</div>
				<div style={{marginTop: 8, display: 'flex', alignItems: 'center', gap: 7}}>
					<Target />
					<span style={{fontSize: 14, fontWeight: 400, color: C.faint, letterSpacing: 0.3}}>{content.meta}</span>
				</div>
			</div>

			<div style={{position: 'absolute', left: 0, top: 437, width: PAGE_W, height: 1, background: '#F0EFEA'}} />

			{/* filter row */}
			<div style={{position: 'absolute', left: 0, top: 478, width: PAGE_W, height: 30, filter: hb ? `blur(${hb}px)` : undefined}}>
				<div style={{position: 'absolute', left: 34, top: 6, display: 'flex', alignItems: 'center', gap: 8}}>
					<Sliders />
					<span style={{fontSize: 15, fontWeight: 500, color: '#6E6D66'}}>{content.filterLabel}</span>
				</div>
				<span style={{position: 'absolute', left: 1025, top: 6, fontSize: 15, fontWeight: 400, color: '#9A9992'}}>{content.filterRight}</span>
				<div style={{position: 'absolute', left: 1063, top: 2, width: 62, height: 26, borderRadius: 6, background: C.pill, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<span style={{fontSize: 14, fontWeight: 500, color: '#55534E'}}>{content.filterChip}</span>
				</div>
			</div>

			{/* table header */}
			<div style={{position: 'absolute', left: 0, top: 556, width: PAGE_W, height: 28, filter: hb ? `blur(${hb}px)` : undefined}}>
				<div style={{position: 'absolute', left: 77, top: 4, display: 'flex', alignItems: 'center', gap: 6}}>
					<span style={{fontSize: 15, fontWeight: 600, color: '#4A4945'}}>{content.colRank}</span>
					<Sort />
				</div>
				<div style={{position: 'absolute', left: 236, top: 4, display: 'flex', alignItems: 'center', gap: 6}}>
					<span style={{fontSize: 15, fontWeight: 600, color: '#4A4945'}}>{content.colProduct}</span>
					<Sort />
				</div>
				<div style={{position: 'absolute', left: 613, top: 4, display: 'flex', alignItems: 'center', gap: 6}}>
					<span style={{fontSize: 15, fontWeight: 600, color: '#4A4945'}}>{content.colScore}</span>
					<Info />
					<ArrowDown />
				</div>
				<div style={{position: 'absolute', left: 863, top: 4, display: 'flex', alignItems: 'center', gap: 6}}>
					<span style={{fontSize: 15, fontWeight: 600, color: '#4A4945'}}>{content.colComposite}</span>
					<Sort />
				</div>
				<div style={{position: 'absolute', left: 993, top: 4, display: 'flex', alignItems: 'center', gap: 6}}>
					<span style={{fontSize: 15, fontWeight: 600, color: '#4A4945'}}>{content.colInterval}</span>
					<Info />
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, top: 613, width: PAGE_W, height: 1, background: C.headerLine}} />

			{/* highlight band */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: bandTop,
					width: PAGE_W,
					height: 98,
					borderRadius: 10,
					background: `linear-gradient(180deg, ${C.bandA} 0%, ${C.bandB} 100%)`,
					boxShadow:
						'0 -2px 7px rgba(168,228,192,0.30), 0 9px 12px rgba(120,196,152,0.24), 0 18px 26px rgba(52,116,80,0.05)',
					zIndex: 8,
				}}
			/>

			{/* separators */}
			{rows.map((r) => (
				<div
					key={`sep-${r.item.name}`}
					style={{position: 'absolute', left: 0, top: HEADER_BOT + r.pos * ROW_H + ROW_H - 1, width: PAGE_W, height: 1, background: C.divider, zIndex: 2}}
				/>
			))}
			<div style={{position: 'absolute', left: 206, top: HEADER_BOT, width: 1, height: 11 * ROW_H, background: '#E9E8E3', zIndex: 9, opacity: 0.8}} />

			{/* rows */}
			{rows
				.slice()
				.sort((a, b) => a.pos - b.pos)
				.map((r) => {
					const it = r.item;
					const hl = r.hl;
					const top = HEADER_BOT + r.pos * ROW_H;
					const f = r.blur ? `blur(${r.blur}px)` : undefined;
					return (
						<div key={it.name} style={{position: 'absolute', left: 0, top, width: PAGE_W, height: ROW_H, filter: f, zIndex: hl ? 10 : 6}}>
							{/* rank */}
							<div style={{position: 'absolute', left: 66, top: 20, width: 120, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								<span style={{fontSize: hl ? 25 : 22, fontWeight: hl ? 700 : 500, color: hl ? '#3E3D38' : '#55534E', fontVariantNumeric: 'tabular-nums'}}>{r.rank}</span>
							</div>
							{/* logo */}
							<div style={{position: 'absolute', left: 216, top: 14, width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								<span style={{fontSize: hl ? 23 : 21, fontWeight: 600, color: it.logoColor}}>{it.logo}</span>
							</div>
							{/* name + code */}
							<div style={{position: 'absolute', left: 256, top: 17}}>
								<div style={{fontSize: hl ? 31 : 28, fontWeight: hl ? 750 : 650, color: C.ink, lineHeight: '27px', letterSpacing: 0.1}}>{it.name}</div>
								<div style={{marginTop: 3, fontSize: hl ? 18 : 17, fontWeight: 400, color: '#6E6D66', lineHeight: '17px', letterSpacing: 0.2}}>
									{it.code} · {it.sub}
								</div>
							</div>
							{/* score group right-aligned at 706 */}
							<div style={{position: 'absolute', left: 424, top: 16, width: 288, height: 28, display: 'flex', alignItems: 'baseline', justifyContent: 'flex-end', gap: 8}}>
								<div style={{position: 'relative', display: 'flex', alignItems: 'baseline', gap: 7}}>
									<span style={{fontSize: hl ? 31 : 28, fontWeight: hl ? 750 : 600, color: C.ink, fontVariantNumeric: 'tabular-nums', letterSpacing: 0.2}}>{r.score}</span>
									<span style={{fontSize: hl ? 16 : 15, fontWeight: 400, color: '#8C8B84'}}>±{it.delta}</span>
									{hl ? <Info color="#B9B8B0" /> : null}
									{hl ? (
										<div style={{position: 'absolute', left: 0, right: -44, bottom: -9, height: 3.4, borderRadius: 2, background: C.green}} />
									) : null}
								</div>
							</div>
							{/* composite */}
							<div style={{position: 'absolute', left: 760, top: 10, width: 90, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'flex-end'}}>
								<span style={{fontSize: hl ? 24 : 22, fontWeight: hl ? 650 : 500, color: '#3F3E3A', fontVariantNumeric: 'tabular-nums'}}>{it.composite}</span>
							</div>
							{/* interval */}
							<div style={{position: 'absolute', left: 930, top: 10, width: 120, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4}}>
								<span style={{fontSize: hl ? 19 : 18, fontWeight: 500, color: '#55534E', fontVariantNumeric: 'tabular-nums'}}>{it.interval[0]}</span>
								<RangeArrow />
								<span style={{fontSize: hl ? 19 : 18, fontWeight: 500, color: '#55534E', fontVariantNumeric: 'tabular-nums'}}>{it.interval[1]}</span>
							</div>
						</div>
					);
				})}
		</div>
	);
};
