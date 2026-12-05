"use client";

import { useEffect, useRef, useState } from "react";

export default function KitsuFlow() {
  const flowRef = useRef<HTMLElement>(null);
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    const flow = flowRef.current;
    if (!flow || typeof IntersectionObserver !== "function") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.4) return;
      observer.disconnect();
      if (!motion.matches) setHighlight(true);
    }, { threshold: 0.4 });

    const stopForReducedMotion = () => {
      if (!motion.matches) return;
      observer.disconnect();
      setHighlight(false);
    };

    observer.observe(flow);
    motion.addEventListener("change", stopForReducedMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stopForReducedMotion);
    };
  }, []);

  return (
    <figure className="kitsu-flow" ref={flowRef} data-flow-highlight={highlight}>
      <figcaption>From catalog to recommendations</figcaption>
      <dl>
        <div><dt>Load the catalog</dt><dd>Jikan → PostgreSQL</dd></div>
        <div><dt>Rank offline</dt><dd>Synopsis similarity, genre matching, and diversity reranking</dd></div>
        <div><dt>Serve the saved rankings</dt><dd>Go API with Redis caching</dd></div>
      </dl>
    </figure>
  );
}
