# Coding Test Study Hub

알고리즘 개념 정리, C++ 풀이, 그리고 시각적 이해를 한 페이지에 모아두는 개인 학습 허브입니다.
알고리즘 학습과 코딩테스트 준비를 함께 기록할 수 있도록 구성했고, 짧지만 꾸준한 공부 흐름이 자연스럽게 쌓이도록 설계했습니다.

## 프로젝트 설명

이 프로젝트는 다음 흐름을 목표로 합니다.

- 메인 페이지에서 `알고리즘 공부`와 `코딩테스트 공부`를 구분해서 보여줍니다.
- 각 트랙에는 전체 학습 로드맵이 순서대로 정리됩니다.
- 실제로 작성한 학습 페이지만 상세 페이지로 열립니다.
- 상세 페이지에는 공부 기록, 핵심 포인트, 시각화, C++ 코드 전문이 함께 표시됩니다.
- 본 프로젝트의 페이징 및 시각화는 AI Agent 및 Assistant의 도움을 받았습니다.

## 프로젝트 구조

- `src/config/study-config.ts`
  알고리즘/코딩테스트 로드맵과 메인 화면용 트랙 설명을 관리합니다.
- `src/data/createAlgorithmStudy.ts`
  알고리즘 페이지 데이터를 만드는 함수입니다.
- `src/data/createCodingTestStudy.ts`
  코딩테스트 페이지 데이터를 만드는 함수입니다.
- `src/content-pages/algorithm/*.ts`
  알고리즘 상세 페이지 데이터 파일 위치입니다.
- `src/content-pages/coding-test/*.ts`
  코딩테스트 상세 페이지 데이터 파일 위치입니다.
- `src/data/studies.ts`
  트랙 설정, 페이지 데이터, C++ 원문을 합쳐 실제 화면에서 사용하는 목록을 만듭니다.
- `content/cpp/...`
  각 페이지와 연결되는 C++ 소스 파일 위치입니다.

## 설치

프로젝트 루트에서 의존성을 설치합니다.

```powershell
npm.cmd install
```

## 실행

개발 서버를 실행합니다.

```powershell
npm.cmd run dev
```

기본 주소는 보통 `http://localhost:5173` 입니다.

## 빌드

배포용 정적 파일을 생성합니다.

```powershell
npm.cmd run build
```

빌드 결과물은 `dist` 폴더에 생성됩니다.

## 결과 확인

빌드된 결과물을 로컬에서 미리 확인합니다.

```powershell
npm.cmd run preview
```

## 학습 데이터 추가 방법

현재 구조에서는 페이지 하나를 추가할 때 보통 파일 1개 또는 2개만 추가하면 됩니다.

1. 페이지 데이터 파일 추가

알고리즘 페이지는 `src/content-pages/algorithm/` 아래에, 코딩테스트 페이지는 `src/content-pages/coding-test/` 아래에 새 파일을 만듭니다.

예시:

```ts
// src/content-pages/algorithm/two-pointers.ts
import { createAlgorithmStudy } from "../../data/createAlgorithmStudy";

export default createAlgorithmStudy({
  day: 1,
  date: "2026-03-24",
  slug: "two-pointers",
  category: "탐색",
  title: "투 포인터",
  difficulty: "Easy",
  summary: "두 포인터의 기본 개념과 이동 기준을 정리합니다.",
  notes: ["공부 기록 본문"],
  objectives: ["학습 목표"],
  keyPoints: ["핵심 포인트"],
  cppPath: "content/cpp/day01_two_pointers/main.cpp",
  visualizationKind: "array",
  visualizationTitle: "포인터 이동",
  visualizationDescription: "배열 위에서 두 포인터가 이동하는 흐름"
});
```

코딩테스트 페이지는 `createCodingTestStudy(...)`를 사용하면 됩니다.

2. 필요하면 C++ 파일 추가

```cpp
// content/cpp/day01_two_pointers/main.cpp
```

`cppPath`와 실제 파일 경로가 일치하면 상세 페이지에서 소스코드 전문이 자동으로 표시됩니다.

3. 로드맵에 없는 새 주제를 추가하고 싶다면

`src/config/study-config.ts`의 `algorithmTopicsConfig` 또는 `codingTestTopicsConfig`에 제목과 카테고리를 추가하면 됩니다.

즉, 이미 로드맵에 있는 순번을 채우는 경우:

- 페이지 데이터 파일 1개
- 필요 시 C++ 파일 1개

새 로드맵 항목까지 추가하는 경우:

- 로드맵 설정 수정 1회
- 페이지 데이터 파일 1개
- 필요 시 C++ 파일 1개

## 시각화 방법

현재 시각화는 `VisualizationPreview` 컴포넌트와 `visualizationKind` 값으로 연결됩니다.

사용 가능한 기본 타입:

- `array`
- `graph`
- `timeline`

페이지 데이터에서 아래 값을 지정하면 됩니다.

```ts
visualizationKind: "array",
visualizationTitle: "포인터 이동",
visualizationDescription: "배열 위에서 두 포인터가 이동하는 흐름"
```

새로운 시각화 형식을 만들고 싶다면 다음 순서로 확장하면 됩니다.

1. `src/types.ts`의 `VisualizationKind`에 새 타입 추가
2. `src/components/VisualizationPreview.tsx`에 새 렌더링 추가
3. 페이지 데이터 파일에서 새 타입 사용

## 자동 생성 파일과 무시 파일

이 프로젝트에는 직접 작성하지 않아도 되는 파일들이 있습니다.
이 파일들은 설치나 실행, 빌드 과정에서 자동으로 생성되며 `.gitignore`로 관리됩니다.

대표 예시:

- `node_modules/`
- `dist/`
- `*.tsbuildinfo`
- `vite.config.js`
- `vite.config.d.ts`
- `.vscode/`
- `*.log`
- `.env*`

즉, 저장소를 새로 받아도 위 파일들을 직접 만들 필요는 없습니다.

## 저장소를 새로 받은 뒤 해야 할 일

처음 `git clone` 또는 `git pull` 후에는 보통 아래만 하면 됩니다.

```powershell
npm.cmd install
npm.cmd run dev
```

필요한 캐시 파일, 타입 빌드 정보, 빌드 결과물은 실행 과정에서 자동으로 생성됩니다.

직접 추가하거나 수정해야 하는 파일은 보통 아래 둘 중 하나입니다.

- `src/content-pages/...` 아래의 학습 페이지 데이터 파일
- `content/cpp/...` 아래의 C++ 소스 파일

## 현재 예제 페이지

현재는 예제 페이지만 실제 상세 페이지로 연결되어 있습니다.

- `src/content-pages/algorithm/example.ts`
- `src/content-pages/coding-test/example.ts`

이 구조를 기준으로 앞으로 페이지를 하나씩 추가해 나가면 됩니다.

## To-do

- C++ 코드 하이라이팅 영역 추가
- 알고리즘별 맞춤 인터랙티브 시각화 컴포넌트 분리
- 학습 체크, 검색 기능 추가