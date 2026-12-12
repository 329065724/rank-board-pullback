import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FontGate} from './fonts';
import {BoardPage, RowView} from './page';
import {camAt, CAM_RZ, CAM_S, CAM_SY} from './cam';
import {HL, hlPos, rankAt, rowPos, scoreAt} from './data';
import {BoardContent} from './content';
import {C, keyframe, PAGE_H, PAGE_W, ROW_H} from './theme';

const rad = (d: number) => (d * Math.PI) / 180;

// Screen position (at the anchor column) of a page point at frame f.
const screenY = (f: number, py: number) => {
	const i = Math.max(0, Math.min(239, Math.round(f)));
	const c = Math.cos(rad(CAM_RZ[i]));
	return CAM_SY[i] + CAM_S[i] * (py - (657 + hlPos(i) * ROW_H)) * c;
};

// Screen velocity, px/frame, of the tracked anchor and of each row. Zooming
// smears far rows much more than the tracked one, so blur is per row.
const anchorSpeed = (f: number) => Math.abs(screenY(f + 1, 657 + hlPos(f) * ROW_H) - screenY(f, 657 + hlPos(f) * ROW_H));
const rowSpeed = (f: number, i: number) => {
	const py = 652 + rowPos(f, i) * ROW_H;
	return Math.abs(screenY(f + 1, py) - screenY(f, py));
};

// The reference is a screen recording: softness is roughly constant in page
// space, and fast camera moves smear the far rows hard (visible at f176/f196).
const PAGE_SOFT = 0.35;
const SHUTTER = 0.5;
const MAX_BLUR = 12;

const DOF_GAIN: Array<[number, number]> = [
	[0, 1],
	[150, 1],
	[165, 0.8],
	[180, 0.45],
	[195, 0.12],
	[205, 0],
];

export const RankBoard: React.FC<{content: BoardContent}> = ({content}) => {
	const f = useCurrentFrame();
	const cam = camAt(f);
	const hp = hlPos(f);
	const gain = keyframe(DOF_GAIN, f);
	const globalBlur = PAGE_SOFT * cam.s;

	const dof = (rows: number) => gain * Math.min(1.6, Math.max(0, rows - 2.2) * 0.55);

	const rows: RowView[] = content.items.map((item, i) => {
		const pos = rowPos(f, i);
		const b = dof(Math.abs(pos - hp)) + SHUTTER * rowSpeed(f, i);
		return {
			item,
			pos,
			rank: rankAt(pos),
			score: scoreAt(f, item),
			blur: Math.min(MAX_BLUR, b) / cam.s,
			hl: i === HL,
		};
	});

	const headerBlur = Math.min(MAX_BLUR, dof(hp + 0.07) + SHUTTER * anchorSpeed(f)) / cam.s;
	const anchorY = 657 + hp * ROW_H;

	return (
		<AbsoluteFill style={{background: C.beige, overflow: 'hidden'}}>
			<AbsoluteFill
				style={{filter: globalBlur > 0.05 ? `blur(${globalBlur.toFixed(2)}px)` : undefined}}
			>
				<div
					style={{
						position: 'absolute',
						left: 0,
						top: 0,
						width: PAGE_W,
						height: PAGE_H,
						transformOrigin: '0 0',
						transform: `translate(540px, ${cam.sy}px) rotate(${cam.rz}deg) scale(${cam.s}) translate(${-570}px, ${-anchorY}px)`,
					}}
				>
					<BoardPage rows={rows} hlPos={hp} headerBlur={headerBlur} content={content} />
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

export const RankBoardWithFonts: React.FC<{content: BoardContent}> = ({content}) => (
	<FontGate>
		<RankBoard content={content} />
	</FontGate>
);
