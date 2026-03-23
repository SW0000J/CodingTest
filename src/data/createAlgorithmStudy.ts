import type { StudyEntry, StudyPageInput } from "../types";

export function createAlgorithmStudy(input: StudyPageInput): StudyEntry {
  return {
    id: input.day,
    day: input.day,
    date: input.date,
    slug: input.slug,
    hasPage: true,
    track: "algorithm",
    category: input.category,
    title: input.title,
    difficulty: input.difficulty,
    summary: input.summary,
    notes: input.notes,
    objectives: input.objectives,
    keyPoints: input.keyPoints,
    cppPath: input.cppPath,
    cppSource: "",
    visualizationKind: input.visualizationKind,
    visualizationTitle: input.visualizationTitle,
    visualizationDescription: input.visualizationDescription
  };
}
