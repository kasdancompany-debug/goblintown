"use client";

/**
 * Website DEMONSTRATION gold & Adventurer's Guild progress, stored only in this browser.
 * It has no monetary value and is not connected to physical attraction rewards.
 * No personal information is collected or transmitted.
 */
import { useCallback, useSyncExternalStore } from "react";

export type GuildProgress = {
  name: string;
  classId: string | null;
  wandId: string | null;
  gold: number;
  solved: string[];
  certificate: boolean;
  startedAt: string | null;
};

const KEY = "goblintown.demo.v1";
const EMPTY: GuildProgress = { name: "", classId: null, wandId: null, gold: 0, solved: [], certificate: false, startedAt: null };

let cache: GuildProgress | null = null;
const listeners = new Set<() => void>();

function read(): GuildProgress {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache!;
}

function write(next: GuildProgress) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable (private mode) — progress lasts for this visit only */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useDemoProgress() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  const update = useCallback((patch: Partial<GuildProgress> | ((s: GuildProgress) => Partial<GuildProgress>)) => {
    const cur = read();
    const p = typeof patch === "function" ? patch(cur) : patch;
    write({ ...cur, ...p });
  }, []);
  const award = useCallback((riddleId: string, amount: number) => {
    const cur = read();
    if (cur.solved.includes(riddleId)) return false;
    write({ ...cur, gold: cur.gold + amount, solved: [...cur.solved, riddleId] });
    return true;
  }, []);
  const reset = useCallback(() => write(EMPTY), []);
  return { state, update, award, reset };
}
