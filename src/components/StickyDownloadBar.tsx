"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "wakeleap_sticky_dismissed";

/** Bottom bar on blog posts that appears after the reader scrolls. Dismissal is remembered per tab. */
export default function StickyDownloadBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* storage unavailable: show the bar */
    }
    if (dismissed) return;
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div
      role="complementary"
      aria-label="Download WakeLeap"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface/95 backdrop-blur px-4 py-3 shadow-lg"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Snoozed again?</span> WakeLeap rings until you finish a challenge.
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/download"
            data-cta="blog_sticky_download"
            data-location="blog_sticky"
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
          >
            Download
          </Link>
          <button
            type="button"
            aria-label="Close download bar"
            className="px-2 py-1 text-muted hover:text-foreground"
            onClick={() => {
              try {
                sessionStorage.setItem(KEY, "1");
              } catch {
                /* ignore */
              }
              setShow(false);
            }}
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
