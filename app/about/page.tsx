import type { Metadata } from "next";
import Image from "next/image";
import LegacySectionLinks from "../components/LegacySectionLinks";
import { MusicToggle } from "../components/SiteMusic";
import ValorantHighlights from "../components/ValorantHighlights";
import { deskSetupPhoto, outsideWorkPhotos } from "../portfolio-data";

export const metadata: Metadata = { title: "About", description: "What I get up to away from work." };

export default function Page() {
  return (
    <article className="wrap index-page about-page">
      <LegacySectionLinks links={{ "#awards": "/experience#awards" }} />
      <header id="hobbies" className="about-opening">
        <div className="about-opening-copy">
          <h1>Outside <em>work.</em></h1>
          <p>I own more mice and keyboards than I probably need. Hiding the cables on this desk took way too much work, but was so worth it.</p>
        </div>
        <div className="about-desk-photo media-frame media-zoom">
          <Image src={deskSetupPhoto} alt="My desk setup with a keyboard, microphone, and sora wallpaper" fill priority unoptimized />
        </div>
      </header>

      <ValorantHighlights />

      <section className="about-music" aria-labelledby="music-title">
        <div className="about-piano-photo media-frame media-zoom">
          <Image src="/photos/outside/music.jpg" alt="A pianist’s hand over the keys" fill unoptimized />
        </div>
        <div className="about-music-copy">
          <h2 id="music-title">Music</h2>
          <p>I’m a classically trained pianist (California Certificate of Merit, Level 10) and an aspiring singer.</p>
        </div>
        <div className="about-song">
          <p>Here’s the song playing on the website that I like!</p>
          <a href="https://www.youtube.com/watch?v=BmcFbSbcKms" target="_blank" rel="noreferrer">Starfall · Intentions (Slowed + Reverb)</a>
          <MusicToggle inline />
        </div>
      </section>

      <ul className="about-photo-strip" aria-label="More things I’m into">
        {outsideWorkPhotos.map((photo) => (
          <li key={photo.name} data-scroll-reveal>
            <figure>
              <div className="about-strip-photo media-frame media-zoom">
                <Image src={photo.img} alt={photo.alt} fill unoptimized style={{ objectPosition: photo.crop }} />
              </div>
              <figcaption>
                <h2>{photo.name}</h2>
                <p>{photo.caption}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </article>
  );
}
