import React from 'react';
import {AbsoluteFill} from 'remotion';
import {A} from '../data/timeline';
import {useT, ramp, win, wob, mix, pop} from '../lib/anim';
import {Character, LOOKS, extraLook} from '../components/Character';
import {TeaShop, MotionBG} from '../components/Backgrounds';
import {Badge, Bubble, Captions, Stamp, PopIn} from '../components/UI';
import {Icon, Khata, Cloth} from '../components/Icons';
import {Cam, Shadow, Cut, Pill, Dim, head} from './common';
import {CROWD} from './Scene5';
import {FONT, INK} from '../lib/theme';

export const Scene6: React.FC = () => {
  const t = useT();
  const sign = t >= A.s6_sign;
  const rafiTalk = win(t, A.s6_line, A.s6_jab);
  const majidTalk = win(t, A.s6_mq, A.s6_sign);
  const jabMove = ramp(t, A.s6_jab, A.s6_jab + 3);
  const shutter = ramp(t, A.s6_shutter, A.s6_shutter + 1.4) * (1 - ramp(t, A.s6_decide, A.s6_decide + 0.8));
  const bubbleOn = win(t, A.s6, A.s6_shutter) || rafiTalk || win(t, A.s6_jline, A.s6_majid) || majidTalk;
  const hasWatch = t < A.s6_watch + 0.8;

  const Crowd = () => <>{CROWD.map((c, k) => {
    const look = c.who === 'jabbar' ? LOOKS.jabbar : c.who === 'latif' ? LOOKS.latif : c.who === 'majid' ? LOOKS.majid : extraLook(c.i ?? k);
    let x = c.x, y = c.y, sc = c.sc;
    if (c.who === 'jabbar') { x = mix(c.x, 760, jabMove); y = mix(c.y, 1740, jabMove); sc = mix(c.sc, 0.85, jabMove); }
    return <React.Fragment key={k}><Shadow x={x} y={y} w={190} />
      <Character look={look} x={x} y={y} scale={sc * 1.35} mood={c.who === 'majid' && majidTalk ? 'happy' : c.who === 'jabbar' && jabMove > 0.9 ? 'happy' : 'neutral'} talk={c.who === 'majid' && majidTalk} lookX={-1} seed={20 + k} /></React.Fragment>;
  })}</>;

  return (
    <AbsoluteFill>
      {!sign && <Cam z={1 + 0.08 * ramp(t, A.s6_decide, A.s6_line)} ox={250} oy={1000}>
        <TeaShop t={t} dusk stool={false} />
        <Crowd />
        <Shadow x={250} y={1640} w={320} />
        <Character look={hasWatch ? LOOKS.rafi : LOOKS.rafiNoWatch} x={250} y={1640}
          mood={t < A.s6_decide ? 'think' : rafiTalk ? 'firm' : 'neutral'} talk={rafiTalk}
          armL={t > A.s6_decide ? 70 : 12} propL={t > A.s6_decide && t < A.s6_watch ? <Khata r={-70} /> : undefined} armR={t > A.s6_watch - 1 && t < A.s6_watch + 1 ? 70 : 12} seed={1} />
        {t >= A.s6_watch && <>
          <PopIn t={t} a={A.s6_watch} x={430} y={1075}><Icon n="book" s={150} /></PopIn>
          <PopIn t={t} a={A.s6_watch + 0.4} x={560} y={1090}><Icon n="watch" s={110} /></PopIn>
          <PopIn t={t} a={A.s6_watch + 0.8} x={670} y={1085}><Icon n="phone" s={110} /></PopIn>
        </>}
        {shutter > 0 && <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 1050 * shutter, background: 'repeating-linear-gradient(#9aa3a8 0 34px, #7b848a 34px 40px)', borderBottom: `8px solid ${INK}`}} />}
        {t < A.s6_come && <Dim o={0.0} />}
      </Cam>}
      {sign && <>
        <MotionBG t={t} c1="#1f3b32" c2="#08150f" />
        <Pill t={t} a={A.s6_sign} b={A.s7} x={540} y={420} text="নতুন পাতা · নয়জনের সই" bg="#FFE066" fs={58} />
        <div style={{position: 'absolute', left: 120, top: 560, width: 840, height: 840, background: '#F7E8C4', border: `6px solid ${INK}`, borderRadius: 14, opacity: pop(t, A.s6_sign + 0.2)}}>
          {Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: 40 + (i % 3) * 260, top: 40 + Math.floor(i / 3) * 260, width: 230, height: 230, border: `4px dashed #b89c6a`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 44, color: '#6b5a45', flexDirection: 'column'}}>
            <span style={{opacity: 0.7}}>{['জব্বার', 'মজিদ', 'লতিফ', '', '', '', '', '', ''][i]}</span>
            <div style={{transform: `scale(${pop(t, A.s6_sign + 0.8 + i * 0.5)})`}}><Icon n="check" s={120} /></div>
          </div>)}
        </div>
        <Stamp t={t} a={A.s6_sign + 5.2} b={A.s7} x={540} y={1560} text="প্রত্যেকের সই ✓" color="#2E9E6B" fs={76} />
      </>}
      <Cut t={t} at={A.s6} /><Cut t={t} at={A.s6_sign} />
      <Bubble t={t} a={A.s6_come} b={A.s6_shutter} cx={460} baseY={860} w={760} {...head(250, 1640)} think who="রাফি" whoColor="#3D85C6">কাল আসুন, দেখছি।</Bubble>
      <PopIn t={t} a={A.s6_shutter - 0.2} b={A.s6_decide - 0.4} x={880} y={720}><Icon n="cross" s={170} /></PopIn>
      <Bubble t={t} a={A.s6_line} b={A.s6_jab} cx={470} baseY={880} w={860} {...head(250, 1640)} who="রাফি" whoColor="#3D85C6" fs={44}>আপনাদের টাকা আমি না বুঝে হাসপাতালে দিয়ে ফেলেছি। চল্লিশ দিনের মধ্যে প্রতিটা টাকা ফেরত পাবেন, আপনাদের সামনেই খাতায় লিখে রাখব।</Bubble>
      <PopIn t={t} a={A.s6_40} b={A.s6_jab} x={950} y={560} float={8}><Icon n="calendar" s={170} label="৪০" /></PopIn>
      <Bubble t={t} a={A.s6_jline + 0.3} b={A.s6_majid} cx={760} baseY={1020} w={700} {...head(760, 1740, 0.85 * 1.35)} who="জব্বার চাচা" whoColor="#2f8f55" fs={46}>আগে লতিফ চাচাকে দিন।</Bubble>
      <Bubble t={t} a={A.s6_mq} b={A.s6_sign} cx={700} baseY={1000} w={800} {...head(920, 1720, 0.8 * 1.35)} who="মজিদ ভাই" whoColor="#F28C28" fs={44}>“ঠিক আছে, আমারটা পরে দিও, কিন্তু খাতায় লেখাটা আজই হোক।”</Bubble>
      <Captions t={t} hide={bubbleOn || sign} />
    </AbsoluteFill>
  );
};
