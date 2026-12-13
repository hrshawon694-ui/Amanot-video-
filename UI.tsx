import React from 'react';
import {FONT, INK} from '../lib/theme';
import {pop, ramp, vis} from '../lib/anim';
import caps from '../data/captions.json';

type Cap = {s: number; e: number; w: [string, number][]};

// Bottom caption: floating overlay on the full-screen scene (only when no bubble/card is shown)
export const Captions: React.FC<{t: number; hide?: boolean}> = ({t, hide}) => {
  const c = (caps as Cap[]).find(x => t >= x.s && t < x.e);
  if (!c || hide) return null;
  const k = ramp(t, c.s, c.s + 0.14);
  const n = c.w.map(w => w[0]).join(' ').length;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 230, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 28}px)`}}>
      <div style={{background: 'rgba(18,18,18,.62)', borderRadius: 40, padding: '14px 34px', fontFamily: FONT, fontWeight: 700, fontSize: n > 30 ? 50 : 58, color: '#fff', whiteSpace: 'nowrap', maxWidth: 1020, textShadow: '0 3px 0 rgba(0,0,0,.45)'}}>
        {c.w.map((w, i) => <span key={i} style={{color: w[1] ? '#FFD23F' : '#fff'}}>{w[0]}{i < c.w.length - 1 ? ' ' : ''}</span>)}
      </div>
    </div>
  );
};

// Pill badge floating at top (location / time / name)
export const Badge: React.FC<{t: number; a: number; b: number; text: string; icon?: React.ReactNode; color?: string; top?: number; x?: number; fs?: number}> = ({t, a, b, text, icon, color = '#E85D4A', top = 150, x = 540, fs = 44}) => {
  if (t < a || t >= b) return null;
  const p = pop(t, a), o = vis(t, a, b, 0.25);
  return (
    <div style={{position: 'absolute', top, left: x, transform: `translate(-50%, ${(1 - p) * -60}px) scale(${0.7 + 0.3 * p})`, opacity: o, background: color, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: fs,
      padding: '12px 34px', borderRadius: 60, border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap', boxShadow: '0 8px 0 rgba(0,0,0,.25)'}}>
      {icon}{text}
    </div>
  );
};

// Speech / thought bubble. Bottom edge sits at baseY, tail points at the speaker (tx,ty). Grows upward.
export const Bubble: React.FC<{t: number; a: number; b: number; cx: number; baseY: number; w?: number; tx: number; ty: number; who?: string; whoColor?: string; think?: boolean; fs?: number; children: React.ReactNode}> =
({t, a, b, cx, baseY, w = 820, tx, ty, who, whoColor = '#E85D4A', think, fs = 52, children}) => {
  if (t < a || t >= b) return null;
  const p = pop(t, a, 12), o = vis(t, a, b, 0.2);
  const bx = Math.max(cx - w / 2 + 70, Math.min(cx + w / 2 - 70, tx));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `scale(${0.3 + 0.7 * Math.min(p, 1.05)})`, transformOrigin: `${tx}px ${ty}px`}}>
      <div style={{position: 'absolute', left: cx - w / 2, width: w, bottom: 1920 - baseY, boxSizing: 'border-box', background: '#fff', border: `5px solid ${INK}`, borderRadius: think ? 90 : 38, padding: '26px 34px', fontFamily: FONT, fontWeight: 700,
        fontSize: fs, lineHeight: 1.3, color: INK, textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap'}}>
        {who && <div style={{position: 'absolute', top: -30, left: 28, background: whoColor, color: '#fff', fontSize: 30, padding: '2px 22px', borderRadius: 30, border: `4px solid ${INK}`}}>{who}</div>}
        {children}
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {think ? [0.25, 0.55, 0.82].map((k, i) => <circle key={i} cx={bx + (tx - bx) * k} cy={baseY + 14 + (ty - baseY - 30) * k} r={20 - i * 5} fill="#fff" stroke={INK} strokeWidth={5} />) : (
          <>
            <polygon points={`${bx - 24},${baseY - 4} ${bx + 24},${baseY - 4} ${tx},${ty}`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <rect x={bx - 22} y={baseY - 11} width={44} height={11} fill="#fff" />
          </>
        )}
      </svg>
    </div>
  );
};

// Bold slam-down stamp / note badge
export const Stamp: React.FC<{t: number; a: number; b: number; x: number; y: number; text: string; sub?: string; color?: string; rot?: number; fs?: number; bg?: string; icon?: React.ReactNode}> =
({t, a, b, x, y, text, sub, color = '#D64545', rot = -6, fs = 78, bg = '#fffaf0', icon}) => {
  if (t < a || t >= b) return null;
  const p = pop(t, a, 9), o = vis(t, a, b, 0.2);
  const s = 2.2 - 1.2 * Math.min(p, 1.1);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o * Math.min(1, p * 2),
      background: bg, color, border: `8px double ${color}`, borderRadius: 24, padding: '10px 36px', fontFamily: FONT, fontWeight: 700, fontSize: fs, textAlign: 'center', whiteSpace: 'nowrap', lineHeight: 1.15, boxShadow: '0 10px 0 rgba(0,0,0,.18)'}}>
      {icon && <div style={{display: 'flex', justifyContent: 'center'}}>{icon}</div>}
      {text}{sub && <div style={{fontSize: fs * 0.42, color: INK, opacity: 0.8}}>{sub}</div>}
    </div>
  );
};

// Pop-in wrapper for icons / props at absolute screen positions
export const PopIn: React.FC<{t: number; a: number; b?: number; x: number; y: number; rot?: number; float?: number; children: React.ReactNode}> = ({t, a, b = 9999, x, y, rot = 0, float = 0, children}) => {
  if (t < a || t >= b) return null;
  const p = pop(t, a, 10), o = vis(t, a, b, 0.2);
  return <div style={{position: 'absolute', left: x, top: y + Math.sin(t * 3) * float, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${p})`, opacity: o}}>{children}</div>;
};

export const Vignette: React.FC<{c?: string}> = ({c = 'rgba(0,0,0,.45)'}) => (<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at center, transparent 55%, ${c} 100%)`, pointerEvents: 'none'}} />);
export const Title: React.FC<{children: React.ReactNode; fs?: number; color?: string; style?: React.CSSProperties}> = ({children, fs = 64, color = '#fff', style}) => (<div style={{fontFamily: FONT, fontWeight: 700, fontSize: fs, color, textAlign: 'center', lineHeight: 1.25, ...style}}>{children}</div>);
