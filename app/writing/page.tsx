import type { Metadata } from "next";
import { papers } from "../portfolio-data";

export const metadata: Metadata = { title: "Writing", description: "Research and papers on concurrency, distributed systems, and aim training." };

export default function Page() {
  return (
    <article className="wrap index-page writing-page">
      <header className="index-heading">
        <h1>Writing</h1>
        <p>Research and papers on concurrency, distributed systems, and aim training.</p>
      </header>
      <ul className="paper-list">
        {papers.map((paper) => (
          <li key={paper.id} id={paper.id}>
            <span>{paper.title}</span>
            <div className="paper-links">
              <a href={paper.href} target="_blank" rel="noreferrer" aria-label={`PDF: ${paper.title}`}>PDF</a>
              {paper.externalUrl && (
                <a href={paper.externalUrl} target="_blank" rel="noreferrer">Cal Poly Digital Commons</a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}
