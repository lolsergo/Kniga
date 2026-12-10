"use client";

import { useSyncExternalStore } from "react";
import { hints } from "@/content/hints";

export type Progress = {
  solved: string[];
  revoked: Record<string, string>;
};

const STORAGE_KEY = "na-polyah-progress";
const EMPTY: Progress = { solved: [], revoked: {} };

let snapshot = EMPTY;
let snapshotRaw: string | null = null;
const listeners = new Set<() => void>();

function knownStageIds() {
  return new Set(hints.map((hint) => hint.id));
}

function sanitize(progress: Progress): Progress {
  const known = knownStageIds();
  const solved = [...new Set(progress.solved.filter((id) => known.has(id)))];
  const revoked: Record<string, string> = {};
  for (const [id, reason] of Object.entries(progress.revoked)) {
    if (known.has(id) && !solved.includes(id)) {
      revoked[id] = reason;
    }
  }
  return { solved, revoked };
}

function parse(raw: string | null): Progress {
  if (!raw) {
    return EMPTY;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return EMPTY;
    }
    const record = parsed as { solved?: unknown; revoked?: unknown };
    const solved = Array.isArray(record.solved)
      ? record.solved.filter((item): item is string => typeof item === "string")
      : [];
    const revoked: Record<string, string> = {};
    if (record.revoked && typeof record.revoked === "object") {
      for (const [key, value] of Object.entries(record.revoked)) {
        if (typeof value === "string") {
          revoked[key] = value;
        }
      }
    }
    return sanitize({ solved, revoked });
  } catch {
    return EMPTY;
  }
}

function read() {
  if (typeof window === "undefined") {
    return EMPTY;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === snapshotRaw) {
      return snapshot;
    }
    const next = parse(raw);
    const cleanedRaw = JSON.stringify(next);
    if (raw !== cleanedRaw) {
      localStorage.setItem(STORAGE_KEY, cleanedRaw);
    }
    snapshotRaw = cleanedRaw;
    snapshot = next;
    return snapshot;
  } catch {
    return EMPTY;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function write(next: Progress) {
  const cleaned = sanitize(next);
  const raw = JSON.stringify(cleaned);
  localStorage.setItem(STORAGE_KEY, raw);
  snapshotRaw = raw;
  snapshot = cleaned;
  for (const listener of listeners) {
    listener();
  }
}

export function useProgress() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function markSolved(stageId: string) {
  if (!knownStageIds().has(stageId)) {
    return;
  }
  const current = read();
  const revoked = { ...current.revoked };
  delete revoked[stageId];
  const solved = current.solved.includes(stageId) ? current.solved : [...current.solved, stageId];
  try {
    write({ solved, revoked });
  } catch {
    // Браузер не дал сохранить отметку.
  }
}

export function unmarkSolved(stageId: string) {
  const current = read();
  if (!current.solved.includes(stageId) && !current.revoked[stageId]) {
    return;
  }
  const revoked = { ...current.revoked };
  delete revoked[stageId];
  try {
    write({
      solved: current.solved.filter((id) => id !== stageId),
      revoked,
    });
  } catch {
    // Отметка останется как была.
  }
}

export function toggleSolved(stageId: string) {
  const current = read();
  if (current.solved.includes(stageId)) {
    unmarkSolved(stageId);
    return;
  }
  markSolved(stageId);
}

export function markAllSolved(stageIds: string[]) {
  const known = knownStageIds();
  const ids = stageIds.filter((id) => known.has(id));
  if (ids.length === 0) {
    return;
  }
  const current = read();
  const solved = new Set(current.solved);
  const revoked = { ...current.revoked };
  for (const id of ids) {
    solved.add(id);
    delete revoked[id];
  }
  try {
    write({ solved: [...solved], revoked });
  } catch {
    // Браузер не дал сохранить отметки.
  }
}

export function clearAllSolved() {
  try {
    write({ solved: [], revoked: {} });
  } catch {
    // Отметки останутся как были.
  }
}

export function revokeStages(failed: { stageId: string; reason: string }[]) {
  const known = knownStageIds();
  const items = failed.filter((item) => known.has(item.stageId));
  if (items.length === 0) {
    return;
  }
  const current = read();
  const drop = new Set(items.map((item) => item.stageId));
  const revoked = { ...current.revoked };
  for (const item of items) {
    revoked[item.stageId] = item.reason;
  }
  try {
    write({
      solved: current.solved.filter((id) => !drop.has(id)),
      revoked,
    });
  } catch {
    // Отметки останутся как были.
  }
}
