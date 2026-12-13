import React from 'react';
import {AbsoluteFill} from 'remotion';
import {A} from '../data/timeline';
import {useT, ramp, win, wob, mix, pop, vis} from '../lib/anim';
import {Character, LOOKS, extraLook} from '../components/Character';
import {TeaShop, MotionBG} from '../components/Backgrounds';
import {Badge, Bubble, Captions, Stamp, PopIn} from '../components/UI';
import {Icon} from '../components/Icons';
import {Cam, Shadow, Cut, Pill, Dim, head} from './common';
import {FONT, INK} from '../lib/theme';

export const CROWD: {x: number; y: number; sc: number; who: string; i?: number}[] = [
  {x: 470, y: 1500, sc: 0.62, who: 'e', i: 1}, {x: 590, y: 1500, sc: 0.62, who: 'e', i: 4}, {x: 710, y: 1500, sc: 0.62, who: 'e', i: 7},
  {x: 830, y: 1500, sc: 0.62, who: 'e', i: 8}, {x: 950, y: 1500, sc: 0.62, who: 'e', i: 11}, {x: 1030, y: 1530, sc: 0.7, who: 'jabbar'},
  {x: 520, y: 1730, sc: 0.8, who: 'e', i: 13}, {x: 700, y: 1740, sc: 0.85, who: 'latif'}, {x: 920, y: 1720, sc: 0.8, who: 'majid'},
];

export const Page: React.FC<{t: number; blur: number; word?: boolean}> = ({t, blur, word}) => (
  <div style={{position: 'absolute', left: 120, top: 520, width: 840, height: 820, background: '#F7E8C4', border: `6px solid ${INK}`, borderRadius: 14, transform: 'rotate(-3deg)', boxShadow: '0 16px 0 rgba(0,0,0,.3)'}}>
    {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: 60, right: 60, top: 260 + i * 100, height: 4, background: '#cdb98f'}} />)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 150, color: '#3b2a1a', filter: `blur(${blur}px)`, opacity: 0.35 + 0.65 * (1 - blur / 16)}}>আমানত</div>
    <div style={{position: 'absolute', left: 150, top: 40, width: 540, height: 190, borderRadius: '50%', background: 'radial-gradient(#8a5a2b, rgba(138,90,43,0))', opacity: 0.85 * (blur / 16)}} />
  </div>
);

export const Scene5: React.FC = () => {
  const t = useT();
  const p1 = t < A.s5_crowd;
  const shop1 = t >= A.s5_crowd && t < A.s5_env;
  const envCard = t >= A.s5_env && t < A.s5_match;
  const matchCard = t >= A.s5_match && t < A.s5_rub;
  const rub = t >= A.s5_rub && t < A.s5_still;
  const shop2 = t >= A.s5_still;
  const latifTalk = win(t, A.s5_latif, A.s5_box);
  const bubble = latifTalk;
  const noCap = bubble || p1 && t > A.s5_rumor - 0.2 || win(t, A.s5_nine, A.s5_jabbar) || envCard || matchCard || rub;
  const blur = 16 * (1 - ramp(t, A.s5_rub + 1.5, A.s5_word - 0.5));
  const arrive = (k: number) => pop(t, A.s5_crowd + 0.4 + k * 0.28, 14);

  const Crowd = ({still}: {still?: boolean}) => <>{CROWD.map((c, k) => {
    const look = c.who === 'jabbar' ? LOOKS.jabbar : c.who === 'latif' ? LOOKS.latif : c.who === 'majid' ? LOOKS.majid : extraLook(c.i ?? k);
    const a = still ? 1 : arrive(k);
    return <React.Fragment key={k}><Shadow x={c.x + (1 - a) * 500} y={c.y} w={200 * c.sc / 0.62 * 0.6} />
      <Character look={look} x={c.x + (1 - a) * 500} y={c.y} scale={c.sc * 1.35 / 1} mood={still ? 'surprised' : c.who === 'jabbar' || c.who === 'latif' ? 'sad' : 'worried'} talk={c.who === 'latif' && latifTalk} lookX={-1} seed={20 + k} /></React.Fragment>;
  })}</>;

  return (
    <AbsoluteFill>
      {p1 && <>
        <MotionBG t={t} c1="#3b2a4f" c2="#150d20" />
        {[0, 1, 2].map(i => <PopIn key={i} t={t} a={A.s5 + 0.4 + i * 1.1} b={A.s5_crowd} x={240 + i * 300} y={760 + (i % 2) * 120} rot={-8 + i * 8} float={10}><Icon n="rumor" s={260 + i * 40} /></PopIn>)}
        <Pill t={t} a={A.s5_rumor + 0.2} b={A.s5_rumor + 3.3} x={540} y={1180} text="চায়ের দোকান ডুবে যাচ্ছে" bg="#FFE066" fs={56} />
        <Pill t={t} a={A.s5_rumor + 3.3} b={A.s5_crowd - 0.2} x={540} y={1180} text="রাফি সবার টাকা তুলে নিচ্ছে" bg="#E85D75" color="#fff" fs={56} />
        <PopIn t={t} a={A.s5_rumor + 0.2} b={A.s5_crowd} x={540} y={1380} float={8}><Icon n="people" s={300} /></PopIn>
      </>}
      {(shop1 || shop2) && <Cam z={shop2 ? 1 + 0.2 * ramp(t, A.s5_still, A.s6 - 1) : 1} ox={250} oy={1000}>
        <TeaShop t={t} dusk stool={false} />
        <Crowd still={shop2} />
        <Shadow x={250} y={1640} w={320} />
        <Character look={LOOKS.rafiNoWatch} x={250} y={1640} mood={shop2 ? 'surprised' : t > A.s5_box ? 'sad' : 'worried'} armL={t > A.s5_box && t < A.s5_env ? 80 : 15} armR={shop2 ? 12 : 15} lookX={0.8} shake={shop2 ? 0 : 0} seed={1} />
        {t > A.s5_box && t < A.s5_env && <div style={{position: 'absolute', left: 120, top: 1020, width: 330, height: 130, background: '#8e969c', border: `6px solid ${INK}`, borderRadius: 14, transform: `scale(${pop(t, A.s5_box + 0.3)})`}}><div style={{position: 'absolute', left: -6, top: -40, width: 330, height: 46, background: '#a9b1b7', border: `6px solid ${INK}`, borderRadius: 10, transform: 'rotate(-12deg)', transformOrigin: 'left bottom'}} /></div>}
        {shop2 && <Dim o={0.3} />}
      </Cam>}
      {envCard && <>
        <MotionBG t={t} c1="#26324a" c2="#0c1220" />
        <PopIn t={t} a={A.s5_env} x={540} y={820} rot={-5} float={8}><Icon n="envelope" s={620} /></PopIn>
        <Stamp t={t} a={A.s5_env + 0.5} b={A.s5_match} x={560} y={1180} text="“৩২,০০০”" sub="খামের গায়ে পেনসিলে লেখা" color="#6b5a45" fs={110} />
      </>}
      {matchCard && <>
        <MotionBG t={t} c1="#1f3b32" c2="#08150f" />
        <PopIn t={t} a={A.s5_match} x={280} y={760}><Icon n="envelope" s={330} /></PopIn>
        <PopIn t={t} a={A.s5_match + 1.0} x={800} y={760}><Icon n="book" s={330} /></PopIn>
        <Pill t={t} a={A.s5_match + 0.6} b={A.s5_rub} x={280} y={1010} text="৩২,০০০ ৳" bg="#F4E4BC" fs={62} />
        <Pill t={t} a={A.s5_match + 1.6} b={A.s5_rub} x={800} y={1010} text="৩২,০০০ ৳" bg="#F7C6C6" fs={62} />
        <PopIn t={t} a={A.s5_match + 3.2} b={A.s5_rub} x={540} y={1230} float={6}><Icon n="check" s={260} /></PopIn>
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 150, color: '#fff', opacity: pop(t, A.s5_match + 2.4)}}>＝</div>
      </>}
      {rub && <>
        <MotionBG t={t} c1="#5b4636" c2="#1c140e" />
        <Page t={t} blur={blur} />
        {t < A.s5_word && <div style={{position: 'absolute', left: 250 + wob(t, 130, 1.1), top: 600, width: 230, height: 200, background: '#fff', border: `5px solid ${INK}`, borderRadius: 24, transform: 'rotate(-18deg)'}} />}
        {t < A.s5_word && <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><g fill="#fff" opacity={0.7}>{[0, 1, 2, 3].map(i => { const k = (t * 0.6 + i / 4) % 1; return <circle key={i} cx={760 + Math.sin(k * 9 + i) * 14} cy={1500 - k * 220} r={16 + k * 26} opacity={1 - k} />; })}</g></svg>}
        <Stamp t={t} a={A.s5_word} b={A.s5_still} x={540} y={1530} text="আমানত" sub="গচ্ছিত রাখা টাকা" color="#B8860B" fs={150} bg="#FFF6CC" />
      </>}
      <Cut t={t} at={A.s5_crowd} /><Cut t={t} at={A.s5_env} /><Cut t={t} at={A.s5_match} /><Cut t={t} at={A.s5_rub} /><Cut t={t} at={A.s5_still} d={0.12} />
      <Badge t={t} a={A.s5_crowd + 0.2} b={A.s5_nine} text="সন্ধ্যা · চায়ের দোকান" color="#5b4a7a" />
      <Stamp t={t} a={A.s5_nine} b={A.s5_jabbar} x={540} y={540} text="৯ জন আমানতকারী" color="#7B1E2B" icon={<Icon n="people" s={120} />} fs={70} />
      <Bubble t={t} a={A.s5_latif} b={A.s5_box} cx={620} baseY={1040} w={860} {...head(700, 1740, 0.85 * 1.35)} who="লতিফ চাচা" whoColor="#8B5E3C" fs={46}>বাবা, আমার ছয় হাজার পাঁচশো। চশমাটা বদলাইতে রাখছিলাম।</Bubble>
      <Captions t={t} hide={noCap} />
    </AbsoluteFill>
  );
};
