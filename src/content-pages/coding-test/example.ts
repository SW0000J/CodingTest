import { createCodingTestStudy } from "../../data/createCodingTestStudy";

export default createCodingTestStudy({
  day: 0,
  date: "2026-03-23",
  slug: "example",
  category: "Example",
  title: "Example",
  difficulty: "Easy",
  summary: "코딩테스트 학습 페이지의 예시 레이아웃을 보여주는 샘플 페이지입니다.",
  notes: [
    "코딩테스트 유형 학습에서는 문제를 바로 푸는 것보다 어떤 패턴으로 접근해야 하는지를 먼저 정리하는 것이 도움이 됩니다.",
    "이 공간에는 대표 문제 조건, 떠올려야 하는 알고리즘, 자주 나오는 실수, 시간 복잡도 기준 등을 짧은 문단으로 누적할 수 있습니다.",
    "알고리즘 학습과 연결되는 포인트까지 적어두면 복습할 때 훨씬 빠르게 감을 되찾을 수 있습니다."
  ],
  objectives: [
    "유형 중심 학습 페이지의 구성 방식을 확인하기",
    "문제 풀이 포인트와 시각화 블록을 어떤 식으로 둘지 미리 보기",
    "학습 후 내용을 추가할 기본 형식을 잡기"
  ],
  keyPoints: [
    "코딩테스트 유형별 페이지도 동일한 상세 레이아웃으로 누적할 수 있습니다.",
    "공부가 끝난 날에 날짜와 내용을 실제 값으로 바꾸면 됩니다.",
    "예제 이후 항목은 모두 로드맵 용도이며 상세 페이지는 아직 없습니다."
  ],
  cppPath: "content/cpp/day00_example/main.cpp",
  visualizationKind: "timeline",
  visualizationTitle: "예제 시각화",
  visualizationDescription: "유형별 학습이 누적되는 모습과 시각화 섹션 배치를 예시로 보여줍니다."
});
