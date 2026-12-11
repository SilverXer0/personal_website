"use client";

import { Volume2, VolumeX } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type MusicStatus = "enabled" | "muted" | "blocked";

const preferenceKey = "portfolio-music-muted";
const MusicContext = createContext<{
  status: MusicStatus;
  toggle: () => void;
  setVideoPlaying: (source: symbol, playing: boolean) => void;
} | null>(null);

export function SiteMusic({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const videos = useRef(new Set<symbol>());
  const latestAttempt = useRef(0);
  const statusRef = useRef<MusicStatus>("enabled");
  const [status, setStatus] = useState<MusicStatus>("enabled");

  const updateStatus = useCallback((next: MusicStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const syncPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const attempt = ++latestAttempt.current;
    if (statusRef.current !== "enabled" || videos.current.size || document.hidden) {
      audio.pause();
      return;
    }

    void audio.play().catch((error: DOMException) => {
      if (attempt === latestAttempt.current && error.name !== "AbortError") {
        updateStatus("blocked");
      }
    });
  }, [updateStatus]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.1;
    try {
      if (window.localStorage.getItem(preferenceKey) === "true") updateStatus("muted");
    } catch {
      // Playback still works when storing a preference is unavailable.
    }

    function retryOnClick(event: MouseEvent) {
      if (statusRef.current !== "blocked" || videos.current.size || !event.isTrusted || event.button !== 0) return;
      // The music buttons handle playback themselves.
      if (event.target instanceof Element && event.target.closest(".music-toggle")) return;

      document.removeEventListener("click", retryOnClick, true);
      updateStatus("enabled");
      syncPlayback();
    }

    syncPlayback();
    document.addEventListener("click", retryOnClick, true);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      ++latestAttempt.current;
      audio.pause();
      document.removeEventListener("click", retryOnClick, true);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [syncPlayback, updateStatus]);

  const setVideoPlaying = useCallback((source: symbol, playing: boolean) => {
    if (videos.current.has(source) === playing) return;

    if (playing) videos.current.add(source);
    else videos.current.delete(source);
    syncPlayback();
  }, [syncPlayback]);

  function toggle() {
    const mute = statusRef.current === "enabled";
    updateStatus(mute ? "muted" : "enabled");
    try {
      window.localStorage.setItem(preferenceKey, String(mute));
    } catch {
      // The visitor can still control music for this page load.
    }
    syncPlayback();
  }

  return (
    <MusicContext.Provider value={{ status, toggle, setVideoPlaying }}>
      <audio ref={audioRef} src="/music/intentions-slow-reverb.mp3" preload="none" loop />
      {children}
    </MusicContext.Provider>
  );
}

export function useSiteMusic() {
  const music = useContext(MusicContext);
  if (!music) throw new Error("Music controls require SiteMusic.");
  return music;
}

export function MusicToggle({ inline = false }: { inline?: boolean }) {
  const { status, toggle } = useSiteMusic();
  const enabled = status === "enabled";
  const label = enabled ? "Mute music" : status === "muted" ? "Unmute music" : "Play background music";
  const Icon = enabled ? Volume2 : VolumeX;

  return (
    <button
      type="button"
      className={inline ? "music-toggle song-toggle" : "music-toggle nav-music-toggle"}
      data-enabled={enabled}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <Icon size={18} aria-hidden="true" />
      {inline && <span>{label}</span>}
    </button>
  );
}
