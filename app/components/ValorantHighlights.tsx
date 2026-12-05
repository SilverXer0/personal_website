"use client";

import { useState } from "react";
import { montages } from "../portfolio-data";
import HobbyClip from "./HobbyClip";
import YouTubeMontage from "./YouTubeMontage";

export default function ValorantHighlights() {
  const [selected, setSelected] = useState<(typeof montages)[number] | null>(null);

  return (
    <section className="about-valorant" aria-labelledby="highlights-title">
      <div className="about-valorant-copy">
        <h2 id="highlights-title">Valorant edits</h2>
        <p>I edit my Valorant clips into montages. I’m pretty good at this game, but my CS2 inventory costs too much to fully quit.</p>
      </div>
      <div className="about-valorant-media">
        <div className={`highlights-player media-frame${selected ? "" : " media-zoom"}`} id="montage-player">
          {selected ? (
            <YouTubeMontage key={selected.id} id={selected.id} title={selected.title} />
          ) : (
            <HobbyClip src="/photos/outside/360-loop.mp4" poster="/photos/outside/360_static.jpg" />
          )}
        </div>
        <div className="montage-toolbar">
          <div className="montage-selector" role="group" aria-label="Valorant videos">
            <button type="button" aria-pressed={selected === null} aria-controls="montage-player" onClick={() => setSelected(null)}>
              Preview
            </button>
            {montages.map((montage) => (
              <button
                key={montage.id}
                type="button"
                aria-pressed={selected?.id === montage.id}
                aria-controls="montage-player"
                onClick={() => setSelected(montage)}
              >
                {montage.title}
              </button>
            ))}
          </div>
          {selected && (
            <a className="montage-fallback" href={`https://www.youtube.com/watch?v=${selected.id}`} target="_blank" rel="noreferrer" aria-label={`Watch ${selected.title} on YouTube`}>
              Watch on YouTube
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
