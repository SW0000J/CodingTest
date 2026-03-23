export type StudyTrack = "algorithm" | "coding-test";

export type VisualizationKind = "array" | "graph" | "timeline";

export interface StudyEntry {
  id: number;
  day: number;
  date: string;
  slug: string;
  hasPage: boolean;
  track: StudyTrack;
  category: string;
  title: string;
  difficulty: string;
  summary: string;
  notes: string[];
  objectives: string[];
  keyPoints: string[];
  cppPath: string;
  cppSource: string;
  visualizationKind: VisualizationKind;
  visualizationTitle: string;
  visualizationDescription: string;
}

export interface StudyPageInput {
  day: number;
  date: string;
  slug: string;
  category: string;
  title: string;
  difficulty: string;
  summary: string;
  notes: string[];
  objectives: string[];
  keyPoints: string[];
  cppPath: string;
  visualizationKind: VisualizationKind;
  visualizationTitle: string;
  visualizationDescription: string;
}

export interface StudyTrackConfig {
  key: StudyTrack;
  title: string;
  description: string;
}

export interface StudyTopicConfig {
  title: string;
  category: string;
}
