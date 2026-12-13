import React from 'react';
import {AbsoluteFill} from 'remotion';
import {A} from '../data/timeline';
import {useT, ramp, win, wob, mix} from '../lib/anim';
import {Character, LOOKS} from '../components/Character';
import {Home, Blanket} from '../components/Backgrounds';
import {Badge, Bubble, Captions, PopIn} from '../components/UI';
import {Icon, Khata, Cloth} from '../components/Icons';
import {Cam, Shadow, Cut, head} from './common';

export const Scene3: React.FC = () => {
  const t = useT();
  const babaTalk = win(t, A.s3_baba, A.s3_nod);
  const rafiTalk = win(t, A.s3_nod, A.s3_eyes);
  const reach = ramp(t, A.s3_hand, A.s3_hand + 1.5);
  const eyes = t >= A.s3_eyes;
  const leave = ramp(t, A.s3_cover + 2.2, A.s3_cover + 5.5);
  const rafiX = mix(890, 1320, leave);
  const bubbleOn = win(t, A.s3_ask, A.s3_hand) || babaTalk || rafiTalk;
  const babaArm = eyes ? 34 + wob(t, 22, 1) : 14 + 56 * reach + (reach > 0.99 ? wob(t, 5, 3) : 0);

  return (
    <AbsoluteFill>
      <Cam z={1 + 0.12 * ramp(t, A.s3_cover + 1, A.s4 - 1)} ox={420} oy={1000}>
        <Home t={t} />
        <Shadow x={540} y={1190} w={700} />
        <Character look={LOOKS.baba} bust x={540} y={1477} mood={eyes ? 'sad' : 'worried'} talk={babaTalk} closed={eyes && !babaTalk} armL={6} armR={babaArm} rot={eyes ? wob(t, 2, 0.4) : 0} seed={3} />
        <Blanket />
        <Shadow x={190} y={1620} w={300} />
        <Character look={LOOKS.ma} x={190} y={1620} mood={eyes ? 'sad' : 'neutral'} armR={96 + wob(t, 3, 1)} propR={<Cloth />} armL={8} seed={4} />
        {t < A.s3_cover + 5.5 && <><Shadow x={rafiX} y={1620} w={300} />
          <Character look={LOOKS.rafiNoWatch} x={rafiX} y={1620} mood={rafiTalk ? 'happy' : t > A.s3_hand ? 'worried' : 'neutral'} talk={rafiTalk} armL={t > A.s3_ask ? 70 : 25} propL={<Khata r={-70} />} armR={10} flip={leave > 0} seed={1} /></>}
      </Cam>
      <Cut t={t} at={A.s3} />
      <Badge t={t} a={A.s3 + 0.2} b={A.s3_ma - 0.3} text="পরদিন সকাল · বাড়ি" color="#8B5E3C" />
      <Bubble t={t} a={A.s3_ask + 1.2} b={A.s3_hand} cx={760} baseY={760} w={520} {...head(890, 1620)} think who="রাফি" whoColor="#3D85C6">
        <Icon n="notes" s={110} /><Icon n="arrow" s={80} /><Icon n="calendar" s={110} label="শুক্র" />
      </Bubble>
      <Bubble t={t} a={A.s3_baba} b={A.s3_nod} cx={540} baseY={640} w={700} {...head(540, 1477)} who="বাবা" whoColor="#7B1E2B" fs={64}>আ… মা… ত…</Bubble>
      <Bubble t={t} a={A.s3_nod} b={A.s3_eyes} cx={620} baseY={740} w={820} {...head(890, 1620)} who="রাফি" whoColor="#3D85C6" fs={50}>“আদায়, জি বাবা, করে নেব, আপনি কিছু ভাববেন না।”</Bubble>
      <PopIn t={t} a={A.s3_eyes + 0.6} b={A.s3_cover} x={540} y={640} float={10}><Icon n="question" s={170} /></PopIn>
      <Captions t={t} hide={bubbleOn} />
    </AbsoluteFill>
  );
};
