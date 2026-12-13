import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT, INK} from '../lib/theme';
import {pop, vis} from '../lib/anim';

// Camera: zoom / pan / shake on the scene layer only (overlays stay fixed)
export const Cam: React.FC<{z?: number; ox?: number; oy?: number; sx?: number; sy?: number; shake?: number; children: React.ReactNode}> = ({z = 1, ox = 540, oy = 960, sx = 0, sy = 0, shake = 0, children}) => {
  const f = useCurrentFrame();
  const jx = shake ? Math.sin(f * 2.7) * shake : 0, jy = shake ? Math.cos(f * 3.3) * shake * 0.7 : 0;
  return <AbsoluteFill style={{transform: `translate(${sx + jx}px, ${sy + jy}px) scale(${z})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>;
};
export const Shadow: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 360}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - 18, width: w, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,.22)'}} />
);
export const Sepia: React.FC<{o?: number}> = ({o = 0.4}) => <AbsoluteFill style={{background: `rgba(140,95,40,${o})`, mixBlendMode: 'multiply', pointerEvents: 'none'}} />;
export const Dim: React.FC<{o?: number; c?: string}> = ({o = 0.4, c = '0,0,0'}) => <AbsoluteFill style={{background: `rgba(${c},${o})`, pointerEvents: 'none'}} />;
// Quick dip-to-dark cut used between parts of a scene
export const Cut: React.FC<{t: number; at: number; d?: number}> = ({t, at, d = 0.2}) => {
  const o = Math.max(0, 1 - Math.abs(t - at) / d);
  return o > 0 ? <AbsoluteFill style={{background: '#111', opacity: o, pointerEvents: 'none'}} /> : null;
};
export const Pill: React.FC<{t: number; a: number; b: number; x: number; y: number; text: string; bg?: string; color?: string; fs?: number}> = ({t, a, b, x, y, text, bg = '#FFD23F', color = INK, fs = 54}) => {
  if (t < a || t >= b) return null;
  const p = pop(t, a);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p})`, opacity: vis(t, a, b), background: bg, color, border: `5px solid ${INK}`, borderRadius: 50, padding: '8px 32px', fontFamily: FONT, fontWeight: 700, fontSize: fs, whiteSpace: 'nowrap', boxShadow: '0 7px 0 rgba(0,0,0,.25)'}}>{text}</div>;
};
// Tail point (x, y) just above a character's head, for bubbles
export const head = (x: number, y = 1560, scale = 1.35) => ({tx: x, ty: y - 560 * scale + 100});
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
