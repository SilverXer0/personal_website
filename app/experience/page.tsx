import type { Metadata } from "next";
import { awards, experience } from "../portfolio-data";
import ExperienceRoute from "./ExperienceRoute";

export const metadata: Metadata = { title: "Experience", description: "I work on Plaid’s Developer Dashboard. Here’s what I’ve worked on along the way." };

export default function Page() {
  return (
    <article className="wrap index-page">
      <header className="index-heading experience-heading">
        <h1>Experience</h1>
      </header>
      <ExperienceRoute jobs={experience} />
      <section className="academic-highlights" id="awards" aria-labelledby="academic-title">
        <div>
          <h2 id="academic-title">Academic highlights</h2>
          <p>I earned by Bachelors of Science in Computer Science at Cal Poly SLO.</p>
        </div>
        <ul className="award-list">
          {awards.map((award) => (
            <li key={award.title}>
              <span>{award.title}</span>
              <span>{award.org} · {award.year}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
