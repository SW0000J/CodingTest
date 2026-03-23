export function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">C++ Algorithm Archive</p>
        <h1>짧지만 꾸준히 쌓아가는 알고리즘과 코딩테스트 학습 기록</h1>
        <p className="hero-text">
          본 페이지는 알고리즘의 개념 정리, C++ 풀이, 그리고 시각적 이해를 한 페이지에
          모아두는 개인 학습 허브입니다.
          <br />
          또한, 알고리즘에 대한 이해를 바탕으로 코딩테스트를 병행해 짧은 학습을 꾸준히
          이어가며, 쌓인 기록을 클릭 한 번으로 다시 복기할 수 있도록 구성했습니다.
        </p>
      </div>
      <div className="hero-panel">
        <div className="hero-stat">
          <span>학습 구성</span>
          <strong>알고리즘 + 코딩테스트</strong>
        </div>
        <div className="hero-stat">
          <span>기록 방식</span>
          <strong>리스트와 상세 페이지</strong>
        </div>
        <div className="hero-stat">
          <span>구현 언어</span>
          <strong>C++</strong>
        </div>
      </div>
    </section>
  );
}
