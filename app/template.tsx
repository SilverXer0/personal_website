"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

export default function Template({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) return;

    const entries = page.current?.querySelectorAll("[data-scroll-reveal]");
    if (!entries?.length) return;

    const observer = new IntersectionObserver((observedEntries) => {
      for (const { isIntersecting, target } of observedEntries) {
        if (!isIntersecting) continue;

        target.setAttribute("data-revealed", "");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px 24px" });

    entries.forEach((entry) => observer.observe(entry));
    return () => observer.disconnect();
  }, []);

  return <div ref={page} className="page-arrival">{children}</div>;
}
