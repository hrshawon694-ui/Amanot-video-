import React from 'react';
import {AbsoluteFill} from 'remotion';
import {A} from '../data/timeline';
import {useT, ramp, win, wob, mix} from '../lib/anim';
import {Character, LOOKS, extraLook} from '../components/Character';
import {BananaMarket, CobblerShed, RickshawStand, Rickshaw} from '../components/Backgrounds';
import {Badge, Bubble, Captions, Stamp, PopIn} from '../components/UI';
import {Icon, Khata, Banana, Shoe} from '../components/Icons';
import {Cam, Shadow, Cut, Pill, head} from './common';

const Rafi: React.FC<{x: number; mood?: any; talk?: boolean; arm?: number; seed?: number}> = ({x, mood = 'neutral', talk, arm = 60, seed = 1}) => (
  <><Shadow x={x} y={1600} w={300} /><Character look={LOOKS.rafiNoWatch} x={x} y={1600} mood={mood} talk={talk} armL={arm} propL={<Khata r={-arm} />} armR={10} seed={seed} /></>
);

export const Scene4: React.FC = () => {
  const t = useT();
  const loc1 = t < A.s4_latif, loc2 = t >= A.s4_latif && t < A.s4_stand, loc3 = t >= A.s4_stand;
  const majidTalk = win(t, A.s4_majid, A.s4_latif);
  const jabTalk = win(t, A.s4_jabbar, A.s4_conf);
  const rafiTalk = win(t, A.s4_loud, A.s4_jabbar) || win(t, A.s4_conf, A.s4_walk);
  const walk = ramp(t, A.s4_walk + 1.0, A.s4_walk + 5.5);
  const bubbleOn = majidTalk || jabTalk || rafiTalk || win(t, A.s4_conf, A.s4_walk);
  const stampWin = win(t, A.s4_95, A.s4_majid) || win(t, A.s4_latif_q, A.s4_silent);

  return (
    <AbsoluteFill>
      {loc1 && <Cam z={1.03} ox={540} oy={1000}>
        <BananaMarket t={t} />
        <Shadow x={820} y={1600} w={340} />
        <Character look={LOOKS.majid} x={820} y={1600} mood={majidTalk ? 'sad' : 'neutral'} talk={majidTalk} armL={t < A.s4_ask + 2 ? 120 + wob(t, 4, 1) : 14} propL={t < A.s4_ask + 2 ? <Banana /> : undefined} armR={12} seed={5} />
        <Rafi x={280} talk={false} arm={t > A.s4_ask ? 85 : 40} mood={t > A.s4_majid ? 'worried' : 'neutral'} />
      </Cam>}
      {loc2 && <Cam z={1.03} ox={540} oy={1000}>
        <CobblerShed t={t} />
        <Shadow x={800} y={1600} w={340} />
        <Character look={LOOKS.latif} sit x={800} y={1600 - 10} mood={t > A.s4_latif_q ? 'worried' : 'neutral'} armL={t < A.s4_latif_q + 2 ? 50 + wob(t, 16, 2) : 20} propL={t < A.s4_latif_q + 2 ? <Shoe /> : undefined} armR={12} seed={6} />
        <Rafi x={280} arm={t > A.s4_latif_q - 2 ? 85 : 40} mood="neutral" />
      </Cam>}
      {loc3 && <Cam z={1.02}>
        <RickshawStand t={t} noRickshaw />
        <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><Rickshaw x={mix(60, -520, walk)} y={1330} s={1.1} /></svg>
        {[0, 1, 2, 3, 4].map(i => <React.Fragment key={i}><Character look={extraLook(i + 2)} x={90 + i * 190} y={1380 + (i % 2) * 14} scale={0.78} sit mood={i === 2 ? 'surprised' : 'neutral'} seed={10 + i} /></React.Fragment>)}
        <Shadow x={820} y={1650} w={300} />
        <Character look={LOOKS.jabbar} x={mix(820, 1300, walk)} y={1650} mood="sad" talk={jabTalk} armL={12} armR={walk > 0 ? 40 : 12} flip={walk > 0} seed={7} />
        <Rafi x={mix(300, 300, 0)} talk={rafiTalk} arm={t > A.s4_loud ? 85 : 40} mood={t > A.s4_conf ? 'worried' : 'firm'} />
      </Cam>}
      <Cut t={t} at={A.s4} /><Cut t={t} at={A.s4_latif} /><Cut t={t} at={A.s4_stand} />
      <Badge t={t} a={A.s4 + 0.2} b={A.s4_ask} text="সোমবার সকাল · কলার আড়ত" color="#8FBF4D" />
      <Badge t={t} a={A.s4_latif + 0.2} b={A.s4_latif_q - 0.3} text="জুতার ছাউনি" color="#3b8f7f" />
      <Badge t={t} a={A.s4_stand + 0.2} b={A.s4_loud - 0.3} text="রিকশা স্ট্যান্ড" color="#E85D4A" />
      <Stamp t={t} a={A.s4_95} b={A.s4_majid} x={820} y={620} text="৯,৫০০ ৳" sub="ভ্যানচালক মজিদ" color="#2E9E6B" fs={84} />
      <Stamp t={t} a={A.s4_latif_q} b={A.s4_silent} x={800} y={620} text="৬,৫০০ ৳" sub="মুচি লতিফ" color="#8B5E3C" fs={84} />
      <Bubble t={t} a={A.s4_majid} b={A.s4_latif} cx={780} baseY={700} w={760} {...head(820, 1600)} who="মজিদ ভাই" whoColor="#F28C28">বাবা আগে সুস্থ হোক, তারপর কথা কইমু।</Bubble>
      <Bubble t={t} a={A.s4_jabbar} b={A.s4_conf} cx={640} baseY={680} w={880} {...head(mix(820, 820, 0), 1650)} who="জব্বার চাচা" whoColor="#2f8f55" fs={46}>ওইডা মাইয়ার স্কুলের ভর্তির টাকা। তোমার বাবা কইছিল, এই টাকায় কেউ হাত দিব না।</Bubble>
      <Bubble t={t} a={A.s4_conf} b={A.s4_walk} cx={400} baseY={720} w={640} {...head(300, 1600)} who="রাফি" whoColor="#3D85C6">বাবা তো আমাকে এসব কিছুই বলেননি।</Bubble>
      <Bubble t={t} a={A.s4_loud + 0.2} b={A.s4_jabbar} cx={400} baseY={720} w={700} {...head(300, 1600)} who="রাফি" whoColor="#3D85C6" fs={46}>“চাচা, আপনার বারো হাজার টাকা আজকেই লাগবে।”</Bubble>
      <Captions t={t} hide={bubbleOn || stampWin} />
    </AbsoluteFill>
  );
};
