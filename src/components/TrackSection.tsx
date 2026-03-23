import { Link } from "react-router-dom";
import { getTrackEntries, groupedCategories } from "../data/studies";
import type { StudyTrack } from "../types";

interface TrackSectionProps {
  track: StudyTrack;
  title: string;
  description: string;
}

export function TrackSection({ track, title, description }: TrackSectionProps) {
  const entries = getTrackEntries(track);
  const categories = groupedCategories[track];

  return (
    <section className="track-card">
      <div className="track-head">
        <div>
          <p className="section-label">{track === "algorithm" ? "Algorithms" : "Problem Types"}</p>
          <h2>{title}</h2>
        </div>
        <p className="track-description">{description}</p>
      </div>

      <div className="track-grid">
        <div className="sub-card">
          <h3>리스트</h3>
          <ul className="study-list">
            {entries.map((entry) => (
              <li key={entry.slug}>
                {entry.hasPage ? (
                  <Link to={`/study/${entry.track}/${entry.slug}`} className="study-link">
                    <span className="study-index">
                      {entry.day.toString().padStart(2, "0")}.
                    </span>
                    <span>
                      <strong>{entry.title}</strong>
                      <small>
                        {entry.category} · {entry.date}
                      </small>
                    </span>
                  </Link>
                ) : (
                  <div className="study-link study-link-disabled">
                    <span className="study-index">
                      {entry.day.toString().padStart(2, "0")}.
                    </span>
                    <span>
                      <strong>{entry.title}</strong>
                      <small>
                        {entry.category} · {entry.date}
                      </small>
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="sub-card">
          <h3>{track === "algorithm" ? "세부 알고리즘" : "코딩테스트 유형"}</h3>
          <ul className="tag-list">
            {categories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
          <div className="note-box">
            <p>짧은 학습 기록을 순서대로 추가하면 자연스럽게 복습 가능한 아카이브가 완성됩니다.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
