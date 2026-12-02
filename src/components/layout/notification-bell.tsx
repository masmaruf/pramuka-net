"use client";

import { useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { Bell, CalendarCheck, CheckCheck, Trash2, Award, FileText, Star, X, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useActivity, type NotificationType } from "@/lib/activity-context";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "baru saja";
  if (mins < 60) return `${mins}m lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}j lalu`;
  const days = Math.floor(hours / 24);
  return `${days}h lalu`;
}

const typeIcons: Record<NotificationType, typeof FileText> = {
  article_accepted: FileText,
  article_rejected: XCircle,
  event_accepted: CalendarCheck,
  event_rejected: XCircle,
  badge_earned: Award,
  points_earned: Star,
};

const typeColors: Record<NotificationType, string> = {
  article_accepted: "text-green-600",
  article_rejected: "text-red-500",
  event_accepted: "text-green-600",
  event_rejected: "text-red-500",
  badge_earned: "text-yellow-500",
  points_earned: "text-primary",
};

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { notifications, unreadCount, markNotification, clearNotifications, refreshNotifications } = useActivity();

  async function change(action: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Notifikasi tidak bisa dimuat.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Popover.Root open={open} onOpenChange={(next) => {
      setOpen(next);
      if (next && !busy) void change(refreshNotifications);
    }}>
      <Popover.Trigger
        aria-label={unreadCount ? `Notifikasi, ${unreadCount} belum dibaca` : "Notifikasi"}
        render={<Button variant="ghost" size="icon" className="relative size-11" />}
      >
        <Bell aria-hidden="true" className="size-[1.125rem]" />
        {unreadCount > 0 && (
          <span aria-hidden="true" className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align="end" sideOffset={8} className="z-60">
          <Popover.Popup className="flex max-h-(--available-height) w-[min(22rem,calc(100vw_-_2rem))] flex-col overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg">
            <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
              <Popover.Title className="pl-1 text-sm font-semibold">Notifikasi</Popover.Title>
              <div className="flex items-center">
                {notifications.length > 0 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-11"
                      onClick={() => void change(() => markNotification(null))}
                      disabled={busy || unreadCount === 0}
                      aria-label="Tandai semua dibaca"
                      title="Tandai semua dibaca"
                    >
                      <CheckCheck aria-hidden="true" className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-11"
                      onClick={() => void change(clearNotifications)}
                      disabled={busy}
                      aria-label="Hapus semua notifikasi"
                      title="Hapus semua notifikasi"
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                    </Button>
                  </>
                )}
                <Popover.Close
                  aria-label="Tutup notifikasi"
                  render={<Button variant="ghost" size="icon" className="size-11" />}
                >
                  <X aria-hidden="true" className="size-4" />
                </Popover.Close>
              </div>
            </div>
            {error && <p role="alert" className="px-4 py-2 text-sm text-destructive">{error}</p>}

            <div className="min-h-0 max-h-80 overflow-y-auto overscroll-contain">
              {notifications.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <Bell aria-hidden="true" className="mx-auto mb-2 size-8 text-muted-foreground/50" />
                  <p role="status" className="text-sm text-muted-foreground">{busy ? "Memuat notifikasi…" : error ? "Notifikasi belum tersedia." : "Belum ada notifikasi"}</p>
                </div>
              ) : (
                <ul className="divide-y">
                  {notifications.map((notif) => {
                    const Icon = typeIcons[notif.type];
                    const color = typeColors[notif.type];
                    return (
                      <li key={notif.id}>
                        <button
                          type="button"
                          className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 ${
                            !notif.read ? "bg-primary/5" : ""
                          }`}
                          disabled={busy}
                          onClick={() => void change(() => markNotification(notif.id))}
                        >
                          <Icon aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${color}`} />
                          <span className="min-w-0 flex-1 wrap-break-word">
                            <span className={`block text-sm ${!notif.read ? "font-semibold" : ""}`}>{notif.title}</span>
                            <span className="block text-xs text-muted-foreground">{notif.message}</span>
                            <time dateTime={notif.createdAt} className="mt-1 block text-xs text-muted-foreground">{timeAgo(notif.createdAt)}</time>
                          </span>
                          {!notif.read && (
                            <>
                              <span className="sr-only">Belum dibaca</span>
                              <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                            </>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
