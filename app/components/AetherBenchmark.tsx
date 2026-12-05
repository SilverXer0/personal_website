"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const throughput = [
  { backend: "pwrite", rate: 493.31 },
  { backend: "io_uring", rate: 879.71 },
];

const duration = 650;
const maxThroughput = 1000;

export default function AetherBenchmark() {
  const chartRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || typeof IntersectionObserver !== "function") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Visitors who land with the chart already in view get the result immediately.
    if (motion.matches || chart.getBoundingClientRect().top < window.innerHeight) return;

    let frame = 0;
    let startedAt: number | null = null;
    setProgress(0);

    function animate(now: number) {
      startedAt ??= now;
      const time = Math.min(1, (now - startedAt) / duration);
      setProgress(1 - (1 - time) ** 3);

      if (time < 1) frame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.25 });

    function finishForReducedMotion() {
      if (!motion.matches) return;
      observer.disconnect();
      cancelAnimationFrame(frame);
      setProgress(1);
    }

    observer.observe(chart);
    motion.addEventListener("change", finishForReducedMotion);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", finishForReducedMotion);
    };
  }, []);

  return (
    <figure
      ref={chartRef}
      className="aether-benchmark"
      style={{ "--benchmark-progress": progress } as CSSProperties}
    >
      <figcaption>Compression throughput <span>500 MB of random data · 6 workers · Ubuntu VM</span></figcaption>
      <ul>
        {throughput.map(({ backend, rate }) => (
          <li key={backend}>
            <code>{backend}</code>
            <span className="benchmark-value" aria-hidden="true">{(rate * progress).toFixed(1)} MB/s</span>
            <span className="sr-only">{rate.toFixed(1)} MB/s</span>
            <div className="benchmark-track" aria-hidden="true">
              <span style={{ width: `${rate / maxThroughput * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
