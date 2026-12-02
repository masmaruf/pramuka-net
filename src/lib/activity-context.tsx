"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { api } from "./api-client";
import { useAuth } from "./auth-context";

export type NotificationType = "article_accepted" | "article_rejected" | "event_accepted" | "event_rejected" | "badge_earned" | "points_earned";
export interface NotificationList {
  unreadCount: number;
  notifications: { id: string; type: NotificationType; title: string; message: string; createdAt: string; read: boolean }[];
}
export interface ArticleComment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  canDelete: boolean;
}
export interface ArticleActivity {
  liked: boolean;
  likeCount: number;
  comments: ArticleComment[];
  nextCursor: string | null;
}
interface AccountActivity extends NotificationList { completed: string[]; bookmarks: string[] }
const empty: AccountActivity = { completed: [], bookmarks: [], notifications: [], unreadCount: 0 };

interface ActivityContextValue extends AccountActivity {
  loading: boolean;
  error: string | null;
  refresh: () => void;
  setProgress: (slug: string, enabled: boolean) => Promise<void>;
  setBookmark: (slug: string, enabled: boolean) => Promise<void>;
  refreshNotifications: () => Promise<void>;
  markNotification: (id: string | null) => Promise<void>;
  clearNotifications: () => Promise<void>;
}
const ActivityContext = createContext<ActivityContextValue | null>(null);

export function ActivityProvider({ children }: { children: ReactNode }) {
  const { user, refreshUser } = useAuth();
  const userId = user?.id;
  const [snapshot, setSnapshot] = useState<{ userId: string; data: AccountActivity; error: string | null } | null>(null);
  const [revision, setRevision] = useState(0);
  const current = snapshot?.userId === userId ? snapshot : null;

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    api<AccountActivity>("/api/activity/me", { signal: controller.signal }).then(
      (data) => { if (!controller.signal.aborted) setSnapshot({ userId, data, error: null }); },
      (error: Error) => {
        if (!controller.signal.aborted) setSnapshot((previous) => ({ userId, data: previous?.userId === userId ? previous.data : empty, error: error.message }));
      },
    );
    return () => controller.abort();
  }, [userId, revision]);

  const changeSaved = useCallback(async (resource: "bookmark" | "progress", key: "bookmarks" | "completed", slug: string, enabled: boolean) => {
    const result = await api<{ enabled: boolean }>(`/api/activity/${resource}`, { method: "PUT", data: { slug, enabled } });
    setSnapshot((previous) => {
      if (!previous || previous.userId !== userId) return previous;
      const before = previous.data[key];
      const after = result.enabled ? [...new Set([slug, ...before])] : before.filter((item) => item !== slug);
      return { ...previous, data: { ...previous.data, [key]: after } };
    });
    if (resource === "progress") void refreshUser().catch(() => undefined);
  }, [userId, refreshUser]);

  const changeNotifications = useCallback(async (method = "GET", data?: unknown) => {
    const next = await api<NotificationList>("/api/activity/notifications", { method, data });
    setSnapshot((previous) => previous && previous.userId === userId ? { ...previous, data: { ...previous.data, ...next } } : previous);
  }, [userId]);

  return (
    <ActivityContext.Provider value={{
      ...(current?.data ?? empty),
      loading: !!userId && !current, error: current?.error ?? null,
      refresh: () => setRevision((value) => value + 1),
      setProgress: (slug, enabled) => changeSaved("progress", "completed", slug, enabled),
      setBookmark: (slug, enabled) => changeSaved("bookmark", "bookmarks", slug, enabled),
      refreshNotifications: changeNotifications,
      markNotification: (id) => changeNotifications("PATCH", { id }),
      clearNotifications: () => changeNotifications("DELETE"),
    }}>
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  const value = useContext(ActivityContext);
  if (!value) throw new Error("ActivityProvider tidak tersedia.");
  return value;
}
