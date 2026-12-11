import Image from "next/image";
import Link from "next/link";
import LegacySectionLinks from "./components/LegacySectionLinks";
import { plaidDashboard } from "./portfolio-data";

export default function Home() {
  return (
    <>
      <LegacySectionLinks />
      <section className="wrap home-opening" aria-labelledby="intro-title">
        <div className="home-intro">
          <h1 id="intro-title">Sharan <em>Krishna</em></h1>
          <p>I’m a software engineer working on Plaid’s <a href={plaidDashboard} target="_blank" rel="noreferrer">Developer Dashboard</a>. This portfolio is where you can learn more about me!</p>
          <div className="home-actions">
            <Link href="/work" className="home-primary">See my work</Link>
          </div>
        </div>
        <div className="home-portrait media-frame media-zoom">
          <Image
            src="/photos/pfp.JPG"
            alt="Illustration of a character looking up at falling autumn leaves"
            fill
            priority
            sizes="(max-width: 520px) 92vw, (max-width: 720px) 480px, (max-width: 1100px) 42vw, 480px"
          />
        </div>
      </section>

      <section className="wrap home-index" aria-labelledby="browse-title">
        <h2 id="browse-title">Start anywhere</h2>
        <div className="home-index-grid">
          <article data-scroll-reveal>
            <h3><Link href="/work">Work</Link></h3>
            <p>Some projects, just things I built to learn and have fun.</p>
            <Link className="text-link" href="/work#aether">See my compressor's benchmark</Link>
          </article>
          <article data-scroll-reveal>
            <h3><Link href="/writing">Writing</Link></h3>
            <p>Papers on concurrency, load balancing, and using machine learning to find a mouse sensitivity.</p>
            <Link className="text-link" href="/writing#aim-trainer-paper">Read my sensitivity paper</Link>
          </article>
          <article data-scroll-reveal>
            <h3><Link href="/experience">Experience</Link></h3>
            <p>Places I've worked and the things I did there.</p>
            <Link className="text-link" href="/experience">See the timeline</Link>
          </article>
          <article data-scroll-reveal>
            <h3><Link href="/about">About</Link></h3>
            <p>Valorant edits, too many peripherals, and what I’m into outside work.</p>
            <Link className="text-link" href="/about#highlights-title">Watch the montages</Link>
          </article>
        </div>
      </section>
    </>
  );
}
