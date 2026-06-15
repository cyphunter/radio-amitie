"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { siteConfig } from "@/lib/site-config";

export type PlayerStatus = "idle" | "buffering" | "playing" | "error";

type NowPlaying = { title: string; artist: string; cover: string | null; isLive: boolean };

type PlayerContextValue = {
  status: PlayerStatus;
  isActive: boolean;
  hasStream: boolean;
  stationName: string;
  nowPlaying: string;
  cover: string | null;
  volume: number;
  muted: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

const VOL_KEY = "ra:volume";
const MUTE_KEY = "ra:muted";

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const streamUrl = siteConfig.stream.url;
  const hasStream = streamUrl.trim().length > 0;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<PlayerStatus>("idle");
  const [volume, setVolumeState] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [np, setNp] = useState<NowPlaying | null>(null);

  // Restaure le volume / mute persistés au mount.
  useEffect(() => {
    try {
      const v = localStorage.getItem(VOL_KEY);
      const m = localStorage.getItem(MUTE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restauration unique au mount
      if (v !== null) setVolumeState(Math.min(1, Math.max(0, Number(v))));
      if (m !== null) setMuted(m === "1");
    } catch {
      /* localStorage indisponible : on garde les défauts */
    }
  }, []);

  // Now-playing : interroge l'API RadioKing pour afficher le titre en cours en
  // continu (même avant de lancer la lecture). Léger, coupé quand l'onglet est caché.
  useEffect(() => {
    const api = siteConfig.stream.nowPlayingApi;
    if (!api) return;
    let alive = true;

    const fetchNow = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const r = await fetch(`${api}?_=${Date.now()}`, { cache: "no-store" });
        if (!r.ok) return;
        const d = await r.json();
        if (!alive) return;
        setNp({
          title: typeof d.title === "string" ? d.title : "",
          artist: typeof d.artist === "string" ? d.artist : "",
          cover: typeof d.cover === "string" ? d.cover : null,
          isLive: Boolean(d.is_live),
        });
      } catch {
        /* réseau / CORS indisponible : on garde le libellé par défaut */
      }
    };

    fetchNow();
    const timer = setInterval(fetchNow, 20000);
    const onVis = () => {
      if (document.visibilityState === "visible") fetchNow();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      alive = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Synchronise volume / mute vers l'élément audio.
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const a = new Audio();
    a.preload = "none";
    a.volume = muted ? 0 : volume;
    a.addEventListener("playing", () => setStatus("playing"));
    a.addEventListener("waiting", () => setStatus("buffering"));
    a.addEventListener("stalled", () => setStatus("buffering"));
    a.addEventListener("error", () => setStatus("error"));
    a.addEventListener("pause", () => setStatus((s) => (s === "error" ? s : "idle")));
    audioRef.current = a;
    return a;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const play = useCallback(() => {
    if (!hasStream) return;
    const a = ensureAudio();
    setStatus("buffering");
    // (Re)cale sur le bord live à chaque lecture pour éviter de lire un buffer ancien.
    a.src = `${streamUrl}${streamUrl.includes("?") ? "&" : "?"}_=${Date.now()}`;
    a.play().catch(() => setStatus("error"));
  }, [hasStream, streamUrl, ensureAudio]);

  const pause = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    a.pause();
    a.removeAttribute("src");
    a.load();
    setStatus("idle");
  }, []);

  const isActive = status === "playing" || status === "buffering";

  // Couplage son → scène : <html data-playing> intensifie les effets ambiants.
  useEffect(() => {
    const root = document.documentElement;
    if (isActive) root.setAttribute("data-playing", "");
    else root.removeAttribute("data-playing");
    return () => root.removeAttribute("data-playing");
  }, [isActive]);

  const toggle = useCallback(() => {
    if (isActive) pause();
    else play();
  }, [isActive, pause, play]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.min(1, Math.max(0, v));
    setVolumeState(clamped);
    setMuted(clamped === 0);
    try {
      localStorage.setItem(VOL_KEY, String(clamped));
      localStorage.setItem(MUTE_KEY, clamped === 0 ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      try {
        localStorage.setItem(MUTE_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  // Coupe proprement à l'unmount.
  useEffect(() => {
    return () => {
      const a = audioRef.current;
      if (a) {
        a.pause();
        a.removeAttribute("src");
        a.load();
      }
    };
  }, []);

  const nowPlaying = useMemo(() => {
    if (np) {
      const t = [np.artist, np.title].filter(Boolean).join(" — ").trim();
      if (t) return t;
      if (np.isLive) return "Émission en direct";
    }
    return siteConfig.stream.defaultNowPlaying;
  }, [np]);

  const value = useMemo<PlayerContextValue>(
    () => ({
      status,
      isActive,
      hasStream,
      stationName: siteConfig.stream.stationName,
      nowPlaying,
      cover: np?.cover ?? null,
      volume,
      muted,
      play,
      pause,
      toggle,
      setVolume,
      toggleMute,
    }),
    [status, isActive, hasStream, nowPlaying, np, volume, muted, play, pause, toggle, setVolume, toggleMute],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer doit être utilisé dans <PlayerProvider>");
  return ctx;
}
