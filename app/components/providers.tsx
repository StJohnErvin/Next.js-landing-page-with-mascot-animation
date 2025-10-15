"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
type Theme = "light" | "dark";
const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (t: Theme) => void;
} | null>(null);
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    let t: Theme | null = null;
    try {
      t = (localStorage.getItem("theme") as Theme) || null;
    } catch {}
    if (!t && typeof window !== "undefined") {
      t = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    setTheme(t || "light");
  }, []);
  useEffect(() => {
    if (typeof document !== "undefined")
      document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
export function useTheme() {
  const c = useContext(ThemeContext);
  if (!c) throw new Error("useTheme within ThemeProvider");
  return c;
}
const SoundContext = createContext<{
  enabled: boolean;
  setEnabled: (v: boolean) => void;
  playBoop: () => void;
} | null>(null);
export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);
  const [ctx, setCtx] = useState<AudioContext | null>(null);
  useEffect(() => {
    try {
      const s = localStorage.getItem("sound");
      if (s) setEnabled(s === "on");
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("sound", enabled ? "on" : "off");
    } catch {}
  }, [enabled]);
  const playBoop = () => {
    if (!enabled) return;
    if (typeof document !== "undefined" && document.hidden) return;
    try {
      const ac =
        ctx ||
        new (window.AudioContext || (window as any).webkitAudioContext)();
      if (!ctx) setCtx(ac);
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.value = 660;
      g.gain.value = 0.06;
      o.connect(g);
      g.connect(ac.destination);
      const t = ac.currentTime;
      o.start(t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.stop(t + 0.2);
    } catch {}
  };
  return (
    <SoundContext.Provider value={{ enabled, setEnabled, playBoop }}>
      {children}
    </SoundContext.Provider>
  );
}
export function useSound() {
  const c = useContext(SoundContext);
  if (!c) throw new Error("useSound within SoundProvider");
  return c;
}
