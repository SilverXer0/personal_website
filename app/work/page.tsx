import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProjectNotes from "../components/ProjectNotes";
import { aimTrainer } from "../portfolio-data";

export const metadata: Metadata = { title: "Work", description: "Projects in infrastructure, recommendations, and the games I play." };

export default function Page() {
  return (
    <article className="wrap index-page">
      <header className="index-heading">
        <h1>Work</h1>
        <p>Projects in infrastructure, recommendations, and the games I play.</p>
      </header>
      <article className="featured" id="aim-trainer">
        <div className="featured-media media-frame media-zoom">
          <Image
            src={aimTrainer.img}
            alt="Aim Trainer running in Unity with yellow targets in a practice room"
            fill
            sizes="(max-width: 720px) 92vw, (max-width: 1320px) 48vw, 650px"
          />
        </div>
        <div className="featured-copy">
          <p className="meta">{aimTrainer.tech.join(" / ")} · Cal Poly senior project</p>
          <h2>{aimTrainer.name}</h2>
          <p>{aimTrainer.description}</p>
          <div className="inline-links">
            <a href={aimTrainer.href} target="_blank" rel="noreferrer">GitHub</a>
            <Link href="/writing#aim-trainer-paper">Read the paper</Link>
          </div>
        </div>
      </article>
      <ProjectNotes />
    </article>
  );
}
