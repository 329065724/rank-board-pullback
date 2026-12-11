import React from 'react';
import {Composition} from 'remotion';
import {RankBoardWithFonts} from './RankBoard';
import {GADGET_CONTENT, GAME_CONTENT} from './content';

export const RemotionRoot: React.FC = () => (
	<>
		<Composition
			id="RankBoard"
			component={RankBoardWithFonts}
			durationInFrames={240}
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{content: GADGET_CONTENT}}
		/>
		<Composition
			id="RankBoardGames"
			component={RankBoardWithFonts}
			durationInFrames={240}
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{content: GAME_CONTENT}}
		/>
	</>
);
