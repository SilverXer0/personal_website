"use client";

import { useEffect, useRef } from "react";
import { useSiteMusic } from "./SiteMusic";

type YouTubePlayer = { destroy: () => void; getPlayerState: () => number };
type YouTubeApi = {
  Player: new (iframe: HTMLIFrameElement, options: {
    events: {
      onReady: (event: { target: YouTubePlayer }) => void;
      onStateChange: (event: { data: number }) => void;
      onError: () => void;
    };
  }) => YouTubePlayer;
  PlayerState: { PLAYING: number; BUFFERING: number };
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApi: Promise<YouTubeApi> | undefined;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);

  youtubeApi ??= new Promise<YouTubeApi>((resolve, reject) => {
    const script = document.createElement("script");
    const previousReady = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      window.onYouTubeIframeAPIReady = previousReady;
      if (window.YT?.Player) resolve(window.YT);
      else reject(new Error("The YouTube player API could not initialize."));
      previousReady?.();
    };
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      window.onYouTubeIframeAPIReady = previousReady;
      script.remove();
      reject(new Error("The YouTube player API could not load."));
    };
    document.head.append(script);
  }).catch((error) => {
    youtubeApi = undefined;
    throw error;
  });

  return youtubeApi;
}

export default function YouTubeMontage({ id, title }: { id: string; title: string }) {
  const container = useRef<HTMLDivElement>(null);
  const { setVideoPlaying } = useSiteMusic();

  useEffect(() => {
    if (!container.current) return;

    const source = Symbol(id);
    const iframe = document.createElement("iframe");
    const url = new URL(`https://www.youtube-nocookie.com/embed/${id}`);
    url.searchParams.set("enablejsapi", "1");
    url.searchParams.set("origin", window.location.origin);
    url.searchParams.set("playsinline", "1");
    iframe.src = url.href;
    iframe.title = `${title} · Valorant montage by mythra`;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    container.current.append(iframe);

    let player: YouTubePlayer | undefined;
    let disposed = false;

    void loadYouTubeApi().then((api) => {
      if (disposed) return;

      function reportState(state: number) {
        if (!disposed) {
          setVideoPlaying(source, state === api.PlayerState.PLAYING || state === api.PlayerState.BUFFERING);
        }
      }

      player = new api.Player(iframe, {
        events: {
          onReady: ({ target }) => reportState(target.getPlayerState()),
          onStateChange: ({ data }) => reportState(data),
          onError: () => {
            if (!disposed) setVideoPlaying(source, false);
          },
        },
      });
    }).catch(() => {
      // The embed can still be used when the API script is unavailable.
    });

    return () => {
      disposed = true;
      setVideoPlaying(source, false);
      player?.destroy();
      iframe.remove();
    };
  }, [id, title, setVideoPlaying]);

  return <div className="montage-embed" ref={container} />;
}
