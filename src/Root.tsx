import React from 'react';
import {Composition} from 'remotion';
import {RankBoardWithFonts} from './RankBoard';

export const RemotionRoot: React.FC = () => (
	<Composition
		id="RankBoard"
		component={RankBoardWithFonts}
		durationInFrames={240}
		fps={30}
		width={1080}
		height={1920}
	/>
);
