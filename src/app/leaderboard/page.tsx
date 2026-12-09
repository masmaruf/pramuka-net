"use client";

import { useEffect, useState } from "react";
import { Trophy, Medal, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api-client";
import { badges as allBadges, type LeaderboardEntry } from "@/lib/data";
import { getInitials } from "@/lib/utils";

function getRankIcon(rank: number) {
  if (rank === 1) return <Trophy className="h-6 w-6 text-rank-gold" />;
  if (rank === 2) return <Medal className="h-6 w-6 text-rank-silver" />;
  if (rank === 3) return <Medal className="h-6 w-6 text-rank-bronze" />;
  return <span className="flex h-6 w-6 items-center justify-center text-sm font-bold text-muted-foreground">#{rank}</span>;
}

export default function LeaderboardPage() {
  const { user } = useAuth();
  const [merged, setEntries] = useState<LeaderboardEntry[] | null>(null);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    api<{ entries: LeaderboardEntry[] }>("/api/activity/leaderboard", { signal: controller.signal }).then(
      ({ entries }) => { if (!controller.signal.aborted) { setEntries(entries); setError(""); } },
      (error: Error) => { if (!controller.signal.aborted) setError(error.message); },
    );
    return () => controller.abort();
  }, [user?.points, revision]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <TrendingUp className="mx-auto mb-4 h-12 w-12 text-primary" />
        <h1 className="text-3xl font-bold">Leaderboard Kontributor</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Peringkat aktivitas belajar dan kontribusi di Pramuka.net
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
          Poin dihitung dari materi selesai, artikel yang diterbitkan, dan misi yang tercapai.
        </p>
      </div>
      {error && <div className="mb-6 rounded-lg border p-4 text-center"><p role="alert" className="mb-2 text-destructive">{error}</p><button type="button" className="underline" onClick={() => setRevision((n) => n + 1)}>Coba lagi</button></div>}
      {!merged && !error && <p role="status" className="text-center text-muted-foreground">Memuat peringkat…</p>}
      {merged?.length === 0 && <p className="text-center text-muted-foreground">Belum ada aktivitas untuk ditampilkan.</p>}

      {/* Top 3 Podium */}
      <div className="mb-10 grid grid-cols-3 gap-2 sm:gap-4">
        {merged?.slice(0, 3).map((entry) => {
          const isMe = user?.username === entry.username;
          return (
            <Card key={entry.rank} className={`min-w-0 text-center ${entry.rank === 1 ? "ring-2 ring-rank-gold" : ""} ${isMe ? "bg-primary/5" : ""}`}>
              <CardContent className="p-3 sm:p-5">
                <div className="mb-3 flex justify-center">
                  {getRankIcon(entry.rank)}
                </div>
                <Avatar className="mx-auto mb-2 h-12 w-12 sm:h-14 sm:w-14">
                  <AvatarFallback className="text-lg">
                    {getInitials(entry.name)}
                  </AvatarFallback>
                </Avatar>
                <h3 className="truncate text-sm font-semibold sm:text-base" title={entry.name}>{entry.name}</h3>
                <p className="truncate text-xs text-muted-foreground">@{entry.username}</p>
                <p className="mt-2 text-xl font-bold text-primary sm:text-2xl">{entry.points}</p>
                <p className="text-xs text-muted-foreground">poin</p>
                <div className="mt-2 flex flex-wrap justify-center gap-1">
                  {entry.badges.map((bId) => {
                    const badge = allBadges.find((b) => b.id === bId);
                    return badge ? (
                      <Badge key={bId} variant="secondary" className="px-1.5 text-xs">
                        {badge.name}
                      </Badge>
                    ) : null;
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Full Ranking */}
      <Card>
        <CardContent className="p-0">
          <div className="divide-y">
            {merged?.map((entry) => {
              const isMe = user?.username === entry.username;
              return (
                <div
                  key={entry.rank}
                  className={`flex items-center gap-3 px-3 py-4 sm:gap-4 sm:px-5 ${isMe ? "bg-primary/5" : ""}`}
                >
                  <div className="w-8 shrink-0 text-center">
                    {getRankIcon(entry.rank)}
                  </div>
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarFallback className="text-sm">
                      {getInitials(entry.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium truncate">{entry.name}</h3>
                      {isMe && (
                        <Badge variant="outline" className="text-xs shrink-0">Kamu</Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">@{entry.username}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-sm sm:gap-6">
                    <div className="text-center">
                      <p className="font-bold text-primary">{entry.points}</p>
                      <p className="text-xs text-muted-foreground">poin</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold">{entry.articles}</p>
                      <p className="text-xs text-muted-foreground">artikel</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold">{entry.badges.length}</p>
                      <p className="text-xs text-muted-foreground">badge</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
