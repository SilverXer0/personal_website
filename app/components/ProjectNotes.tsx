import AetherBenchmark from "./AetherBenchmark";
import KitsuFlow from "./KitsuFlow";

export default function ProjectNotes() {
  return (
    <div className="project-notes">
      <article className="project-note" id="kitsu">
        <div className="project-note-copy">
          <h2>Kitsu</h2>
          <p>I built Kitsu to recommend anime without filling the results with sequels. It ranks candidates offline, caps entries per franchise, and serves the saved rankings through a Go API.</p>
          <a href="https://github.com/SilverXer0/Kitsu" target="_blank" rel="noreferrer">Explore Kitsu on GitHub</a>
        </div>
        <KitsuFlow />
      </article>

      <article className="project-note" id="aether">
        <div className="project-note-copy">
          <h2>Aether</h2>
          <p>I built a parallel compressor around Zstandard, then compared two ways to write the compressed chunks: synchronous <code>pwrite</code> and batched <code>io_uring</code> on Linux.</p>
          <a href="https://github.com/SilverXer0/Aether/blob/main/benchmarks_and_notes.md" target="_blank" rel="noreferrer">Read the benchmark notes</a>
        </div>
        <AetherBenchmark />
      </article>

      <div className="project-briefs">
        <article id="aurora">
          <h2>Aurora</h2>
          <p>Telemetry keeps arriving while someone asks what happened in the last few seconds. I split those jobs into a streaming ingest endpoint and a separate query endpoint, with recent readings in memory and older data in RocksDB.</p>
          <p className="project-methods"><code>StreamTelemetry</code> <span>and</span> <code>QueryWindow</code></p>
          <a href="https://github.com/SilverXer0/Aurora/blob/main/proto/telemetry.proto" target="_blank" rel="noreferrer">See the gRPC interface</a>
        </article>

        <article id="moodmuse">
          <h2>MoodMuse</h2>
          <p>I built an iOS app that recommends music based on how you’re feeling. Pick a mood, describe it, or use a selfie. The camera option uses Apple Vision on the device. Spotify supplies the tracks.</p>
          <a href="https://github.com/SilverXer0/MoodMuse" target="_blank" rel="noreferrer">Explore MoodMuse on GitHub</a>
        </article>
      </div>
    </div>
  );
}
