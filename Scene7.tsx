import React from 'react';
import {AbsoluteFill} from 'remotion';
import {A, DURATION_SEC} from '../data/timeline';
import {useT, ramp, win, wob, mix, pop, vis} from '../lib/anim';
import {Character, LOOKS, extraLook} from '../components/Character';
import {TeaShop, MotionBG, Courtyard, Hospital} from '../components/Backgrounds';
import {Badge, Bubble, Captions, Stamp, PopIn} from '../components/UI';
import {Icon, Wad, Khata} from '../components/Icons';
import {Cam, Shadow, Cut, Pill, Dim, head} from './common';
import {Page} from './Scene5';
import {FONT, INK} from '../lib/theme';

const BABA_OK = {...LOOKS.baba, acc: ['beardS']};
const Card: React.FC<{t: number; a: number; y: number; icon: string; title: string; bg: string}> = ({t, a, y, icon, title, bg}) => (
  <div style={{position: 'absolute', left: 150, top: y, width: 780, height: 170, background: bg, border: `6px solid ${INK}`, borderRadius: 34, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px', fontFamily: FONT, fontWeight: 700, fontSize: 62, color: INK, transform: `scale(${pop(t, a)})`, boxShadow: '0 10px 0 rgba(0,0,0,.3)'}}>
    <Icon n={icon} s={110} />{title}
  </div>
);
const Down: React.FC<{t: number; a: number; y: number}> = ({t, a, y}) => <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: pop(t, a), transform: 'rotate(90deg)'}}><Icon n="arrow" s={90} /></div>;

export const Scene7: React.FC = () => {
  const t = useT();
  const part = t < A.s7_yard ? 1 : t < A.s7_hosp ? 2 : t < A.s7_envs ? 3 : t < A.s7_done ? 4 : t < A.s7_baba ? 5 : t < A.s7_lock ? 6 : t < A.s7_today ? 7 : t < A.s7_quote ? 8 : t < A.s7_final ? 9 : 10;
  const handed = t > A.s7_wed + 5;
  const babaTalk = win(t, A.s7_baba_q, A.s7_lock);
  const blur = 16 * (1 - ramp(t, A.s7_quote, A.s7_final - 1));
  const noCap = part === 1 && t > A.s7_14 - 0.2 || (part === 2 && win(t, A.s7_wed, A.s7_wed + 5)) || (part === 3 && win(t, A.s7_hosp + 0.2, A.s7_envs)) || part === 4 || part === 5 || babaTalk || (part === 7 && t > A.s7_first) || part === 9 || part === 10;
  const done = ramp(t, A.s7_done + 0.3, A.s7_done + 2.6);
  const babaIn = pop(t, A.s7_baba, 14);

  return (
    <AbsoluteFill>
      {part === 1 && <>
        <MotionBG t={t} c1="#3b2a1a" c2="#150d06" />
        <PopIn t={t} a={A.s7 + 0.2} x={300} y={760} rot={-8} float={8}><Icon n="watch" s={250} /></PopIn>
        <PopIn t={t} a={A.s7 + 0.9} x={780} y={760} rot={8} float={8}><Icon n="phone" s={250} /></PopIn>
        <PopIn t={t} a={A.s7 + 1.6} x={540} y={1010}><Icon n="arrow" s={130} /></PopIn>
        <Stamp t={t} a={A.s7_14} b={A.s7_yard} x={540} y={1280} text="১৪,০০০ ৳" sub="ঘড়ি আর ফোন বিক্রি" color="#2E9E6B" fs={120} />
      </>}
      {part === 2 && <Cam z={1.03} ox={540} oy={1000}>
        <Courtyard t={t} />
        <Shadow x={620} y={1640} w={300} /><Character look={LOOKS.jabbar} x={620} y={1640} mood={handed ? 'happy' : 'sad'} armR={handed ? 70 : 12} seed={7} />
        <Shadow x={920} y={1640} w={240} /><Character look={LOOKS.lipi} x={920} y={1640} scale={1.1} mood={handed ? 'happy' : 'sad'} seed={8} />
        <Shadow x={290} y={1640} w={300} /><Character look={LOOKS.rafiNoWatch} x={mix(-100, 290, pop(t, A.s7_yard, 18))} y={1640} mood="neutral" armL={handed ? 12 : 80} propL={!handed ? <Wad /> : undefined} seed={1} />
      </Cam>}
      {part === 2 && <>
        <Badge t={t} a={A.s7_yard + 0.2} b={A.s7_wed - 0.3} text="জব্বার চাচার বাড়ির উঠোন" color="#C2703D" fs={40} />
        <Stamp t={t} a={A.s7_wed} b={A.s7_wed + 5} x={540} y={520} text="ভর্তির শেষ তারিখ" sub="বুধবার" color="#D64545" icon={<Icon n="calendar" s={110} label="বুধ" />} />
        <PopIn t={t} a={A.s7_wed + 5.2} b={A.s7_hosp} x={620} y={820} float={8}><Icon n="heart" s={170} /></PopIn>
        <PopIn t={t} a={A.s7_wed + 5.0} b={A.s7_hosp} x={450} y={1120} float={6}><Icon n="check" s={140} /></PopIn>
      </>}
      {part === 3 && <Cam z={1.04} ox={380} oy={1000}>
        <Hospital t={t} />
        <Shadow x={380} y={1620} w={300} />
        <Character look={LOOKS.rafiNoWatch} x={380} y={1620} mood={t > A.s7_hosp + 2 ? 'sad' : 'neutral'} armL={t > A.s7_hosp + 3.5 ? 80 : 30} propL={t > A.s7_hosp + 3.5 ? <Icon n="pen" s={70} /> as any : undefined} seed={1} />
      </Cam>}
      {part === 3 && <>
        <Stamp t={t} a={A.s7_hosp + 0.2} b={A.s7_hosp + 3.3} x={640} y={640} text="২,০০০ ৳ জমা" color="#2E9E6B" fs={80} />
        <Stamp t={t} a={A.s7_hosp + 3.5} b={A.s7_envs} x={640} y={640} text="বাকিটা কিস্তিতে" sub="কাগজে সই" color="#7B1E2B" fs={76} icon={<Icon n="pen" s={90} />} />
      </>}
      {part === 4 && <>
        <MotionBG t={t} c1="#26324a" c2="#0c1220" />
        <Pill t={t} a={A.s7_envs} b={A.s7_done} x={540} y={330} text="প্রতি সন্ধ্যার হিসাব" bg="#FFE066" fs={56} />
        <Card t={t} a={A.s7_envs + 0.3} y={450} icon="notes" title="সারাদিনের আয়" bg="#BFE8C4" />
        <Down t={t} a={A.s7_envs + 1.6} y={640} />
        <Card t={t} a={A.s7_envs + 2.0} y={780} icon="cross" title="খরচ বাদ" bg="#F7C6C6" />
        <Down t={t} a={A.s7_envs + 3.3} y={970} />
        <Card t={t} a={A.s7_envs + 3.7} y={1110} icon="envelope" title="খামে খামে ভাগ" bg="#F4E4BC" />
        <Down t={t} a={A.s7_envs + 5.0} y={1300} />
        <Card t={t} a={A.s7_envs + 5.4} y={1440} icon="pen" title="খামে নাম লেখা" bg="#CFE3FA" />
      </>}
      {part === 5 && <>
        <MotionBG t={t} c1="#1f3b32" c2="#08150f" />
        <PopIn t={t} a={A.s7_done} x={540} y={620}><Icon n="calendar" s={330} label="৪০" /></PopIn>
        <div style={{position: 'absolute', left: 90, top: 960, width: 900, height: 100, border: `6px solid ${INK}`, borderRadius: 30, background: '#fff', overflow: 'hidden'}}>
          <div style={{width: `${90 * done}%`, height: '100%', background: '#2E9E6B'}} />
          <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: '10%', background: 'repeating-linear-gradient(45deg,#ddd 0 10px,#fff 10px 20px)'}} />
        </div>
        <Pill t={t} a={A.s7_done + 0.8} b={A.s7_baba} x={540} y={1160} text="৩৬ দিনেই সব শোধ" bg="#FFE066" fs={64} />
        <PopIn t={t} a={A.s7_done + 2.6} b={A.s7_baba} x={540} y={1400} float={6}><Icon n="check" s={230} /></PopIn>
      </>}
      {part === 6 && <Cam z={1.02}>
        <TeaShop t={t} stool={false} />
        <PopIn t={t} a={A.s7_baba} x={780} y={1450}><Icon n="stool" s={330} /></PopIn>
        <Shadow x={780} y={1590} w={300} />
        <Character look={BABA_OK} sit x={780} y={1585} scale={1.35 * babaIn / Math.max(babaIn, 0.001)} mood={babaTalk ? 'happy' : 'happy'} talk={babaTalk} armR={t > A.s7_baba + 4 ? 60 : 14} propR={t > A.s7_baba + 4 ? <Khata r={-60} /> : undefined} armL={8} seed={3} />
        <Shadow x={250} y={1640} w={300} /><Character look={LOOKS.rafiNoWatch} x={250} y={1640} mood="happy" seed={1} />
        <Shadow x={510} y={1650} w={280} /><Character look={LOOKS.ma} x={510} y={1650} mood="happy" seed={4} />
      </Cam>}
      {part === 6 && <>
        <Badge t={t} a={A.s7_baba + 0.2} b={A.s7_baba + 4} text="ছয় সপ্তাহ পর" color="#2E9E6B" />
        <Bubble t={t} a={A.s7_baba_q} b={A.s7_lock - 0.1} cx={700} baseY={690} w={640} {...head(780, 1585)} who="বাবা" whoColor="#7B1E2B" fs={68}>“আ-মা-নত।”</Bubble>
      </>}
      {(part === 7) && <>
        <MotionBG t={t} c1="#3b3320" c2="#12100a" />
        <div style={{position: 'absolute', left: 240, top: 760, width: 600, height: 340, background: '#8e969c', border: `8px solid ${INK}`, borderRadius: 24, transform: `scale(${pop(t, A.s7_lock)})`}} />
        <PopIn t={t} a={A.s7_lock + 0.8} x={540} y={900}><Icon n="lock" s={260} /></PopIn>
        {t > A.s7_first && <div style={{position: 'absolute', left: 90, top: 1160, width: 900, height: 360, background: '#F7E8C4', border: `6px solid ${INK}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 72, color: '#7B1E2B', textAlign: 'center', padding: 30, transform: `rotate(-2deg) scale(${pop(t, A.s7_first)})`}}>অন্যের টাকা আমার টাকা না।</div>}
        <Pill t={t} a={A.s7_first} b={A.s7_today} x={540} y={640} text="খাতার প্রথম পাতা" bg="#FFE066" fs={54} />
      </>}
      {part === 8 && <Cam z={1.02}>
        <TeaShop t={t} stool={false} />
        <Shadow x={300} y={1640} w={300} /><Character look={LOOKS.rafiNoWatch} x={300} y={1640} mood="think" armL={70} propL={<Khata r={-70} />} seed={1} />
        <Shadow x={780} y={1640} w={300} /><Character look={extraLook(3)} x={780} y={1640} mood="neutral" lookX={-1} seed={9} />
      </Cam>}
      {part === 8 && <Badge t={t} a={A.s7_today + 0.2} b={A.s7_quote - 0.3} text="আজও · নতুন কর্মচারী" color="#8B5E3C" />}
      {part === 9 && <>
        <MotionBG t={t} c1="#5b4636" c2="#1c140e" />
        <Page t={t} blur={blur} />
        <div style={{position: 'absolute', left: 260 + wob(t, 130, 1.1), top: 600, width: 230, height: 200, background: '#fff', border: `5px solid ${INK}`, borderRadius: 24, transform: 'rotate(-18deg)', opacity: 1 - ramp(t, A.s7_final - 1.2, A.s7_final - 0.6)}} />
        <Pill t={t} a={A.s7_quote + 0.5} b={A.s7_final} x={540} y={1500} text="ঘষে দেখার ধৈর্য" bg="#FFE066" fs={66} />
      </>}
      {part === 10 && <>
        <MotionBG t={t} c1="#4a3a14" c2="#171205" />
        <PopIn t={t} a={A.s7_final} x={540} y={520} float={6}><Icon n="scale" s={260} /></PopIn>
        <div style={{position: 'absolute', left: 90, top: 700, width: 900, background: '#FFF6CC', border: `8px solid ${INK}`, borderRadius: 40, padding: '56px 50px', fontFamily: FONT, fontWeight: 700, fontSize: 62, lineHeight: 1.45, color: INK, textAlign: 'center', transform: `scale(${pop(t, A.s7_final + 0.2)})`, boxShadow: '0 14px 0 rgba(0,0,0,.35)'}}>
          অন্যের ভরসার টাকা আর <span style={{color: '#D64545'}}>নিজের টাকার মাঝখানের দাগটা</span> না চিনে হাত বাড়ালে <span style={{color: '#B8860B'}}>ভুলের দাম</span> অন্য মানুষকে দিতে হয়।
        </div>
        <PopIn t={t} a={A.s7_final + 3.0} x={540} y={1560}><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 70, color: '#FFD23F'}}>— আমানতের খাতা —</div></PopIn>
      </>}
      {[A.s7_yard, A.s7_hosp, A.s7_envs, A.s7_done, A.s7_baba, A.s7_lock, A.s7_today, A.s7_quote, A.s7_final].map(a => <Cut key={a} t={t} at={a} />)}
      <Cut t={t} at={A.s7} />
      <Captions t={t} hide={noCap} />
    </AbsoluteFill>
  );
};
