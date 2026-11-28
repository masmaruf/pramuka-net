"use client";

import { Trophy, Medal, Award, Star, FileText, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/lib/auth-context";
import { useArticleStore } from "@/lib/article-store";
import { useProgress } from "@/lib/progress-store";
import { getLearningBadges } from "@/lib/gamification";
import { badges as allBadges, leaderboardData } from "@/lib/data";
import { getInitials } from "@/lib/utils";

function getRankIcon(rank: number) {
  if (rank === 1) return <Trophy className="h-6 w-6 text-yellow-500" />;
  if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />;
  if (rank === 3) return <Medal className="h-6 w-6 text-amber-600" />;
  return <span className="flex h-6 w-6 items-center justify-center text-sm font-bold text-muted-foreground">#{rank}</span>;
}

export default function LeaderboardPage() {
  const { user } = useAuth();
  const { getCompleted } = useProgress();
  const { getAcceptedByAuthor } = useArticleStore();

  // Skor lokal perangkat ini: poin akun (termasuk poin misi) + 10 poin per
  // materi selesai + 50 poin per artikel kiriman yang diterima.
  const merged = (() => {
    const entries = leaderboardData.map((e) => ({ ...e, badges: [...e.badges] }));
    if (user) {
      const completed = getCompleted(user.id);
      const acceptedLocal = getAcceptedByAuthor(user.username).length;
      const myPoints = user.points + completed.length * 10 + acceptedLocal * 50;
      const myBadges = [...new Set([...user.badges, ...getLearningBadges(completed)])];
      const mine = {
        rank: 0,
        name: user.name,
        username: user.username,
        points: myPoints,
        articles: user.articleCount + acceptedLocal,
        badges: myBadges,
      };
      const idx = entries.findIndex((e) => e.username === user.username);
      if (idx >= 0) {
        entries[idx] = {
          ...entries[idx],
          points: Math.max(entries[idx].points, myPoints),
          articles: Math.max(entries[idx].articles, mine.articles),
          badges: [...new Set([...entries[idx].badges, ...myBadges])],
        };
      } else {
        entries.push(mine);
      }
    }
    return [...entries]
      .sort((a, b) => b.points - a.points)
      .map((e, i) => ({ ...e, rank: i + 1 }));
  })();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <TrendingUp className="mx-auto mb-4 h-12 w-12 text-primary" />
        <h1 className="text-3xl font-bold">Leaderboard Kontributor</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Kontributor terbaik Pramuka.net berdasarkan poin dan aktivitas
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
          Skor akun yang sedang masuk dihitung dari perangkat ini (poin misi +
          materi selesai + kontribusi). Papan peringkat antar-perangkat
          membutuhkan backend — segera hadir.
        </p>
      </div>

      {/* Top 3 Podium */}
      <div className="mb-10 grid grid-cols-3 gap-4">
        {merged.slice(0, 3).map((entry) => {
          const isMe = user?.username === entry.username;
          return (
            <Card key={entry.rank} className={`text-center ${entry.rank === 1 ? "ring-2 ring-yellow-400" : ""} ${isMe ? "bg-primary/5" : ""}`}>
              <CardContent className="p-5">
                <div className="mb-3 flex justify-center">
                  {getRankIcon(entry.rank)}
                </div>
                <Avatar className="mx-auto mb-2 h-14 w-14">
                  <AvatarFallback className="text-lg">
                    {getInitials(entry.name)}
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-semibold">{entry.name}</h3>
                <p className="text-xs text-muted-foreground">@{entry.username}</p>
                <p className="mt-2 text-2xl font-bold text-primary">{entry.points}</p>
                <p className="text-xs text-muted-foreground">poin</p>
                <div className="mt-2 flex justify-center gap-1">
                  {entry.badges.map((bId) => {
                    const badge = allBadges.find((b) => b.id === bId);
                    return badge ? (
                      <Badge key={bId} variant="secondary" className="text-[10px] px-1.5">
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
            {merged.map((entry) => {
              const isMe = user?.username === entry.username;
              return (
                <div
                  key={entry.rank}
                  className={`flex items-center gap-4 px-5 py-4 ${isMe ? "bg-primary/5" : ""}`}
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
                  <div className="flex items-center gap-6 text-sm shrink-0">
                    <div className="text-center">
                      <p className="font-bold text-primary">{entry.points}</p>
                      <p className="text-[10px] text-muted-foreground">poin</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold">{entry.articles}</p>
                      <p className="text-[10px] text-muted-foreground">artikel</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold">{entry.badges.length}</p>
                      <p className="text-[10px] text-muted-foreground">badge</p>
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
