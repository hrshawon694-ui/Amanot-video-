import React from 'react';
import {AbsoluteFill} from 'remotion';
import {A} from '../data/timeline';
import {useT, ramp, win, wob, mix, pop, vis} from '../lib/anim';
import {Character, LOOKS} from '../components/Character';
import {TeaShop, Hospital, MotionBG} from '../components/Backgrounds';
import {Badge, Captions, Stamp, PopIn, Title} from '../components/UI';
import {Icon, Wad, Khata} from '../components/Icons';
import {Cam, Shadow, Cut, Pill, Dim} from './common';
import {FONT, INK} from '../lib/theme';

const Bar: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = ramp(t, a, a + 1.2);
  return (
    <div style={{position: 'absolute', left: 90, top: 1010, width: 900, height: 110, border: `6px solid ${INK}`, borderRadius: 30, background: '#fff', overflow: 'hidden', opacity: pop(t, a)}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${53.3 * k}%`, background: '#2E9E6B'}} />
      <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${46.7 * k}%`, background: '#D64545'}} />
      <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 48, color: '#fff'}}><span>জমা ৩২,০০০</span><span>বাকি ২৮,০০০</span></div>
    </div>
  );
};

export const Scene2: React.FC = () => {
  const t = useT();
  const p1 = t < A.s2_env;                       // bill
  const p2 = t >= A.s2_env && t < A.s2_rem;      // paid at counter
  const p3 = t >= A.s2_rem && t < A.s2_night;    // remaining + Friday
  const p4 = t >= A.s2_night && t < A.s2_smudge; // night, red book, nine names
  const p5 = t >= A.s2_smudge && t < A.s2_calc;  // smudged title close-up
  const p6 = t >= A.s2_calc && t < A.s2_pencil;  // calculator
  const p7 = t >= A.s2_pencil;                   // envelope mystery
  const noCap = win(t, A.s2_60 - 0.2, A.s2_env) || win(t, A.s2_32, A.s2_paid) || p3 || win(t, A.s2_nine, A.s2_smudge) || win(t, A.s2_sum, A.s2_pencil) || win(t, A.s2_smudge, A.s2_smudge + 3);

  return (
    <AbsoluteFill>
      {p1 && <>
        <MotionBG t={t} c1="#1f4e6b" c2="#0a1f2d" />
        <PopIn t={t} a={A.s2 + 0.2} x={540} y={640} float={8}><Icon n="hospital" s={380} /></PopIn>
        <Stamp t={t} a={A.s2_60 - 0.2} b={A.s2_env} x={540} y={1050} text="৬০,০০০ ৳" sub="হাসপাতালের মোট বিল" fs={120} color="#D64545" />
      </>}
      {p2 && <Cam z={1.04} ox={380} oy={950}>
        <Hospital t={t} />
        <Shadow x={380} y={1560} />
        <Character look={LOOKS.rafi} x={380} y={1560} mood={t > A.s2_32 ? 'neutral' : 'worried'} armL={t > A.s2_paid - 1 ? 70 : 25} propL={t > A.s2_env && t < A.s2_paid ? <Wad /> : undefined} seed={1} />
      </Cam>}
      {p2 && <>
        <PopIn t={t} a={A.s2_env + 0.4} b={A.s2_32} x={720} y={760} rot={-8} float={10}><Icon n="envelope" s={300} /></PopIn>
        <Stamp t={t} a={A.s2_32} b={A.s2_paid} x={600} y={700} text="৩২,০০০ ৳" sub="খামের ভেতরে" fs={110} color="#2E9E6B" />
        <PopIn t={t} a={A.s2_paid} b={A.s2_rem} x={760} y={1000} float={6}><Icon n="check" s={220} /></PopIn>
      </>}
      {p3 && <>
        <MotionBG t={t} c1="#4a1f26" c2="#1c0a0d" />
        <Bar t={t} a={A.s2_rem} />
        <Pill t={t} a={A.s2_rem + 0.3} b={A.s2_night} x={540} y={780} text="মোট বিল ৬০,০০০ ৳" bg="#FFE066" fs={60} />
        <PopIn t={t} a={A.s2_fri} b={A.s2_night} x={540} y={1450}><Icon n="calendar" s={300} label="শুক্র" /></PopIn>
        <PopIn t={t} a={A.s2_fri + 0.5} b={A.s2_night} x={700} y={1330} float={6}><Icon n="warn" s={130} /></PopIn>
      </>}
      {p4 && <Cam z={1.04} ox={400} oy={950}>
        <TeaShop t={t} dusk stool={false} />
        <Shadow x={400} y={1560} />
        <Character look={LOOKS.rafi} x={400} y={1560} mood="think" armL={t > A.s2_book ? 50 : 15} propL={t > A.s2_book ? <Khata r={-50} /> : undefined} seed={1} />
      </Cam>}
      {p4 && <>
        <Badge t={t} a={A.s2_night + 0.2} b={A.s2_book - 0.2} text="রাত · দোকান বন্ধ" color="#3b3b6b" />
        <PopIn t={t} a={A.s2_book} b={A.s2_smudge} x={800} y={900} rot={8} float={8}><Icon n="book" s={300} /></PopIn>
        <Stamp t={t} a={A.s2_nine} b={A.s2_range} x={540} y={480} text="৯ জনের নাম" color="#7B1E2B" icon={<Icon n="people" s={130} />} />
        <Stamp t={t} a={A.s2_range} b={A.s2_smudge - 0.2} x={540} y={480} text="২,০০০ ৳ — ১২,০০০ ৳" sub="নামের পাশে অঙ্ক" color="#2E9E6B" fs={70} />
      </>}
      {p5 && <>
        <MotionBG t={t} c1="#5b4636" c2="#1c140e" />
        <div style={{position: 'absolute', left: 120, top: 520, width: 840, height: 820, background: '#F7E8C4', border: `6px solid ${INK}`, borderRadius: 14, transform: `rotate(-3deg) scale(${pop(t, A.s2_smudge)})`, boxShadow: '0 16px 0 rgba(0,0,0,.3)'}}>
          {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: 60, right: 60, top: 250 + i * 100, height: 4, background: '#cdb98f'}} />)}
          <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 130, color: '#3b2a1a', filter: `blur(${16 - 8 * 0}px)`, opacity: 0.5}}>আমানত</div>
          <div style={{position: 'absolute', left: 150, top: 40, width: 540, height: 190, borderRadius: '50%', background: 'radial-gradient(#8a5a2b, rgba(138,90,43,0))', opacity: 0.85}} />
        </div>
        <Stamp t={t} a={A.s2_smudge + 0.6} b={A.s2_calc - 0.2} x={540} y={1500} text="চায়ের দাগে ধেবড়ে গেছে" color="#7B1E2B" fs={58} />
      </>}
      {p6 && <>
        <MotionBG t={t} c1="#26324a" c2="#0c1220" />
        <div style={{position: 'absolute', left: 270, top: 520, width: 540, height: 900, background: '#222', border: `6px solid ${INK}`, borderRadius: 60, transform: `scale(${pop(t, A.s2_calc)})`}}>
          <div style={{margin: 30, height: 220, background: '#8fd3f4', borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: 24, fontFamily: FONT, fontWeight: 700, fontSize: 96, color: INK}}>
            {t < A.s2_sum ? '৯৫০০ + ৬৫০০…' : '৩২,০০০'}
          </div>
          {Array.from({length: 12}).map((_, i) => <div key={i} style={{position: 'absolute', left: 38 + (i % 3) * 160, top: 300 + Math.floor(i / 3) * 140, width: 130, height: 110, borderRadius: 30, background: i === 11 ? '#F28C28' : '#444'}} />)}
        </div>
        <Stamp t={t} a={A.s2_sum} b={A.s2_pencil - 0.2} x={540} y={1560} text="মোট ৩২,০০০ ৳" color="#2E9E6B" fs={86} />
      </>}
      {p7 && <>
        <MotionBG t={t} c1="#101418" c2="#000" />
        <PopIn t={t} a={A.s2_pencil} x={540} y={820} rot={-6} float={10}><Icon n="envelope" s={560} /></PopIn>
        <PopIn t={t} a={A.s2_pencil + 1.2} x={600} y={940} rot={-6}><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 110, color: '#7a6a55', filter: 'blur(9px)', opacity: 0.8}}>৩২,০০০</div></PopIn>
        <PopIn t={t} a={A.s2_pencil + 2.2} x={540} y={1300} float={12}><Icon n="question" s={170} /></PopIn>
      </>}
      <Cut t={t} at={A.s2_env} /><Cut t={t} at={A.s2_rem} /><Cut t={t} at={A.s2_night} /><Cut t={t} at={A.s2_smudge} /><Cut t={t} at={A.s2_calc} /><Cut t={t} at={A.s2_pencil} />
      <Captions t={t} hide={noCap} />
    </AbsoluteFill>
  );
};
