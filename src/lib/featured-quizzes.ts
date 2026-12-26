import rawFeatured from "./featured-quizzes.json";
import { meaningText } from "./normalize-prompt";
import { parseQuiz, type GenerationInput, type Quiz } from "./quiz";

export type FeaturedQuiz = {
  slug: string;
  shortTitle: string;
  tagline: string;
  previewSheet: string;
  previewRow: number;
  quiz: Quiz;
};

export const featuredQuizzes: FeaturedQuiz[] = rawFeatured.map((entry) => ({
  ...entry,
  quiz: parseQuiz(entry.quiz),
}));

const byId = new Map(
  featuredQuizzes.map((entry) => [entry.quiz.id, entry.quiz]),
);

const inputKey = (subject: string, basis: string) =>
  `${meaningText(subject)}|${meaningText(basis)}`;

const byPrompt = new Map(
  featuredQuizzes.map((entry) => [
    inputKey(entry.quiz.settings.subject, entry.quiz.settings.basis),
    entry.quiz,
  ]),
);

export const featuredArtPaths = new Set(
  featuredQuizzes.flatMap((entry) =>
    [entry.quiz.questionArtwork?.url, entry.quiz.resultArtwork?.url].filter(
      (url): url is string => Boolean(url),
    ),
  ),
);

export function featuredQuizById(id: string): Quiz | null {
  return byId.get(id) ?? null;
}

export function featuredQuizByInput(input: GenerationInput): Quiz | null {
  if (input.questionCount !== 5 || input.tone !== "playful") return null;
  return byPrompt.get(inputKey(input.subject, input.basis)) ?? null;
}
