import { Link, useParams } from "react-router-dom";
import { VisualizationPreview } from "../components/VisualizationPreview";
import { getStudyBySlug } from "../data/studies";
import type { StudyTrack } from "../types";

export function StudyDetailPage() {
  const params = useParams();
  const track = params.track as StudyTrack | undefined;
  const slug = params.slug;

  if (!track || !slug) {
    return <NotFound />;
  }

  const study = getStudyBySlug(track, slug);

  if (!study || !study.hasPage) {
    return <NotFound />;
  }

  return (
    <main className="page-shell detail-page">
      <Link to="/" className="back-link">
        ← 메인으로 돌아가기
      </Link>

      <section className="detail-hero">
        <div>
          <p className="eyebrow">
            Day {study.day.toString().padStart(2, "0")} · {study.category}
          </p>
          <h1>{study.title}</h1>
          <p className="hero-text">{study.summary}</p>
        </div>
        <div className="detail-badges">
          <span>{study.track === "algorithm" ? "알고리즘" : "코딩테스트"}</span>
          <span>{study.difficulty}</span>
          <span>{study.date}</span>
        </div>
      </section>

      <section className="detail-notes">
        <article className="content-card notes-card">
          <div className="section-heading">
            <h2>공부 기록</h2>
            <span className="section-chip">Study Notes</span>
          </div>
          <div className="notes-content">
            {study.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </article>
      </section>

      <section className="detail-grid">
        <article className="content-card">
          <h2>학습 목표</h2>
          <ul className="content-list">
            {study.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </article>

        <article className="content-card">
          <h2>핵심 포인트</h2>
          <ul className="content-list">
            {study.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>

        <article className="content-card visual-card">
          <div className="visual-head">
            <div>
              <h2>{study.visualizationTitle}</h2>
              <p>{study.visualizationDescription}</p>
            </div>
            <span className="visual-label">Visualization</span>
          </div>
          <VisualizationPreview kind={study.visualizationKind} />
        </article>

        <article className="content-card code-card">
          <div className="section-heading">
            <div>
              <h2>C++ 풀이 파일</h2>
              <p>학습 페이지와 연결된 C++ 소스 경로와 전문입니다.</p>
            </div>
            <span className="section-chip">Source Code</span>
          </div>
          <code>{study.cppPath}</code>
          <pre className="code-block">
            <code>{study.cppSource}</code>
          </pre>
        </article>
      </section>
    </main>
  );
}

function NotFound() {
  return (
    <main className="page-shell detail-page">
      <Link to="/" className="back-link">
        ← 메인으로 돌아가기
      </Link>
      <section className="content-card">
        <h1>학습 페이지를 찾을 수 없습니다.</h1>
        <p>목록에 아직 추가되지 않았거나 경로가 잘못되었습니다.</p>
      </section>
    </main>
  );
}
