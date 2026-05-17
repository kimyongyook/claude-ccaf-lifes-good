import type { ExamResult, ExamSession } from "@/types";

// localStorage keys
const K_HISTORY = "cca-exam-history-v1";
const K_CURRENT = "cca-current-session-v1";
const K_BOOKMARKS = "cca-bookmarks-v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota errors silently ignored
  }
}

// ── Current session (in-progress exam/practice/drill) ─────────

export function loadCurrentSession(): ExamSession | null {
  return read<ExamSession | null>(K_CURRENT, null);
}

export function saveCurrentSession(session: ExamSession): void {
  write(K_CURRENT, session);
}

export function clearCurrentSession(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(K_CURRENT);
}

// ── History (completed exam results) ──────────────────────────

export function loadHistory(): ExamResult[] {
  return read<ExamResult[]>(K_HISTORY, []);
}

export function appendHistory(result: ExamResult): void {
  const all = loadHistory();
  all.unshift(result);
  // keep only most recent 50
  write(
    K_HISTORY,
    all.slice(0, 50),
  );
}

export function clearHistory(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(K_HISTORY);
}

// ── Bookmarks ─────────────────────────────────────────────────

export function loadBookmarks(): string[] {
  return read<string[]>(K_BOOKMARKS, []);
}

export function toggleBookmark(questionId: string): string[] {
  const current = new Set(loadBookmarks());
  if (current.has(questionId)) current.delete(questionId);
  else current.add(questionId);
  const arr = Array.from(current);
  write(K_BOOKMARKS, arr);
  return arr;
}

export function isBookmarked(questionId: string): boolean {
  return loadBookmarks().includes(questionId);
}
