import Link from "next/link";
import StoreBadges from "@/components/StoreBadges";

/** Inline download prompt placed partway through blog posts. Server component. */
export default function BlogCta({ location = "blog_inline" }: { location?: string }) {
  return (
    <aside className="my-10 max-w-3xl rounded-2xl border border-accent/30 bg-accent/5 p-6">
      <p className="text-lg font-semibold text-foreground">Set your first Mission alarm tonight.</p>
      <p className="mt-2 text-sm text-muted">
        WakeLeap is free, with no subscription and no trial. Your alarm stops only after you complete a Mission.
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
        Compare download options →
      </Link>
    </aside>
  );
}
