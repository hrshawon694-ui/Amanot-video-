import React from 'react';
import {FONT, INK} from '../lib/theme';

const S = {stroke: INK, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{position: 'absolute', inset: 0}}>{children}</svg>
);
const Steam: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g fill="#fff" opacity={0.65}>{[0, 1, 2, 3].map(i => { const k = (t * 0.6 + i / 4) % 1; return <circle key={i} cx={x + Math.sin(k * 9 + i) * 14} cy={y - k * 170} r={14 + k * 22} opacity={1 - k} />; })}</g>
);

// 1) Tea shop (dawn / dusk). Floor line y=1380; stool at right.
export const TeaShop: React.FC<{t: number; dusk?: boolean; stool?: boolean}> = ({t, dusk, stool = true}) => (
  <Svg>
    <defs>
      <linearGradient id="tsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#5b4a7a' : '#F7B267'} /><stop offset="1" stopColor={dusk ? '#E58C5B' : '#FFE8C2'} /></linearGradient>
      <radialGradient id="glow"><stop offset="0" stopColor="#FFE9A8" stopOpacity=".95" /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#tsk)" />
    <rect x={0} y={420} width={1080} height={960} fill="#E4C08F" />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={i * 90} y1={420} x2={i * 90} y2={1380} stroke="#cfa56f" strokeWidth={3} />)}
    <path d="M-20 420 L1100 420 L1100 330 L-20 330Z" fill="#D64545" {...S} />
    {Array.from({length: 11}).map((_, i) => <path key={i} d={`M${i * 100 - 20} 420 L${i * 100 + 30} 420 L${i * 100 + 30} 330 L${i * 100 - 20} 330Z`} fill={i % 2 ? '#fff' : '#D64545'} stroke={INK} strokeWidth={2} />)}
    <path d="M-20 420 Q0 470 50 420 Q100 470 150 420 Q200 470 250 420 Q300 470 350 420 Q400 470 450 420 Q500 470 550 420 Q600 470 650 420 Q700 470 750 420 Q800 470 850 420 Q900 470 950 420 Q1000 470 1050 420 L1100 420" fill="#D64545" {...S} />
    <rect x={330} y={200} width={420} height={110} rx={22} fill="#2E6B4F" {...S} /><text x={540} y={283} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={84} fill="#FFE066">রাফির চা</text>
    {/* shelf with jars */}
    <rect x={60} y={620} width={420} height={14} fill="#8B5E3C" {...S} />
    {[100, 190, 280, 370].map((x, i) => <g key={x}><rect x={x} y={560} width={60} height={60} rx={10} fill={['#F28C28', '#E8D5A3', '#c97b3b', '#9AD89A'][i]} {...S} /><rect x={x + 6} y={548} width={48} height={14} rx={4} fill="#888" {...S} /></g>)}
    <rect x={640} y={560} width={300} height={200} rx={8} fill="#F4D99C" {...S} /><text x={790} y={640} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={INK}>চা ১০৳</text><text x={790} y={710} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={INK}>বিস্কুট ৫৳</text>
    {/* counter + stove + kettle */}
    <rect x={0} y={1130} width={760} height={250} fill="#8B5E3C" {...S} /><rect x={0} y={1130} width={760} height={26} fill="#A8743F" {...S} />
    <rect x={60} y={1070} width={190} height={60} rx={8} fill="#555" {...S} />
    <path d="M90 1070 Q90 990 150 990 Q210 990 210 1070Z" fill="#B0B5BA" {...S} /><path d="M205 1040 L260 1000" {...S} strokeWidth={10} /><rect x={125} y={970} width={50} height={22} rx={8} fill="#777" {...S} />
    <Steam x={262} y={990} t={t} />
    {[360, 430, 500].map(x => <path key={x} d={`M${x} 1130 L${x + 4} 1100 L${x + 44} 1100 L${x + 48} 1130Z`} fill="#fff" {...S} />)}
    {/* floor */}
    <rect x={0} y={1380} width={1080} height={540} fill="#B9B4AC" /><line x1={0} y1={1380} x2={1080} y2={1380} {...S} />
    {Array.from({length: 7}).map((_, i) => <line key={i} x1={0} y1={1460 + i * 70} x2={1080} y2={1460 + i * 70} stroke="#a09b93" strokeWidth={3} />)}
    {stool && <g><ellipse cx={880} cy={1370} rx={80} ry={20} fill="#B98B5E" {...S} /><path d="M815 1380 L795 1560 M945 1380 L965 1560 M880 1390 L880 1560" fill="none" {...S} strokeWidth={10} /></g>}
    {dusk && <><rect width={1080} height={1920} fill="#1b2a49" opacity={0.38} /><circle cx={540} cy={470} r={420} fill="url(#glow)" /><line x1={540} y1={330} x2={540} y2={420} {...S} /><circle cx={540} cy={440} r={26} fill="#FFE066" {...S} /></>}
    {!dusk && <rect width={1080} height={1920} fill="#FFB36B" opacity={0.12} />}
  </Svg>
);

// 2) Home room with cot (চৌকি). Cot top at y~1180.
export const Home: React.FC<{t: number}> = ({t}) => (
  <Svg>
    <rect width={1080} height={1920} fill="#EFDDB8" />
    <rect x={0} y={1400} width={1080} height={520} fill="#B98B5E" />{Array.from({length: 8}).map((_, i) => <line key={i} x1={0} y1={1450 + i * 64} x2={1080} y2={1450 + i * 64} stroke="#9c7249" strokeWidth={3} />)}
    <line x1={0} y1={1400} x2={1080} y2={1400} {...S} />
    <polygon points="640,300 940,300 1080,1100 520,1100" fill="#FFF3C4" opacity={0.35} />
    <rect x={650} y={280} width={320} height={380} rx={10} fill="#bfe3f5" {...S} /><line x1={810} y1={280} x2={810} y2={660} {...S} strokeWidth={6} /><line x1={650} y1={470} x2={970} y2={470} {...S} strokeWidth={6} />
    <rect x={120} y={360} width={170} height={220} rx={8} fill="#fff" {...S} /><rect x={120} y={360} width={170} height={56} rx={8} fill="#D64545" {...S} /><text x={205} y={500} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={90} fill={INK}>১২</text>
    <rect x={60} y={720} width={300} height={14} fill="#8B5E3C" {...S} /><ellipse cx={150} cy={690} rx={40} ry={34} fill="#C2703D" {...S} /><rect x={230} y={650} width={60} height={72} rx={8} fill="#9cc7e6" {...S} />
    {/* cot */}
    <rect x={90} y={1190} width={900} height={60} rx={14} fill="#8B5E3C" {...S} /><rect x={110} y={1250} width={44} height={260} fill="#7a5233" {...S} /><rect x={926} y={1250} width={44} height={260} fill="#7a5233" {...S} />
    <rect x={120} y={1090} width={840} height={110} rx={26} fill="#fff" {...S} /><ellipse cx={330} cy={1060} rx={130} ry={52} fill="#fff" {...S} />
  </Svg>
);
export const Blanket: React.FC<{y?: number; c?: string}> = ({y = 1180, c = '#7FB3D5'}) => (
  <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{position: 'absolute', inset: 0}}>
    <path d={`M130 ${y} Q540 ${y - 40} 950 ${y} L960 ${y + 110} L120 ${y + 110}Z`} fill={c} {...S} />{Array.from({length: 6}).map((_, i) => <line key={i} x1={200 + i * 140} y1={y + 12} x2={200 + i * 140} y2={y + 104} stroke="#fff" strokeWidth={4} opacity={0.5} />)}
  </svg>
);

// 3) Banana market (কলার আড়ত)
export const BananaMarket: React.FC<{t: number}> = ({t}) => (
  <Svg>
    <rect width={1080} height={1920} fill="#BDE3F5" />
    <rect x={0} y={420} width={1080} height={960} fill="#C46B4B" />{Array.from({length: 16}).map((_, r) => <g key={r}><line x1={0} y1={420 + r * 60} x2={1080} y2={420 + r * 60} stroke="#a55438" strokeWidth={3} />{Array.from({length: 8}).map((_, c) => <line key={c} x1={(c * 150) + (r % 2 ? 75 : 0)} y1={420 + r * 60} x2={(c * 150) + (r % 2 ? 75 : 0)} y2={480 + r * 60} stroke="#a55438" strokeWidth={3} />)}</g>)}
    <rect x={0} y={330} width={1080} height={110} fill="#6b4a2f" {...S} /><text x={540} y={410} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={72} fill="#FFE066">কলার আড়ত</text>
    {[120, 300, 480, 660, 840].map((x, i) => <g key={x}><line x1={x} y1={440} x2={x} y2={540} {...S} />{[0, 1, 2, 3].map(k => <path key={k} d={`M${x - 10} ${540 + k * 34} Q${x + 46 + k * 4} ${560 + k * 34} ${x + 8} ${590 + k * 34} Q${x + 30} ${566 + k * 34} ${x - 10} ${556 + k * 34}Z`} fill="#FFE066" {...S} />)}</g>)}
    <rect x={0} y={1380} width={1080} height={540} fill="#A89478" /><line x1={0} y1={1380} x2={1080} y2={1380} {...S} />
    {/* van with banana stems (right) */}
    <g><rect x={680} y={1230} width={330} height={80} rx={10} fill="#8B5E3C" {...S} /><circle cx={740} cy={1330} r={34} fill="#333" {...S} /><circle cx={950} cy={1330} r={34} fill="#333" {...S} />{[0, 1, 2].map(i => <path key={i} d={`M${710 + i * 100} 1230 Q${740 + i * 100} 1120 ${790 + i * 100} 1230Z`} fill="#8FBF4D" {...S} />)}</g>
  </Svg>
);

// 4) Cobbler shed (জুতার ছাউনি)
export const CobblerShed: React.FC<{t: number}> = ({t}) => (
  <Svg>
    <rect width={1080} height={1920} fill="#CFE8E0" />
    <rect x={0} y={420} width={1080} height={960} fill="#7FB5A5" />
    <polygon points="-20,430 1100,430 1100,300 -20,300" fill="#9aa3a8" {...S} />{Array.from({length: 22}).map((_, i) => <line key={i} x1={i * 50} y1={300} x2={i * 50} y2={430} stroke="#7b848a" strokeWidth={4} />)}
    <rect x={30} y={300} width={30} height={1100} fill="#8B5E3C" {...S} /><rect x={1020} y={300} width={30} height={1100} fill="#8B5E3C" {...S} />
    <rect x={250} y={460} width={580} height={100} rx={14} fill="#FFE066" {...S} /><text x={540} y={535} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={66} fill={INK}>জুতা মেরামত</text>
    <line x1={120} y1={640} x2={960} y2={640} {...S} strokeWidth={5} />
    {[170, 300, 430, 560, 690, 820].map((x, i) => <g key={x}><line x1={x} y1={640} x2={x} y2={680} {...S} /><path d={`M${x - 34} 680 L${x + 30} 680 L${x + 40} 740 L${x - 34} 740Z`} fill={['#5a3a22', '#222', '#8B5E3C', '#A4262C', '#333', '#6b4a2f'][i]} {...S} /></g>)}
    <rect x={0} y={1380} width={1080} height={540} fill="#B7A58A" /><line x1={0} y1={1380} x2={1080} y2={1380} {...S} />
    <rect x={600} y={1260} width={330} height={120} rx={8} fill="#8B5E3C" {...S} />{[650, 740, 830].map(x => <rect key={x} x={x} y={1210} width={60} height={52} rx={6} fill="#444" {...S} />)}
    <rect x={150} y={1330} width={190} height={50} rx={8} fill="#A8743F" {...S} />
  </Svg>
);

// 5) Rickshaw stand (street). Rickshaw is exported separately so a scene can move it.
export const Rickshaw: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#E85D4A'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={70} fill="none" stroke={INK} strokeWidth={10} /><circle cx={0} cy={0} r={8} fill={INK} />{[0, 45, 90, 135].map(a => <line key={a} x1={0} y1={-70} x2={0} y2={70} stroke={INK} strokeWidth={2} transform={`rotate(${a})`} />)}
    <circle cx={330} cy={0} r={70} fill="none" stroke={INK} strokeWidth={10} /><circle cx={330} cy={0} r={8} fill={INK} />{[0, 45, 90, 135].map(a => <line key={a} x1={0} y1={-70} x2={0} y2={70} stroke={INK} strokeWidth={2} transform={`translate(330,0) rotate(${a})`} />)}
    <path d="M0 0 L120 -70 L330 0 M120 -70 L120 -150 L270 -150 L270 -60" fill="none" {...S} strokeWidth={8} />
    <path d="M150 -150 Q250 -300 380 -210 L330 -130Z" fill={c} {...S} /><rect x={140} y={-130} width={170} height={60} rx={10} fill="#F4D99C" {...S} />
  </g>
);
export const RickshawStand: React.FC<{t: number; noRickshaw?: boolean}> = ({t, noRickshaw}) => (
  <Svg>
    <defs><linearGradient id="rsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FC9F0" /><stop offset="1" stopColor="#FCE9C8" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#rsk)" />
    {[[0, 700, 220, 680], [210, 560, 260, 820], [460, 760, 200, 620], [650, 620, 240, 760], [880, 720, 220, 660]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill={['#d9a07a', '#c98a6a', '#e0b88f', '#bf7d5f', '#d6a982'][i]} {...S} />{[0, 1, 2].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={x + 30 + c * (w / 2 - 20)} y={y + 40 + r * 90} width={46} height={56} fill="#fff6d6" {...S} />))}</g>)}
    <line x1={140} y1={330} x2={140} y2={1380} {...S} strokeWidth={12} /><line x1={60} y1={400} x2={1080} y2={430} {...S} strokeWidth={3} /><line x1={60} y1={440} x2={1080} y2={470} {...S} strokeWidth={3} />
    <rect x={0} y={1330} width={1080} height={590} fill="#7d7f84" /><line x1={0} y1={1330} x2={1080} y2={1330} {...S} />{[0, 1, 2, 3, 4].map(i => <rect key={i} x={40 + i * 220} y={1700} width={120} height={14} fill="#f3f3f3" />)}
    <rect x={0} y={1330} width={1080} height={40} fill="#9d9a94" />
    <text x={880} y={330} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={INK}>রিকশা স্ট্যান্ড</text>
    {!noRickshaw && <><Rickshaw x={60} y={1330} s={1.1} c="#E85D4A" /><Rickshaw x={540} y={1300} s={0.8} c="#3D85C6" /></>}
  </Svg>
);

// 6) Courtyard (উঠোন)
export const Courtyard: React.FC<{t: number}> = ({t}) => (
  <Svg>
    <defs><linearGradient id="csk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FC9F0" /><stop offset="1" stopColor="#FFF1D0" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#csk)" />
    <circle cx={850} cy={260} r={90} fill="#FFE066" opacity={0.9} />
    <rect x={40} y={560} width={560} height={820} fill="#C79A6B" {...S} /><polygon points="0,580 320,360 640,580" fill="#9aa3a8" {...S} />{Array.from({length: 9}).map((_, i) => <line key={i} x1={60 + i * 62} y1={560 - i * 18 + (i > 4 ? (i - 4) * 36 : 0)} x2={60 + i * 62} y2={580} stroke="#7b848a" strokeWidth={3} />)}
    <rect x={210} y={800} width={190} height={580} rx={6} fill="#6b4a2f" {...S} /><rect x={440} y={760} width={110} height={130} fill="#bfe3f5" {...S} />
    <rect x={800} y={700} width={46} height={700} fill="#7a5233" {...S} /><circle cx={820} cy={640} r={170} fill="#4E8A3A" {...S} /><circle cx={720} cy={760} r={110} fill="#5fa04a" {...S} /><circle cx={930} cy={760} r={110} fill="#5fa04a" {...S} />
    <rect x={0} y={1380} width={1080} height={540} fill="#C9A87C" /><line x1={0} y1={1380} x2={1080} y2={1380} {...S} />
  </Svg>
);

// 7) Hospital counter
export const Hospital: React.FC<{t: number}> = ({t}) => (
  <Svg>
    <rect width={1080} height={1920} fill="#DDEFF7" />
    <rect x={0} y={1400} width={1080} height={520} fill="#c5d8e2" />{Array.from({length: 6}).map((_, i) => <line key={i} x1={0} y1={1450 + i * 80} x2={1080} y2={1450 + i * 80} stroke="#b3c7d2" strokeWidth={3} />)}
    <rect x={380} y={260} width={320} height={110} rx={18} fill="#fff" {...S} /><rect x={420} y={282} width={22} height={66} fill="#D64545" /><rect x={398} y={304} width={66} height={22} fill="#D64545" /><text x={590} y={338} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={INK}>হাসপাতাল</text>
    <circle cx={900} cy={480} r={70} fill="#fff" {...S} /><path d="M900 440 L900 480 L930 496" fill="none" {...S} strokeWidth={6} />
    <rect x={0} y={1000} width={1080} height={400} fill="#fff" {...S} /><rect x={0} y={980} width={1080} height={32} fill="#9cc7e6" {...S} />
    <rect x={560} y={760} width={440} height={220} rx={10} fill="#cfeaff" opacity={0.6} {...S} /><text x={780} y={880} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill="#2F80ED">ক্যাশ কাউন্টার</text>
  </Svg>
);

// 8) Motion-graphics background: clean solid + soft vignette + drifting dots
export const MotionBG: React.FC<{t: number; c1?: string; c2?: string}> = ({t, c1 = '#0F3D44', c2 = '#071F24'}) => (
  <Svg>
    <defs><radialGradient id="mbg" cx="50%" cy="42%" r="75%"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></radialGradient></defs>
    <rect width={1080} height={1920} fill="url(#mbg)" />
    {Array.from({length: 18}).map((_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 347 + t * (10 + (i % 4) * 5)) % 1920} r={3 + (i % 3) * 2} fill="#fff" opacity={0.1 + (i % 4) * 0.04} />)}
  </Svg>
);
