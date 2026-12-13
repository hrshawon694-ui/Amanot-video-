import React from 'react';
import {AbsoluteFill} from 'remotion';
import {A} from '../data/timeline';
import {useT, ramp, win, wob, mix, pop, vis} from '../lib/anim';
import {Character, LOOKS} from '../components/Character';
import {TeaShop, Home, Blanket, MotionBG} from '../components/Backgrounds';
import {Badge, Bubble, Captions, Stamp, PopIn, Title} from '../components/UI';
import {Icon, Cup} from '../components/Icons';
import {Cam, Shadow, Sepia, Cut, Pill, head} from './common';

export const Scene1: React.FC = () => {
  const t = useT();
  const intro = t < A.s1_station;
  const shop = t >= A.s1_station && t < A.s1_bus;
  const flow = t >= A.s1_bus && t < A.s1_home;
  const home = t >= A.s1_home;
  const flash = win(t, A.s1_fall, A.s1_bus);
  const glance = win(t, A.s1_stool, A.s1_weeks + 1) ? 1 : 0;
  const talking = win(t, A.s1_words, A.s1_words + 3);
  const noCap = win(t, 0.2, 4.2) || win(t, A.s1_weeks, A.s1_fall) || flow || win(t, A.s1_hand, A.s2) ;

  return (
    <AbsoluteFill>
      {intro && <>
        <MotionBG t={t} />
        <PopIn t={t} a={0.3} b={4.2} x={540} y={700}><Icon n="book" s={320} /></PopIn>
        <div style={{position: 'absolute', left: 0, right: 0, top: 900, transform: `scale(${pop(t, 0.7)})`, opacity: vis(t, 0.7, 4.2, 0.3)}}><Title fs={128} color="#FFD23F">আমানতের খাতা</Title></div>
        <PopIn t={t} a={4.4} b={A.s1_market} x={540} y={760} float={14}><Icon n="question" s={320} /></PopIn>
        <PopIn t={t} a={5.0} b={A.s1_market} x={250} y={1010} rot={-12} float={10}><Icon n="taka" s={190} /></PopIn>
        <PopIn t={t} a={5.4} b={A.s1_market} x={830} y={1010} rot={12} float={10}><Icon n="taka" s={190} /></PopIn>
        <PopIn t={t} a={A.s1_market} x={540} y={900} float={8}><Icon n="people" s={520} /></PopIn>
      </>}

      {(shop || flow) && !flow && (
        <Cam z={1 + 0.1 * ramp(t, A.s1_rafi, A.s1_fall)} ox={400} oy={950} shake={flash ? 14 * (1 - ramp(t, A.s1_fall + 0.2, A.s1_fall + 1.8)) : 0}>
          <TeaShop t={t} />
          {glance === 1 && <div style={{position: 'absolute', left: 770, top: 1300, width: 220, height: 280, border: '6px dashed #FFE066', borderRadius: 30, opacity: 0.8 + wob(t, 0.2, 2)}} />}
          {!flash && <><Shadow x={400} y={1560} /><Character look={LOOKS.rafi} x={400} y={1560} mood={t < A.s1_rafi ? 'neutral' : 'sad'} lookX={glance * 1.2} armL={30 + wob(t, 14, 1.6)} propL={<Cup />} armR={10 + wob(t, 10, 1.6, 1)} seed={1} /></>}
          {flash && <><Shadow x={700} y={1520} w={520} /><Character look={LOOKS.baba} x={940} y={1480} rot={-85} mood="surprised" float={false} seed={2} /></>}
          {flash && <Sepia />}
        </Cam>
      )}
      {flow && <>
        <MotionBG t={t} c1="#3a2a4a" c2="#17101f" />
        <Pill t={t} a={A.s1_bus} b={A.s1_home} x={230} y={640} text="ঢাকা" bg="#9cc7e6" />
        <Pill t={t} a={A.s1_bus + 0.4} b={A.s1_home} x={850} y={640} text="ময়মনসিংহ" bg="#FFD23F" />
        <PopIn t={t} a={A.s1_bus + 0.2} b={A.s1_home} x={230} y={880}><Icon n="hospital" s={230} /></PopIn>
        <PopIn t={t} a={A.s1_bus + 1.0} b={A.s1_home} x={230} y={880}><Icon n="cross" s={140} /></PopIn>
        <div style={{position: 'absolute', left: mix(230, 850, ramp(t, A.s1_bus + 1.2, A.s1_home - 0.2)), top: 1120, transform: 'translate(-50%,-50%)', opacity: pop(t, A.s1_bus + 1.2)}}><Icon n="bus" s={260} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center', opacity: ramp(t, A.s1_bus + 1.2, A.s1_bus + 1.6)}}><Icon n="arrow" s={200} /></div>
      </>}
      {home && <Cam z={1.02}>
        <Home t={t} />
        <Shadow x={540} y={1190} w={700} />
        <Character look={LOOKS.baba} bust x={540} y={1477} mood="sad" talk={talking} armL={6} armR={talking ? 30 + wob(t, 8, 2) : 14} seed={3} />
        <Blanket />
      </Cam>}

      <Cut t={t} at={A.s1_station} /><Cut t={t} at={A.s1_bus} /><Cut t={t} at={A.s1_home} d={0.3} />
      <Badge t={t} a={A.s1_station + 0.2} b={A.s1_rafi - 0.4} text="ময়মনসিংহ · স্টেশন রোড · ভোর" />
      <Stamp t={t} a={A.s1_weeks} b={A.s1_fall - 0.2} x={540} y={560} text="৩ সপ্তাহ আগে" color="#7B1E2B" icon={<Icon n="calendar" s={100} label="৩" />} />
      <Stamp t={t} a={A.s1_hand} b={A.s1_words - 0.2} x={330} y={760} text="ডান হাত অচল" color="#D64545" rot={-8} fs={60} />
      <Bubble t={t} a={A.s1_words} b={A.s2 - 0.3} cx={540} baseY={700} w={760} {...head(540, 1477)} who="বাবা">ক… থা… ব… ল…</Bubble>
      <Captions t={t} hide={noCap} />
    </AbsoluteFill>
  );
};
