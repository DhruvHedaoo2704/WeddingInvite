import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Howl } from "howler";
import { wedding } from "@/data/wedding";
import { createAmbientWavUrl } from "@/lib/ambientMusic";

interface MusicContextValue {
  playing: boolean;
  /** Start only from a user gesture (e.g. opening the envelope). Safe to call repeatedly. */
  start: () => void;
  toggle: () => void;
  /** user preference shown on the opening screen */
  wantMusic: boolean;
  setWantMusic: (v: boolean) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);
const TARGET_VOLUME = 0.42;

export function MusicProvider({ children }: { children: ReactNode }) {
  const howl = useRef<Howl | null>(null);
  const wasPlayingBeforeHide = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [wantMusic, setWantMusic] = useState(true);

  const desired = useRef(false);

  const ensureHowl = useCallback(async (): Promise<Howl> => {
    if (howl.current) return howl.current;
    const custom = wedding.musicUrl;
    let customAvailable = false;
    if (custom) {
      try {
        const response = await fetch(custom, { method: "HEAD" });
        customAvailable = response.ok;
        if (!response.ok && response.status !== 404) {
          console.warn(`Optional music file returned HTTP ${response.status}; using the built-in score.`);
        }
      } catch (error) {
        console.warn("Unable to check the optional music file; using the built-in score.", error);
      }
    }
    const useCustom = Boolean(custom && customAvailable);
    const src = useCustom && custom ? custom : await createAmbientWavUrl();
    if (howl.current) return howl.current; // created while we were waiting
    howl.current = new Howl({
      src: [src],
      format: useCustom ? ["mp3"] : ["wav"],
      loop: true,
      volume: 0,
      html5: useCustom,
    });
    return howl.current;
  }, []);

  // Pre-render the synthesized score (in small slices) while the envelope idles.
  useEffect(() => {
    const id = window.setTimeout(() => void createAmbientWavUrl(), 900);
    return () => window.clearTimeout(id);
  }, []);

  const play = useCallback(async () => {
    desired.current = true;
    setPlaying(true);
    const h = await ensureHowl();
    if (!desired.current) return; // the guest paused while the score was still loading
    if (!h.playing()) h.play();
    h.fade(h.volume(), TARGET_VOLUME, 1400);
  }, [ensureHowl]);

  const pause = useCallback(() => {
    desired.current = false;
    wasPlayingBeforeHide.current = false;
    setPlaying(false);
    const h = howl.current;
    if (!h) return;
    h.fade(h.volume(), 0, 500);
    window.setTimeout(() => {
      if (!desired.current) howl.current?.pause();
    }, 520);
  }, []);

  const start = useCallback(() => {
    if (!desired.current) void play();
  }, [play]);

  const toggle = useCallback(() => {
    if (desired.current) pause();
    else void play();
  }, [pause, play]);

  // Courtesy: silence while the tab is hidden, resume only if it was playing.
  useEffect(() => {
    const onVisibility = () => {
      const h = howl.current;
      if (!h) return;
      if (document.hidden) {
        wasPlayingBeforeHide.current = playing;
        if (playing) h.pause();
      } else if (wasPlayingBeforeHide.current) {
        wasPlayingBeforeHide.current = false;
        h.play();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [playing]);

  useEffect(() => () => void howl.current?.unload(), []);

  const value = useMemo(
    () => ({ playing, start, toggle, wantMusic, setWantMusic }),
    [playing, start, toggle, wantMusic]
  );
  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside <MusicProvider>");
  return ctx;
}
