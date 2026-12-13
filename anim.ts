import {createContext, useContext} from 'react';
import {spring, useCurrentFrame} from 'remotion';
import {FPS} from '../data/timeline';

export const SceneCtx = createContext(0); // scene start (seconds)
export const useT = () => useContext(SceneCtx) + useCurrentFrame() / FPS; // absolute time in seconds

export const pop = (t: number, at: number, damping = 11) =>
  t < at ? 0 : spring({frame: Math.round((t - at) * FPS), fps: FPS, config: {damping, stiffness: 170, mass: 0.6}});
export const ramp = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const win = (t: number, a: number, b: number) => t >= a && t < b;
export const inAny = (t: number, w: [number, number][]) => w.some(([a, b]) => t >= a && t < b);
export const vis = (t: number, a: number, b: number, d = 0.2) => Math.min(ramp(t, a, a + d), 1 - ramp(t, b - d, b));
export const wob = (t: number, amp: number, speed = 1, ph = 0) => Math.sin(t * Math.PI * 2 * speed + ph) * amp;
export const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
