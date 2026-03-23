import { Hero } from "../components/Hero";
import { TrackSection } from "../components/TrackSection";
import { studyTracks } from "../data/studies";

export function HomePage() {
  return (
    <main className="page-shell">
      <Hero />
      <section className="overview">
        {studyTracks.map((track) => (
          <TrackSection
            key={track.key}
            track={track.key}
            title={track.title}
            description={track.description}
          />
        ))}
      </section>
    </main>
  );
}
