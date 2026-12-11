import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FontGate} from './fonts';
import {BoardPage, RowView} from './page';
import {camAt} from './cam';
import {HL, hlPos, rankAt, rowPos, scoreAt} from './data';
import {BoardContent} from './content';
import {C, keyframe, PAGE_H, PAGE_W, ROW_H} from './theme';

// Motion blur (screen px) added to all table content; measured from the
// reference's smear during the opening whip, swap whooshes and final pull-up.
const MOTION_BLUR: Array<[number, number]> = [
	[0, 9],
	[2, 10.5],
	[4, 7.5],
	[6, 4.5],
	[8, 2.4],
	[10, 1.0],
	[13, 0.45],
	[16, 0],
	[26, 0],
	[30, 0.6],
	[34, 1.1],
	[38, 0.45],
	[42, 0.8],
	[48, 0.9],
	[52, 0.45],
	[56, 0.75],
	[60, 1.0],
	[64, 0.5],
	[70, 0.4],
	[74, 0],
	[172, 0],
	[178, 0.5],
	[184, 1.2],
	[190, 1.0],
	[196, 0.5],
	[202, 0.15],
	[208, 0],
];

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
	const motion = keyframe(MOTION_BLUR, f);

	const dof = (rows: number) =>
		gain * Math.min(6.5, Math.max(0, rows - 0.55) * 1.35);

	const rows: RowView[] = content.items.map((item, i) => {
		const pos = rowPos(f, i);
		const b = dof(Math.abs(pos - hp)) + motion;
		return {
			item,
			pos,
			rank: rankAt(pos),
			score: scoreAt(f, item),
			blur: b / cam.s,
			hl: i === HL,
		};
	});

	const headerBlur = (dof(hp + 0.07) + motion) / cam.s;
	const anchorY = 657 + hp * ROW_H;

	return (
		<AbsoluteFill style={{background: C.beige, overflow: 'hidden'}}>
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
	);
};

export const RankBoardWithFonts: React.FC<{content: BoardContent}> = ({content}) => (
	<FontGate>
		<RankBoard content={content} />
	</FontGate>
);
