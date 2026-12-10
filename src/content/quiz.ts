import { checkTask } from "./task-checks.ts";
import { examQuizzes } from "./exam-quizzes.ts";
import { quizzes } from "./quizzes.ts";

export type ChoiceQuestion = {
  kind: "choice";
  stageId: string;
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  why: string;
};

export type MultiQuestion = {
  kind: "multi";
  stageId: string;
  id: string;
  prompt: string;
  options: string[];
  /** Индексы верных вариантов; может быть пустым — тогда верный ответ «ничего не отмечать». */
  answers: number[];
  why: string;
};

export type CodeQuestion = {
  kind: "code";
  stageId: string;
  id: string;
  prompt: string;
  taskId: string;
  why: string;
};

export type Question = ChoiceQuestion | MultiQuestion | CodeQuestion;
export type ExamQuestion = MultiQuestion;

/** Сколько вопросов в одном наборе экзамена (из большего пула). */
export const EXAM_SIZE = 30;

const byId = new Map<string, Question>();
for (const questions of [...Object.values(quizzes), ...Object.values(examQuizzes)]) {
  for (const question of questions) {
    byId.set(question.id, question);
  }
}

export function questionsFor(stageId: string) {
  return quizzes[stageId] ?? [];
}

export function examQuestionsFor(stageId: string) {
  return examQuizzes[stageId] ?? [];
}

export function questionById(id: string) {
  return byId.get(id) ?? null;
}

export function parseMultiAnswer(answer: string): number[] {
  if (!answer.trim()) {
    return [];
  }
  const parts = answer.split(",").map((part) => part.trim()).filter(Boolean);
  const values = parts.map((part) => Number(part));
  if (values.some((value) => !Number.isInteger(value) || value < 0)) {
    return [];
  }
  return [...new Set(values)].sort((a, b) => a - b);
}

export function formatMultiAnswer(indices: number[]) {
  return [...new Set(indices)].sort((a, b) => a - b).join(",");
}

export function questionCorrect(question: Question, answer: string) {
  if (question.kind === "choice") {
    return answer !== "" && Number(answer) === question.answer;
  }
  if (question.kind === "multi") {
    const selected = parseMultiAnswer(answer);
    const expected = [...new Set(question.answers)].sort((a, b) => a - b);
    if (selected.length !== expected.length) {
      return false;
    }
    return selected.every((value, index) => value === expected[index]);
  }
  const checks = checkTask(question.taskId, answer);
  return Boolean(checks?.length && checks.every((item) => item.ok));
}

/** Оценка экзамена: 0–100, каждый вопрос весит одинаково. */
export function examScore(questions: Question[], answers: Record<string, string>) {
  if (questions.length === 0) {
    return 0;
  }
  let correct = 0;
  for (const question of questions) {
    if (questionCorrect(question, answers[question.id] ?? "")) {
      correct += 1;
    }
  }
  return Math.round((100 * correct) / questions.length);
}

export function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleInPlace<T>(items: T[], random: () => number) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    const current = items[index];
    items[index] = items[swap];
    items[swap] = current;
  }
  return items;
}

/**
 * Экзамен: около EXAM_SIZE вопросов из общего пула выбранных глав.
 * Сначала по кругу с разных глав (чтобы не схлопнуться в одну тему), затем добор и перемешивание.
 */
export function buildExam(stageIds: string[], seed: number) {
  const random = mulberry32(seed);
  const pools = [...stageIds]
    .sort()
    .map((stageId) => shuffleInPlace([...(examQuizzes[stageId] ?? [])], random))
    .filter((pool) => pool.length > 0);
  if (!pools.length) {
    return [];
  }

  const picked: Question[] = [];
  const seen = new Set<string>();
  let progress = true;
  while (picked.length < EXAM_SIZE && progress) {
    progress = false;
    for (const pool of pools) {
      if (picked.length >= EXAM_SIZE) {
        break;
      }
      while (pool.length) {
        const next = pool.pop();
        if (!next || seen.has(next.id)) {
          continue;
        }
        seen.add(next.id);
        picked.push(next);
        progress = true;
        break;
      }
    }
  }
  return shuffleInPlace(picked, random);
}

export function failedStages(questions: Question[], answers: Record<string, string>) {
  const failed = new Set<string>();
  for (const question of questions) {
    if (!questionCorrect(question, answers[question.id] ?? "")) {
      failed.add(question.stageId);
    }
  }
  return [...failed];
}

export function withoutFailed(solved: string[], failed: string[]) {
  const drop = new Set(failed);
  return solved.filter((id) => !drop.has(id));
}
