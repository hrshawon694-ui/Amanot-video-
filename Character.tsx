import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';

export type Look = {
  skin: string; hair?: 'short' | 'white' | 'braids' | 'none'; hairC?: string;
  top: string; topKind?: 'shirt' | 'singlet' | 'punjabi' | 'saree' | 'kameez';
  sleeve?: 'long' | 'rolled' | 'short' | 'none'; sleeveC?: string; topPat?: [string, string];
  bottom: string; botKind?: 'pants' | 'lungi' | 'lungiHigh' | 'pajama' | 'saree' | 'salwar'; botPat?: [string, string];
  shoe?: 'none' | 'sandal' | 'keds'; acc?: string[]; fat?: number; lean?: number;
};
export type Mood = 'neutral' | 'happy' | 'sad' | 'angry' | 'surprised' | 'worried' | 'cry' | 'think' | 'firm';
type P = {
  look: Look; x: number; y: number; scale?: number; flip?: boolean; mood?: Mood; talk?: boolean; sit?: boolean; bust?: boolean;
  armL?: number; armR?: number; propL?: React.ReactNode; propR?: React.ReactNode; shake?: number; lookX?: number;
  seed?: number; rot?: number; opacity?: number; float?: boolean; blinkOff?: boolean; closed?: boolean;
};
const BROW: Record<Mood, [number, number]> = {neutral: [0, 0], happy: [-2, -5], sad: [-10, 1], angry: [10, 3], surprised: [-2, -13], worried: [-8, -2], cry: [-12, 2], think: [-5, -6], firm: [5, 4]};
const DARK = '#7a2230';

const Pat: React.FC<{id: string; c: [string, string]}> = ({id, c}) => (
  <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse">
    <rect width="18" height="18" fill={c[0]} /><rect width="9" height="18" fill={c[1]} opacity=".55" /><rect width="18" height="9" fill={c[1]} opacity=".55" />
  </pattern>
);

export const Character: React.FC<P> = ({look, x, y, scale = 1.35, flip, mood = 'neutral', talk, sit, bust, armL = 8, armR = 8, propL, propR, shake = 0, lookX = 0, seed = 0, rot = 0, opacity = 1, float = true, blinkOff, closed}) => {
  const f = useCurrentFrame();
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const acc = look.acc ?? [];
  const has = (k: string) => acc.includes(k);
  const bob = float ? Math.sin((f + seed * 17) / 14) * 4 : 0;
  const jx = shake ? Math.sin(f * 2.3 + seed) * shake : 0;
  const jy = shake ? Math.cos(f * 3.1 + seed) * shake * 0.6 : 0;
  const blink = !!closed || (!blinkOff && (f + seed * 23) % 120 < 4);
  const m = talk ? [1, 2, 0, 1, 2, 1][Math.floor(f / 3) % 6] : -1;
  const SW = 3 / scale;
  const S = {stroke: '#222', strokeWidth: SW, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
  const dy = sit ? 75 : 0;
  const fat = look.fat ?? 1, tW = 124 * fat, tx = 150 - tW / 2;
  const kind = look.topKind ?? 'shirt', bk = look.botKind ?? 'pants';
  const th = kind === 'punjabi' ? 225 : kind === 'kameez' ? 205 : 165;
  const tf = look.topPat ? `url(#tp${id})` : look.top;
  const bf = look.botPat ? `url(#bp${id})` : look.bottom;
  const hairC = look.hairC ?? '#1b1b1b';
  const sleeveLen = {long: 102, rolled: 62, short: 58, none: 0}[look.sleeve ?? 'long'];
  const sleeveC = look.sleeveC ?? (look.topPat ? tf : look.top);
  const skirt = ['lungi', 'lungiHigh', 'saree'].includes(bk);
  const legFill = bk === 'pants' || bk === 'pajama' || bk === 'salwar' ? bf : look.skin;
  const legW = bk === 'pajama' ? 40 : 34;
  const droop = has('droop');

  const Arm = ({side, sx, angle, prop}: {side: 'L' | 'R'; sx: number; angle: number; prop?: React.ReactNode}) => (
    <g transform={`rotate(${side === 'L' ? angle : -angle} ${sx} 212)`}>
      <rect x={sx - 14} y={202} width={28} height={128} rx={14} fill={look.skin} {...S} />
      {sleeveLen > 0 && <rect x={sx - 16} y={200} width={32} height={sleeveLen} rx={15} fill={sleeveC} {...S} />}
      {look.sleeve === 'rolled' && <rect x={sx - 17} y={200 + sleeveLen - 10} width={34} height={12} rx={6} fill={look.top} stroke="#222" strokeWidth={SW} opacity={0.85} />}
      {has('watch') && side === 'R' && <g><rect x={sx - 15} y={290} width={30} height={14} rx={4} fill="#111" /><circle cx={sx} cy={297} r={4} fill="#ddd" /></g>}
      <circle cx={sx} cy={330} r={16} fill={look.skin} {...S} />
      {prop && <g transform={`translate(${sx},330)`}>{prop}</g>}
    </g>
  );

  const eye = (cx: number, lid: boolean) => {
    const ry = mood === 'surprised' ? 16 : lid ? 8 : 13;
    return blink ? <path d={`M${cx - 11} 106 Q${cx} 112 ${cx + 11} 106`} fill="none" {...S} /> : (
      <g><ellipse cx={cx} cy={106} rx={11} ry={ry} fill="#fff" {...S} />
        <circle cx={cx + lookX * 4.5} cy={mood === 'sad' || mood === 'cry' ? 109 : 107} r={mood === 'surprised' ? 4 : 5.5} fill="#222" /></g>
    );
  };
  const [tilt, raise] = BROW[mood];
  const mouth = () => {
    if (m === 1) return <ellipse cx={150} cy={145} rx={10} ry={7} fill={DARK} {...S} />;
    if (m === 2) return <ellipse cx={150} cy={147} rx={15} ry={13} fill={DARK} {...S} />;
    if (m === 0) return <path d="M135 144 Q150 148 165 144" fill="none" {...S} />;
    switch (mood) {
      case 'happy': return <path d="M130 138 Q150 168 170 138Z" fill={DARK} {...S} />;
      case 'sad': return <path d="M134 153 Q150 136 166 153" fill="none" {...S} />;
      case 'angry': return <path d="M134 152 Q150 140 166 152" fill="none" {...S} />;
      case 'surprised': return <ellipse cx={150} cy={149} rx={9} ry={12} fill={DARK} {...S} />;
      case 'worried': return <path d="M134 150 Q142 142 150 150 T166 150" fill="none" {...S} />;
      case 'cry': return <path d="M132 155 Q150 131 168 155Z" fill={DARK} {...S} />;
      case 'think': return <path d="M140 147 L162 142" fill="none" {...S} />;
      case 'firm': return <path d="M134 146 L166 146" fill="none" {...S} />;
      default: return <path d="M136 144 Q150 148 164 144" fill="none" {...S} />;
    }
  };

  return (
    <svg width={300 * scale} height={560 * scale} viewBox="0 0 300 560"
      style={{position: 'absolute', left: x - 150 * scale + jx, top: y - 560 * scale + bob + jy, overflow: 'visible', opacity,
        transform: `rotate(${rot}deg) ${flip ? 'scaleX(-1)' : ''}`, transformOrigin: '50% 100%'}}>
      <defs>
        {look.topPat && <Pat id={`tp${id}`} c={look.topPat} />}
        {look.botPat && <Pat id={`bp${id}`} c={look.botPat} />}
      </defs>
      {/* legs + feet */}
      {!bust && [118, 182].map((cx, i) => (
        <g key={i}>
          <rect x={cx - legW / 2} y={335 + dy} width={legW} height={190 - dy} rx={17} fill={legFill} {...S} />
          {look.shoe === 'keds' ? <ellipse cx={cx + (i ? 8 : -8)} cy={530} rx={27} ry={14} fill="#fff" {...S} />
            : look.shoe === 'sandal' ? <g><ellipse cx={cx + (i ? 8 : -8)} cy={534} rx={27} ry={10} fill="#3b3b3b" {...S} /><ellipse cx={cx + (i ? 8 : -8)} cy={526} rx={20} ry={8} fill={look.skin} /></g>
            : <ellipse cx={cx + (i ? 8 : -8)} cy={530} rx={26} ry={13} fill={look.skin} {...S} />}
        </g>
      ))}
      <g transform={`translate(0,${dy}) rotate(${look.lean ?? 0} 150 340)`}>
        {/* skirts */}
        {!bust && bk === 'lungi' && <path d={`M${tx + 6} 330 L${tx + tW - 6} 330 L${tx + tW + 10} 478 Q150 492 ${tx - 10} 478Z`} fill={bf} {...S} />}
        {!bust && bk === 'lungiHigh' && <g><path d={`M${tx + 6} 330 L${tx + tW - 6} 330 L${tx + tW + 8} 425 L${tx - 8} 425Z`} fill={bf} {...S} />
          <rect x={tx - 8} y={408} width={tW + 16} height={16} rx={8} fill="#1d6b45" {...S} /></g>}
        {!bust && bk === 'saree' && <g><path d={`M${tx + 4} 330 L${tx + tW - 4} 330 L${tx + tW + 16} 505 Q150 518 ${tx - 16} 505Z`} fill={bf} {...S} />
          <path d={`M${tx - 14} 483 L${tx + tW + 14} 483 L${tx + tW + 16} 505 Q150 518 ${tx - 16} 505Z`} fill="#7B1E2B" {...S} /></g>}
        {/* torso */}
        <rect x={tx} y={190} width={tW} height={th} rx={kind === 'punjabi' ? 36 : 42} fill={tf} {...S} />
        {!bust && kind === 'punjabi' && <g><line x1={150} y1={214} x2={150} y2={300} {...S} />{[232, 256, 280].map(b => <circle key={b} cx={150} cy={b} r={3.5} fill="#222" />)}
          <line x1={150} y1={380} x2={150} y2={415} {...S} /></g>}
        {kind === 'shirt' && <g><path d="M130 190 L150 216 L144 188Z" fill="#e8f1fb" {...S} /><path d="M170 190 L150 216 L156 188Z" fill="#e8f1fb" {...S} />
          <line x1={150} y1={216} x2={150} y2={350} {...S} strokeWidth={SW * 0.7} /></g>}
        {kind === 'singlet' && <path d="M126 190 Q150 238 174 190Z" fill={look.skin} {...S} />}
        {(kind === 'saree' || kind === 'kameez') && <path d="M128 190 Q150 232 172 190Z" fill={kind === 'saree' ? look.skin : look.skin} {...S} />}
        {kind === 'saree' && <g><path d={`M${tx + 4} 204 L${tx + 44} 192 L${tx + tW + 2} 332 L${tx + tW - 34} 352Z`} fill={look.top} {...S} />
          <path d={`M${tx + 44} 192 L${tx + tW + 2} 332`} stroke="#7B1E2B" strokeWidth={9} fill="none" strokeLinecap="round" /></g>}
        {has('odna') && <g><path d={`M${tx + 4} 198 L${tx + 46} 190 L${tx + tW - 2} 300 L${tx + tW - 44} 322Z`} fill="#2F6FD6" {...S} /><path d={`M${tx + 2} 200 Q${tx - 18} 270 ${tx + 6} 330`} fill="none" stroke="#2F6FD6" strokeWidth={16} strokeLinecap="round" /></g>}
        {has('chadar') && <path d={`M${tx - 8} 205 Q150 172 ${tx + tW + 8} 205 L${tx + tW + 16} 300 Q150 282 ${tx - 16} 300Z`} fill="#cfd2d6" {...S} />}
        {has('gamchaWaist') && <g><rect x={tx - 2} y={316} width={tW + 4} height={22} rx={8} fill="#fff" {...S} />
          <path d={`M${tx + tW - 34} 336 L${tx + tW - 8} 336 L${tx + tW - 12} 410 L${tx + tW - 38} 404Z`} fill="#fff" {...S} /></g>}
        {has('gamchaW') && <path d={`M${tx + 2} 196 L${tx + 30} 190 L${tx + tW + 2} 310 L${tx + tW - 26} 326Z`} fill="#fff" {...S} />}
        {has('gamchaR') && <path d={`M${tx + 2} 196 L${tx + 30} 190 L${tx + tW + 2} 310 L${tx + tW - 26} 326Z`} fill="#D64545" {...S} />}
        {has('chain') && <g><path d="M122 194 Q150 236 178 194" fill="none" stroke="#E0B63A" strokeWidth={3} /><circle cx={150} cy={226} r={5} fill="#E0B63A" /></g>}
        {has('bag') && <g><path d={`M${tx + 14} 196 L${tx + 34} 192 L${tx + tW - 6} 340 L${tx + tW - 28} 344Z`} fill="#4E8A3A" {...S} />
          <rect x={tx + tW - 14} y={290} width={62} height={72} rx={12} fill="#4E8A3A" {...S} /><rect x={tx + tW - 6} y={306} width={46} height={10} rx={5} fill="#6aa84f" /></g>}
        {/* neck + ears + head */}
        <rect x={134} y={160} width={32} height={40} fill={look.skin} {...S} />
        <circle cx={94} cy={112} r={11} fill={look.skin} {...S} /><circle cx={206} cy={112} r={11} fill={look.skin} {...S} />
        <ellipse cx={150} cy={105} rx={56} ry={62} fill={look.skin} {...S} />
        {/* hair & headwear */}
        {(look.hair === 'short' || look.hair === 'white' || look.hair === 'braids') && <path d="M95 94 Q91 38 150 38 Q209 38 205 94 Q190 64 150 66 Q110 64 95 94Z" fill={hairC} {...S} />}
        {look.hair === 'braids' && [80, 200].map(bx => <g key={bx}><rect x={bx} y={96} width={20} height={100} rx={10} fill={hairC} {...S} /><circle cx={bx + 10} cy={198} r={7} fill="#D64545" /></g>)}
        {has('topi') && <g><path d="M96 76 Q98 28 150 26 Q202 28 204 76 Q176 62 150 62 Q124 62 96 76Z" fill="#fff" {...S} />
          {[116, 133, 150, 167, 184].map(cx => <circle key={cx} cx={cx} cy={cx === 150 ? 44 : 52} r={3.5} fill="#c7c7c7" />)}
          <path d="M92 90 Q98 70 104 82 L102 104Z M208 90 Q202 70 196 82 L198 104Z" fill="#eee" {...S} /></g>}
        {has('gamchaHead') && <g><path d="M94 86 Q98 34 150 34 Q202 34 206 86 Q150 68 94 86Z" fill="#fff" {...S} /><path d="M110 52 Q150 40 190 52" stroke="#D64545" strokeWidth={4} fill="none" />
          <circle cx={104} cy={74} r={14} fill="#fff" {...S} /><path d="M100 84 Q92 108 104 116" fill="#fff" {...S} /></g>}
        {has('anchal') && <g fill="none" strokeLinecap="round">
          <path d="M92 124 Q86 34 150 34 Q214 34 208 124 Q212 160 204 214" stroke="#222" strokeWidth={34} /><path d="M92 124 Q86 34 150 34 Q214 34 208 124 Q212 160 204 214" stroke="#fff" strokeWidth={28} />
          <path d="M94 124 Q90 160 96 214" stroke="#222" strokeWidth={34} /><path d="M94 124 Q90 160 96 214" stroke="#fff" strokeWidth={28} />
          <path d="M102 98 Q150 54 198 98" stroke="#7B1E2B" strokeWidth={6} /></g>}
        {/* beards */}
        {has('beardS') && <path d="M96 116 Q100 168 150 172 Q200 168 204 116 Q196 150 150 152 Q104 150 96 116Z" fill="#777" {...S} />}
        {has('beardW') && <path d="M94 110 Q96 192 150 208 Q204 192 206 110 Q196 170 150 172 Q104 170 94 110Z" fill="#fff" {...S} />}
        {/* face */}
        {eye(128, droop)}{eye(172, false)}
        <path d={`M108 ${80 + raise} L146 ${80 + raise + tilt}`} stroke="#222" strokeWidth={5.5} strokeLinecap="round" />
        <path d={`M192 ${80 + raise - (mood === 'think' ? 6 : 0)} L154 ${80 + raise + tilt - (mood === 'think' ? 6 : 0)}`} stroke="#222" strokeWidth={5.5} strokeLinecap="round" />
        <path d="M149 116 Q155 126 146 128" fill="none" {...S} strokeWidth={SW * 0.8} />
        {has('must') && <path d="M116 136 Q134 124 150 134 Q166 124 184 136 Q166 146 150 140 Q134 146 116 136Z" fill="#1b1b1b" />}
        {mouth()}
        {droop && <path d="M134 144 Q128 150 130 160" fill="none" {...S} />}
        {mood === 'happy' && <g fill="#f08a8a" opacity={0.5}><circle cx={112} cy={136} r={9} /><circle cx={188} cy={136} r={9} /></g>}
        {mood === 'cry' && [122, 178].map((cx, i) => <ellipse key={cx} cx={cx} cy={124 + ((f * 3 + i * 14) % 44)} rx={4.5} ry={7} fill="#6ec1ff" />)}
        {has('glasses') && <g fill="rgba(255,255,255,.25)" {...S} strokeWidth={SW * 1.3}>
          <circle cx={128} cy={116} r={17} /><circle cx={172} cy={116} r={17} /><line x1={145} y1={114} x2={155} y2={114} />
          <path d="M116 104 L136 128 M124 102 L140 120" fill="none" strokeWidth={SW * 0.7} /></g>}
        {/* arms (front) */}
        <Arm side="L" sx={tx + 8} angle={armL} prop={propL} />
        <Arm side="R" sx={tx + tW - 8} angle={armR} prop={propR} />
      </g>
    </svg>
  );
};

// ---- Character looks (from the character list) ----
const TAN = '#C98F62', DARKSKIN = '#B77A4E';
export const LOOKS: Record<string, Look> = {
  rafi: {skin: DARKSKIN, hair: 'short', top: '#A9CCEF', topKind: 'shirt', sleeve: 'rolled', bottom: '#1c1c1c', botKind: 'pants', shoe: 'sandal', acc: ['gamchaWaist', 'watch']},
  rafiNoWatch: {skin: DARKSKIN, hair: 'short', top: '#A9CCEF', topKind: 'shirt', sleeve: 'rolled', bottom: '#1c1c1c', botKind: 'pants', shoe: 'sandal', acc: ['gamchaWaist']},
  baba: {skin: TAN, hair: 'white', hairC: '#dcdcdc', top: '#ffffff', topKind: 'singlet', sleeve: 'none', bottom: '#e5e5e5', botPat: ['#f1f1f1', '#9a9a9a'], botKind: 'lungi', shoe: 'sandal', acc: ['beardS', 'droop', 'chadar']},
  ma: {skin: TAN, hair: 'none', top: '#ffffff', topKind: 'saree', sleeve: 'short', sleeveC: '#ffffff', bottom: '#ffffff', botKind: 'saree', shoe: 'none', acc: ['anchal', 'chain', 'gamchaW']},
  jabbar: {skin: '#A86F45', hair: 'white', hairC: '#c9c9c9', top: '#d9c46a', topPat: ['#d9c46a', '#8d8d8d'], topKind: 'shirt', sleeve: 'rolled', bottom: '#2f8f55', botKind: 'lungiHigh', shoe: 'sandal', acc: ['gamchaR']},
  majid: {skin: '#B77A4E', hair: 'none', top: '#F28C28', topKind: 'singlet', sleeve: 'short', sleeveC: '#F28C28', bottom: '#3b6fcb', botPat: ['#3b6fcb', '#ffffff'], botKind: 'lungi', shoe: 'sandal', acc: ['gamchaHead', 'must'], fat: 1.2},
  latif: {skin: '#C28A5E', hair: 'none', top: '#8B5A3C', topKind: 'punjabi', sleeve: 'long', bottom: '#ffffff', botKind: 'pajama', shoe: 'sandal', acc: ['topi', 'beardW', 'glasses'], lean: 10},
  lipi: {skin: '#E8B98F', hair: 'braids', top: '#ffffff', topKind: 'kameez', sleeve: 'short', sleeveC: '#ffffff', bottom: '#2F6FD6', botKind: 'salwar', shoe: 'keds', acc: ['odna', 'bag']},
};
// Nameless extras (villagers / rickshaw drivers), same flat style
export const extraLook = (i: number): Look => {
  const tops = ['#E07A5F', '#81B29A', '#F2CC8F', '#6D597A', '#3D85C6', '#B5838D'];
  const bots = ['#2f8f55', '#3b6fcb', '#6b4a2f', '#444', '#8a3b3b'];
  return {skin: ['#C98F62', '#B77A4E', '#A86F45', '#D9A67A'][i % 4], hair: i % 3 === 0 ? 'none' : i % 3 === 1 ? 'short' : 'white', hairC: i % 3 === 2 ? '#cfcfcf' : '#1b1b1b',
    top: tops[i % 6], topKind: i % 2 ? 'singlet' : 'shirt', sleeve: i % 2 ? 'none' : 'rolled', bottom: bots[i % 5], botKind: i % 2 ? 'lungi' : 'pants', shoe: 'sandal',
    acc: [...(i % 4 === 0 ? ['gamchaW'] : []), ...(i % 5 === 1 ? ['gamchaHead'] : [])]};
};
