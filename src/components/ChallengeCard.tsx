import Image from "next/image";
import Link from "next/link";
import type { Challenge } from "@/lib/challenges";

const tiles = {
  lavender: "bg-tile-lavender",
  sky: "bg-tile-sky",
  mint: "bg-tile-mint",
  sun: "bg-tile-sun",
} as const;

export default function ChallengeCard({ challenge: c }: { challenge: Challenge }) {
  const card = (
    <>
      <div className={`flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl sm:h-24 sm:w-24 ${tiles[c.tile]}`}>
        {c.image ? (
          <Image src={c.image} alt="" width={96} height={96} className="h-full w-full object-cover" />
        ) : (
          <span className="text-4xl" aria-hidden="true">
            {c.emoji}
          </span>
        )}
      </div>
      <div className="min-w-0">
        <h3 className="font-semibold text-foreground group-hover:text-accent">{c.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{c.desc}</p>
      </div>
    </>
  );
  const cls = "flex h-full items-center gap-4 rounded-3xl border border-border bg-surface p-3";
  return c.href ? (
    <Link href={c.href} className={`group ${cls} transition-colors hover:border-accent/50`}>
      {card}
    </Link>
  ) : (
    <div className={cls}>{card}</div>
  );
}
