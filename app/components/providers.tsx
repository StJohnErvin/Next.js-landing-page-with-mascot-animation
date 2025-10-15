'use client';
import * as React from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Theme = 'light' | 'dark';
type ThemeCtx = { theme: Theme; setTheme: (t: Theme)=>void; wink: number; triggerWink: ()=>void };
const ThemeContext = createContext<ThemeCtx | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }){
  const [theme, setThemeState] = useState<Theme>('light');
  const [wink, setWink] = useState(0);
  useEffect(()=>{
    let t: Theme | null = null;
    try { t = (localStorage.getItem('theme') as Theme) || null; } catch {}
    if(!t && typeof window!=='undefined'){
      t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark':'light';
    }
    setThemeState(t || 'light');
  },[]);
  useEffect(()=>{
    if(typeof document!=='undefined') document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch {}
  },[theme]);
  const setTheme = (t:Theme)=>setThemeState(t);
  const triggerWink = ()=>setWink(w=>w+1);
  const value = useMemo(()=>({ theme, setTheme, wink, triggerWink }),[theme, wink]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
export function useTheme(){ const c = useContext(ThemeContext); if(!c) throw new Error('useTheme within ThemeProvider'); return c; }

type SoundCtx = { enabled:boolean; setEnabled:(v:boolean)=>void; playBoop:()=>void; canPlay:()=>boolean };
const SoundContext = createContext<SoundCtx | null>(null);

export function SoundProvider({ children }: { children: React.ReactNode }){
  const [enabled, setEnabledState] = useState(true);
  const [ctx, setCtx] = useState<AudioContext | null>(null);
  useEffect(()=>{ try{ const s = localStorage.getItem('sound'); if(s) setEnabledState(s==='on'); }catch{} },[]);
  useEffect(()=>{ try{ localStorage.setItem('sound', enabled?'on':'off'); }catch{} },[enabled]);
  const canPlay = ()=>{
    if(!enabled) return false;
    if(typeof document!=='undefined' && document.hidden) return false;
    if(typeof window!=='undefined'){
      const rm = window.matchMedia('(prefers-reduced-motion: reduce)'); if(rm && rm.matches) return false;
    }
    return true;
  };
  const playBoop = ()=>{
    if(!canPlay()) return;
    try{
      const audioCtx = ctx || new (window.AudioContext || (window as any).webkitAudioContext)();
      if(!ctx) setCtx(audioCtx);
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type='sine'; o.frequency.value = 660; g.gain.value = 0.06;
      o.connect(g); g.connect(audioCtx.destination);
      const now = audioCtx.currentTime; o.start(now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18); o.stop(now + 0.2);
    }catch{}
  };
  const setEnabled = (v:boolean)=>setEnabledState(v);
  const value = useMemo(()=>({ enabled, setEnabled, playBoop, canPlay }),[enabled, ctx]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}
export function useSound(){ const c = useContext(SoundContext); if(!c) throw new Error('useSound within SoundProvider'); return c; }
