import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {A, DURATION_SEC, DURATION_FRAMES, FPS} from './data/timeline';
import {SceneCtx} from './lib/anim';
import {FONT} from './lib/theme';
import {SFX} from './sfx';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {Scene7} from './scenes/Scene7';

const SCENES: [number, React.FC][] = [[0, Scene1], [A.s2, Scene2], [A.s3, Scene3], [A.s4, Scene4], [A.s5, Scene5], [A.s6, Scene6], [A.s7, Scene7]];

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#111', fontFamily: FONT}}>
      {SCENES.map(([start, Comp], i) => {
        const from = Math.round(start * FPS);
        const end = i + 1 < SCENES.length ? Math.round(SCENES[i + 1][0] * FPS) : DURATION_FRAMES;
        return (
          <Sequence key={i} from={from} durationInFrames={end - from}>
            <SceneCtx.Provider value={from / FPS}><Comp /></SceneCtx.Provider>
          </Sequence>
        );
      })}
      <Audio src={staticFile('voice.mp3')} />
      {SFX.map(([name, at, vol], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={60}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
      <AbsoluteFill style={{background: '#000', opacity: interpolate(f, [DURATION_FRAMES - 24, DURATION_FRAMES - 1], [0, 1], {extrapolateLeft: 'clamp'}), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
