"use client";

import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useProgress } from "@/lib/progress-store";

export function MarkCompleteButton({ slug }: { slug: string }) {
  const { user } = useAuth();
  const { isCompleted, toggleComplete } = useProgress();

  if (!user) {
    return (
      <Link href="/login">
        <Button variant="outline" className="gap-2 rounded-full">
          <Circle className="h-4 w-4" />
          Masuk untuk menandai selesai dibaca
        </Button>
      </Link>
    );
  }

  const done = isCompleted(slug, user.id);

  return (
    <Button
      variant={done ? "default" : "outline"}
      className="gap-2 rounded-full"
      onClick={() => toggleComplete(slug, user.id)}
      aria-pressed={done}
    >
      {done ? (
        <>
          <CheckCircle2 className="h-4 w-4" />
          Selesai dibaca — ketuk untuk batalkan
        </>
      ) : (
        <>
          <Circle className="h-4 w-4" />
          Tandai selesai dibaca
        </>
      )}
    </Button>
  );
}
