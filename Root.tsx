import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {DURATION_FRAMES, FPS} from './data/timeline';

export const Root: React.FC = () => (
  <Composition id="Amanat" component={Video} durationInFrames={DURATION_FRAMES} fps={FPS} width={1080} height={1920} />
);
