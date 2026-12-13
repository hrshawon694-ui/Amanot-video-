import React from 'react';
import {FONT, INK} from '../lib/theme';

const S = {stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const T = (props: any) => <text textAnchor="middle" fontFamily={FONT} fontWeight={700} stroke="none" fill={INK} {...props} />;

export const Icon: React.FC<{n: string; s?: number; label?: string; style?: React.CSSProperties}> = ({n, s = 120, label, style}) => {
  const body: Record<string, React.ReactNode> = {
    taka: <><circle cx={50} cy={50} r={40} fill="#FFD23F" /><T x={50} y={68} fontSize={52}>৳</T></>,
    notes: <><rect x={8} y={22} width={72} height={44} rx={6} fill="#7BC47F" transform="rotate(-8 44 44)" /><rect x={20} y={34} width={72} height={44} rx={6} fill="#9AD89A" /><circle cx={56} cy={56} r={12} fill="#7BC47F" /><T x={56} y={64} fontSize={20}>৳</T></>,
    question: <><circle cx={50} cy={50} r={42} fill="#E85D75" /><T x={50} y={72} fontSize={64} fill="#fff">?</T></>,
    bulb: <><path d="M50 8 C24 8 18 36 34 52 C40 58 40 64 40 70 L60 70 C60 64 60 58 66 52 C82 36 76 8 50 8Z" fill="#FFE066" /><rect x={38} y={70} width={24} height={14} rx={4} fill="#bbb" /><rect x={42} y={84} width={16} height={8} rx={4} fill="#888" /></>,
    heart: <path d="M50 88 C8 56 14 18 38 20 C46 21 50 30 50 30 C50 30 54 21 62 20 C86 18 92 56 50 88Z" fill="#E63946" />,
    warn: <><path d="M50 8 L94 86 L6 86Z" fill="#FFD23F" /><T x={50} y={78} fontSize={56}>!</T></>,
    check: <><circle cx={50} cy={50} r={42} fill="#2E9E6B" /><path d="M28 52 L44 68 L74 34" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></>,
    cross: <><circle cx={50} cy={50} r={42} fill="#D64545" /><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></>,
    calendar: <><rect x={10} y={16} width={80} height={74} rx={10} fill="#fff" /><path d="M10 26 Q10 16 20 16 L80 16 Q90 16 90 26 L90 40 L10 40Z" fill="#D64545" /><rect x={28} y={6} width={8} height={18} rx={4} fill="#555" /><rect x={64} y={6} width={8} height={18} rx={4} fill="#555" /><T x={50} y={78} fontSize={34}>{label ?? ''}</T></>,
    clock: <><circle cx={50} cy={50} r={42} fill="#fff" /><path d="M50 22 L50 50 L68 60" fill="none" {...S} /><circle cx={50} cy={50} r={4} fill={INK} /></>,
    book: <><rect x={14} y={8} width={70} height={86} rx={8} fill="#A4262C" /><rect x={14} y={8} width={14} height={86} rx={6} fill="#7b1a1f" /><rect x={40} y={26} width={32} height={10} rx={5} fill="#f6d7a7" stroke="none" /><rect x={40} y={44} width={24} height={8} rx={4} fill="#f6d7a7" stroke="none" /></>,
    envelope: <><rect x={8} y={20} width={84} height={60} rx={8} fill="#F4E4BC" /><path d="M8 24 L50 56 L92 24" fill="none" {...S} /></>,
    watch: <><rect x={36} y={4} width={28} height={92} rx={8} fill="#444" /><circle cx={50} cy={50} r={26} fill="#222" /><circle cx={50} cy={50} r={20} fill="#fff" /><path d="M50 36 L50 50 L60 54" fill="none" {...S} strokeWidth={3} /></>,
    phone: <><rect x={26} y={6} width={48} height={88} rx={10} fill="#222" /><rect x={31} y={16} width={38} height={62} rx={4} fill="#8fd3f4" stroke="none" /><circle cx={50} cy={86} r={4} fill="#888" stroke="none" /></>,
    hospital: <><rect x={12} y={22} width={76} height={70} rx={6} fill="#fff" /><rect x={42} y={34} width={16} height={36} fill="#D64545" stroke="none" /><rect x={32} y={44} width={36} height={16} fill="#D64545" stroke="none" /><rect x={40} y={74} width={20} height={18} fill="#9cc7e6" /></>,
    lock: <><path d="M30 46 L30 30 Q30 10 50 10 Q70 10 70 30 L70 46" fill="none" {...S} strokeWidth={8} /><rect x={20} y={44} width={60} height={46} rx={8} fill="#FFD23F" /><circle cx={50} cy={64} r={6} fill={INK} /></>,
    bus: <><rect x={8} y={20} width={84} height={52} rx={10} fill="#F2A65A" /><rect x={16} y={28} width={20} height={20} rx={3} fill="#cfeaff" /><rect x={42} y={28} width={20} height={20} rx={3} fill="#cfeaff" /><rect x={68} y={28} width={16} height={20} rx={3} fill="#cfeaff" /><circle cx={28} cy={76} r={10} fill="#333" /><circle cx={72} cy={76} r={10} fill="#333" /></>,
    rumor: <><path d="M10 14 L90 14 Q96 14 96 20 L96 58 Q96 64 90 64 L52 64 L30 84 L32 64 L10 64 Q4 64 4 58 L4 20 Q4 14 10 14Z" fill="#fff" /><circle cx={30} cy={40} r={5} fill={INK} /><circle cx={50} cy={40} r={5} fill={INK} /><circle cx={70} cy={40} r={5} fill={INK} /></>,
    arrow: <path d="M8 40 L58 40 L58 18 L94 50 L58 82 L58 60 L8 60Z" fill="#FFD23F" />,
    people: <><circle cx={26} cy={34} r={14} fill="#C98F62" /><circle cx={50} cy={28} r={16} fill="#B77A4E" /><circle cx={74} cy={34} r={14} fill="#D9A67A" /><rect x={10} y={50} width={32} height={38} rx={14} fill="#E07A5F" /><rect x={34} y={46} width={32} height={42} rx={14} fill="#3D85C6" /><rect x={58} y={50} width={32} height={38} rx={14} fill="#81B29A" /></>,
    pen: <><path d="M14 86 L22 62 L72 12 L88 28 L38 78Z" fill="#FFD23F" /><path d="M14 86 L22 62 L38 78Z" fill="#f1d3a8" /></>,
    stool: <><ellipse cx={50} cy={34} rx={38} ry={12} fill="#B98B5E" /><path d="M20 38 L12 92 M80 38 L88 92 M50 44 L50 92" fill="none" {...S} strokeWidth={7} /></>,
    scale: <><path d="M50 12 L50 84 M20 84 L80 84 M14 28 L86 28" fill="none" {...S} strokeWidth={6} /><path d="M14 28 L4 56 L24 56Z M86 28 L76 56 L96 56Z" fill="#FFD23F" /></>,
    bag: <><rect x={14} y={30} width={72} height={60} rx={12} fill="#4E8A3A" /><path d="M32 30 Q32 10 50 10 Q68 10 68 30" fill="none" {...S} /></>,
  };
  return <svg width={s} height={s} viewBox="0 0 100 100" style={{overflow: 'visible', ...style}} {...S}>{body[n]}</svg>;
};

// ---- Held props (drawn at the hand, y<0 means "up" from the hand) ----
export const Cup: React.FC = () => (<g stroke={INK} strokeWidth={3} strokeLinejoin="round"><path d="M-17 -34 h34 v26 q0 17 -17 17 q-17 0 -17 -17z" fill="#fff" /><path d="M17 -26 q14 0 14 10 q0 10 -14 10" fill="none" /><rect x={-14} y={-30} width={28} height={7} fill="#c97b3b" stroke="none" /></g>);
export const Khata: React.FC<{r?: number}> = ({r = 0}) => (<g transform={`rotate(${r})`} stroke={INK} strokeWidth={3}><rect x={-38} y={-96} width={76} height={100} rx={7} fill="#A4262C" /><rect x={-38} y={-96} width={14} height={100} rx={6} fill="#7b1a1f" /><rect x={-12} y={-76} width={36} height={10} rx={5} fill="#f6d7a7" stroke="none" /><rect x={-12} y={-58} width={26} height={8} rx={4} fill="#f6d7a7" stroke="none" /></g>);
export const Cloth: React.FC<{c?: string}> = ({c = '#fff'}) => (<path d="M-16 -4 L16 -4 L22 56 L-20 52Z" fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round" />);
export const Wad: React.FC = () => (<g stroke={INK} strokeWidth={3}><rect x={-28} y={-46} width={56} height={36} rx={5} fill="#7BC47F" /><rect x={-22} y={-52} width={56} height={36} rx={5} fill="#9AD89A" /></g>);
export const EnvelopeP: React.FC<{r?: number}> = ({r = 0}) => (<g transform={`rotate(${r})`} stroke={INK} strokeWidth={3}><rect x={-34} y={-54} width={68} height={46} rx={5} fill="#F4E4BC" /><path d="M-34 -52 L0 -26 L34 -52" fill="none" /></g>);
export const Shoe: React.FC = () => (<g stroke={INK} strokeWidth={3} strokeLinejoin="round"><path d="M-34 -10 L-34 -40 Q-10 -48 4 -34 L34 -22 Q42 -14 34 -6 L-30 -6Z" fill="#5a3a22" /><rect x={-36} y={-8} width={74} height={9} rx={4} fill="#222" /></g>);
export const Banana: React.FC = () => (<g stroke={INK} strokeWidth={3} strokeLinejoin="round" fill="#FFE066"><path d="M-30 -40 Q0 -8 38 -30 Q10 6 -34 -26Z" /><path d="M-24 -52 Q10 -22 44 -44 Q14 -8 -28 -36Z" /></g>);
export const Pencil: React.FC = () => (<g stroke={INK} strokeWidth={3}><rect x={-6} y={-70} width={12} height={64} fill="#FFD23F" /><path d="M-6 -6 L6 -6 L0 10Z" fill="#f1d3a8" /></g>);
export const Brush: React.FC = () => (<g stroke={INK} strokeWidth={3}><rect x={-5} y={-60} width={10} height={54} fill="#8B5E3C" /><rect x={-14} y={-6} width={28} height={16} rx={4} fill="#ddd" /></g>);
