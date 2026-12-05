"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const destinations: Record<string, string> = {
  "#projects": "/work",
  "#aim-trainer": "/work#aim-trainer",
  "#kitsu": "/work#kitsu",
  "#aether": "/work#aether",
  "#aurora": "/work#aurora",
  "#moodmuse": "/work#moodmuse",
  "#experience": "/experience",
  "#papers": "/writing",
  "#scalable-concurrency": "/writing#scalable-concurrency",
  "#load-balancing": "/writing#load-balancing",
  "#aim-trainer-paper": "/writing#aim-trainer-paper",
  "#about": "/about",
  "#hobbies": "/about#hobbies",
  "#awards": "/experience#awards",
};

export default function LegacySectionLinks({ links = destinations }: { links?: Record<string, string> }) {
  const router = useRouter();

  useEffect(() => {
    function followOldLink() {
      const href = links[window.location.hash];
      if (href) router.replace(href);
    }

    followOldLink();
    window.addEventListener("hashchange", followOldLink);
    return () => window.removeEventListener("hashchange", followOldLink);
  }, [links, router]);

  return null;
}
