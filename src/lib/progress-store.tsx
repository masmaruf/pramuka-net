"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { STORAGE_KEYS } from "./constants";

interface ProgressState {
  completed: Record<string, string[]>; // userId -> slug artikel yang selesai dibaca
  missions: Record<string, string[]>; // userId -> id misi yang sudah diklaim
}

interface ProgressStoreValue {
  isCompleted: (slug: string, userId: string) => boolean;
  toggleComplete: (slug: string, userId: string) => void;
  getCompleted: (userId: string) => string[];
  claimMission: (missionId: string, userId: string) => void;
  getMissionsDone: (userId: string) => string[];
}

const ProgressContext = createContext<ProgressStoreValue | null>(null);

const defaultState: ProgressState = { completed: {}, missions: {} };

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(defaultState);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      if (stored) setState(JSON.parse(stored));
    } catch {}
  }, []);

  function persist(next: ProgressState) {
    setState(next);
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(next));
  }

  const isCompleted = useCallback(
    (slug: string, userId: string) =>
      (state.completed[userId] || []).includes(slug),
    [state.completed]
  );

  const toggleComplete = useCallback(
    (slug: string, userId: string) => {
      const current = state.completed[userId] || [];
      const next = current.includes(slug)
        ? current.filter((s) => s !== slug)
        : [...current, slug];
      persist({ ...state, completed: { ...state.completed, [userId]: next } });
    },
    [state]
  );

  const getCompleted = useCallback(
    (userId: string) => state.completed[userId] || [],
    [state.completed]
  );

  const claimMission = useCallback(
    (missionId: string, userId: string) => {
      const current = state.missions[userId] || [];
      if (current.includes(missionId)) return;
      persist({
        ...state,
        missions: { ...state.missions, [userId]: [...current, missionId] },
      });
    },
    [state]
  );

  const getMissionsDone = useCallback(
    (userId: string) => state.missions[userId] || [],
    [state.missions]
  );

  return (
    <ProgressContext.Provider
      value={{ isCompleted, toggleComplete, getCompleted, claimMission, getMissionsDone }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be inside ProgressProvider");
  return ctx;
}
