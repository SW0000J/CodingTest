import {
  algorithmTopicsConfig,
  codingTestTopicsConfig,
  studyTracksConfig
} from "../config/study-config";
import type { StudyEntry, StudyTrack } from "../types";

const cppSourceModules = import.meta.glob("../../content/cpp/**/*.cpp", {
  query: "?raw",
  import: "default",
  eager: true
}) as Record<string, string>;

const pageModules = import.meta.glob("../content-pages/**/*.ts", {
  eager: true,
  import: "default"
}) as Record<string, StudyEntry>;

function getCppSource(cppPath: string) {
  const normalizedPath = `../../${cppPath}`;
  return cppSourceModules[normalizedPath] ?? "";
}

function createPlaceholderEntry(
  id: number,
  day: number,
  track: StudyTrack,
  title: string,
  category: string
): StudyEntry {
  return {
    id,
    day,
    date: "TBD",
    slug: `${track}-${day.toString().padStart(2, "0")}`,
    hasPage: false,
    track,
    category,
    title,
    difficulty: day <= 10 ? "Easy" : day <= 28 ? "Medium" : "Hard",
    summary: "학습을 완료한 뒤 이 페이지에 개념 정리, C++ 풀이, 회고를 추가할 예정입니다.",
    notes: [],
    objectives: [],
    keyPoints: [],
    cppPath: "TBD",
    cppSource: "",
    visualizationKind: "array",
    visualizationTitle: "준비 중",
    visualizationDescription: "학습을 완료하면 알고리즘 이해를 돕는 시각화를 연결합니다."
  };
}

function attachCppSource(study: StudyEntry): StudyEntry {
  if (!study.cppPath || study.cppPath === "TBD") {
    return study;
  }

  return {
    ...study,
    cppSource: getCppSource(study.cppPath)
  };
}

function loadContentPages() {
  return Object.values(pageModules).map(attachCppSource);
}

const contentPages = loadContentPages();

function getContentPage(track: StudyTrack, day: number) {
  return contentPages.find((study) => study.track === track && study.day === day);
}

function buildTrackStudies(
  track: StudyTrack,
  startId: number,
  topics: { title: string; category: string }[]
) {
  return topics.map((topic, index) => {
    const day = index + 1;
    return (
      getContentPage(track, day) ??
      createPlaceholderEntry(startId + index, day, track, topic.title, topic.category)
    );
  });
}

export const studyTracks = studyTracksConfig;

export const studies: StudyEntry[] = [
  ...contentPages.filter((study) => study.day === 0 && study.track === "algorithm"),
  ...buildTrackStudies("algorithm", 10, algorithmTopicsConfig),
  ...contentPages.filter((study) => study.day === 0 && study.track === "coding-test"),
  ...buildTrackStudies("coding-test", 100, codingTestTopicsConfig)
];

export const groupedCategories = studies.reduce<Record<StudyTrack, string[]>>(
  (acc, study) => {
    if (!acc[study.track].includes(study.category)) {
      acc[study.track].push(study.category);
    }
    return acc;
  },
  {
    algorithm: [],
    "coding-test": []
  }
);

export function getTrackEntries(track: StudyTrack) {
  return studies
    .filter((study) => study.track === track)
    .sort((a, b) => a.day - b.day);
}

export function getStudyBySlug(track: StudyTrack, slug: string) {
  return studies.find((study) => study.track === track && study.slug === slug);
}
