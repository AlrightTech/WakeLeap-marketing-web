import Link from "next/link";
import StoreBadges from "@/components/StoreBadges";

/** Inline download prompt placed partway through blog posts. Server component. */
export default function BlogCta({ location = "blog_inline" }: { location?: string }) {
  return (
    <aside className="my-10 max-w-3xl rounded-2xl border border-accent/30 bg-accent/5 p-6">
      <p className="text-lg font-semibold text-foreground">Set a challenge alarm for tomorrow.</p>
      <p className="mt-2 text-sm text-muted">
        Math, shake, photo, phrase and daily verse challenges are free, and so are snooze and all 26 sounds. Premium adds nine more challenges.
      </p>
      <div className="mt-5">
        <StoreBadges size="sm" location={location} />
      </div>
      <Link
        href="/download"
        data-cta="blog_inline_download"
        data-location={location}
        className="mt-4 inline-block text-sm font-semibold text-accent hover:underline"
      >
        See requirements and downloads →
      </Link>
    </aside>
  );
}
