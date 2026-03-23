import type { StudyEntry, StudyPageInput } from "../types";

export function createCodingTestStudy(input: StudyPageInput): StudyEntry {
  return {
    id: 1000 + input.day,
    day: input.day,
    date: input.date,
    slug: input.slug,
    hasPage: true,
    track: "coding-test",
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
