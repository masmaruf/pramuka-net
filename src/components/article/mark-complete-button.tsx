"use client";

import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useProgress } from "@/lib/progress-store";

const completionClass = "h-auto min-h-11 max-w-full gap-2 rounded-full px-4 py-2 text-left whitespace-normal";

export function MarkCompleteButton({ slug }: { slug: string }) {
  const { user } = useAuth();
  const { isCompleted, toggleComplete } = useProgress();

  if (!user) {
    return (
      <Link href="/login" className={buttonVariants({ variant: "outline", className: completionClass })}>
        <Circle aria-hidden="true" className="size-4" />
        Masuk untuk menandai selesai dibaca
      </Link>
    );
  }

  const done = isCompleted(slug, user.id);

  return (
    <Button
      variant={done ? "default" : "outline"}
      className={completionClass}
      onClick={() => toggleComplete(slug, user.id)}
      aria-pressed={done}
    >
      {done ? (
        <>
          <CheckCircle2 aria-hidden="true" className="size-4" />
          Selesai dibaca — ketuk untuk batalkan
        </>
      ) : (
        <>
          <Circle aria-hidden="true" className="size-4" />
          Tandai selesai dibaca
        </>
      )}
    </Button>
  );
}
