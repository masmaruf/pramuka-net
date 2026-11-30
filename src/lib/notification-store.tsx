"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { STORAGE_KEYS } from "./constants";

export type NotificationType = "article_accepted" | "article_rejected" | "badge_earned" | "points_earned";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

interface NotificationStoreValue {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (data: Omit<Notification, "id" | "read" | "createdAt">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

const NotificationStoreContext = createContext<NotificationStoreValue | null>(null);
const emptyNotifications: Notification[] = [];
const listeners = new Set<() => void>();
let snapshot: Notification[] | undefined;

function getServerSnapshot() {
  return emptyNotifications;
}

function getSnapshot() {
  if (snapshot) return snapshot;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) ?? "null");
    snapshot = Array.isArray(saved) ? saved : emptyNotifications;
  } catch {
    snapshot = emptyNotifications;
  }
  return snapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function updateNotifications(update: (current: Notification[]) => Notification[]) {
  const current = getSnapshot();
  const next = update(current);
  if (next === current) return;
  snapshot = next;
  try {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(next));
  } catch {
    // The panel remains usable in browsers that restrict local storage.
  }
  for (const listener of listeners) listener();
}

function addNotification(data: Omit<Notification, "id" | "read" | "createdAt">) {
  const notification: Notification = {
    ...data,
    id: crypto.randomUUID(),
    read: false,
    createdAt: new Date().toISOString(),
  };
  updateNotifications((current) => [notification, ...current]);
}

function markAsRead(id: string) {
  updateNotifications((current) => current.map((item) =>
    item.id === id && !item.read ? { ...item, read: true } : item
  ));
}

function markAllAsRead() {
  updateNotifications((current) => current.map((item) => item.read ? item : { ...item, read: true }));
}

function clearAll() {
  updateNotifications(() => emptyNotifications);
}

export function NotificationStoreProvider({ children }: { children: ReactNode }) {
  const notifications = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationStoreContext.Provider
      value={{ notifications, unreadCount, addNotification, markAsRead, markAllAsRead, clearAll }}
    >
      {children}
    </NotificationStoreContext.Provider>
  );
}

export function useNotificationStore() {
  const ctx = useContext(NotificationStoreContext);
  if (!ctx) throw new Error("useNotificationStore must be inside NotificationStoreProvider");
  return ctx;
}
