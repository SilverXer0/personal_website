"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function HobbyClip({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    const syncPlayback = () => {
      if (inView && !document.hidden && !motion.matches) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.2;
      syncPlayback();
    }, { threshold: 0.2 });

    observer.observe(video);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [failed]);

  return failed ? (
    <Image src={poster} alt="" fill unoptimized />
  ) : (
    <video
      ref={videoRef}
      className="hobby-loop"
      aria-hidden="true"
      muted
      loop
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload="metadata"
      poster={poster}
      src={src}
      onError={() => setFailed(true)}
    />
  );
}
