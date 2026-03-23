import { createAlgorithmStudy } from "../../data/createAlgorithmStudy";

export default createAlgorithmStudy({
  day: 0,
  date: "2026-03-23",
  slug: "example",
  category: "Example",
  title: "Example",
  difficulty: "Easy",
  summary: "실제 학습 페이지가 어떤 식으로 구성될지 미리 보는 예제 페이지입니다.",
  notes: [
    "이 영역은 공부 기록을 길게 남기는 본문 영역입니다. 알고리즘의 핵심 개념, 접근 방식, 주의할 점, 직접 느낀 포인트를 문단 형태로 정리할 수 있습니다.",
    "예를 들어 배열 순회라면 왜 선형 탐색이 기본이 되는지, 시간 복잡도는 어떻게 판단하는지, 어떤 문제에서 자주 쓰이는지를 차분히 적어둘 수 있습니다.",
    "나중에는 이 부분을 날짜별 회고나 풀이 전략, 틀렸던 이유 정리로 확장해도 자연스럽게 이어집니다."
  ],
  objectives: [
    "하루 학습 페이지의 기본 구성을 확인하기",
    "개념 정리, 핵심 포인트, 시각화 영역의 배치를 미리 점검하기",
    "이후 실제 학습 내용을 어떤 형식으로 채울지 감 잡기"
  ],
  keyPoints: [
    "각 날짜의 상세 페이지는 공부 완료 후 직접 채워 넣습니다.",
    "C++ 풀이 파일 경로와 시각화 설명을 한 화면에서 관리할 수 있습니다.",
    "현재 예제는 구조를 보여주기 위한 샘플이며 실제 내용은 추후 교체하면 됩니다."
  ],
  cppPath: "content/cpp/day00_example/main.cpp",
  visualizationKind: "array",
  visualizationTitle: "예제 시각화",
  visualizationDescription: "포인터와 배열 셀 강조를 통해 시각화 영역이 어떻게 배치될지 보여줍니다."
});
