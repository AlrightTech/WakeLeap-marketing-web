"use client";

import { useEffect } from "react";
import Script from "next/script";

const GTM_ID = "GTM-M4FZBCGP";

const GA4_ID = "G-226RGMF5YQ";

/** Store-specific GA4 event names, keyed by the link's `data-store` value. */
const STORE_EVENTS: Record<string, string> = {
  play: "play_store_click",
  app_store: "app_store_click",
};

/**
 * Send an event to GA4. gtag commands must be pushed as an `arguments` object:
 * the GTM container has no trigger for plain `{ event }` pushes, so those never
 * reach GA4.
 */
function sendEvent(name: string, params: Record<string, string>) {
  const w = window as unknown as { dataLayer?: unknown[] };
  const dataLayer = (w.dataLayer = w.dataLayer || []);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  }
  gtag("event", name, { ...params, send_to: GA4_ID });
}

/**
 * Google Tag Manager loader for WakeLeap, plus store-click tracking.
 *
 * Any link with a `data-store` attribute (app_store | play) sends two GA4
 * events with its `data-location`: `play_store_click` or `app_store_click`,
 * and `store_click` for both stores combined (the GA4 key event). Links with
 * `data-cta` push `download_page_cta` to the dataLayer.
 */
export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const w = window as unknown as { dataLayer?: unknown[] };
      w.dataLayer = w.dataLayer || [];
      const store = target?.closest?.("a[data-store]") as HTMLAnchorElement | null;
      if (store) {
        const name = store.dataset.store || "unknown";
        const params = {
          store: name,
          location: store.dataset.location || "unknown",
          link_url: store.href,
        };
        if (STORE_EVENTS[name]) sendEvent(STORE_EVENTS[name], params);
        sendEvent("store_click", params);
        return;
      }
      const cta = target?.closest?.("a[data-cta]") as HTMLAnchorElement | null;
      if (cta) {
        w.dataLayer.push({
          event: "download_page_cta",
          cta: cta.dataset.cta,
          location: cta.dataset.location || "unknown",
          link_url: cta.href,
        });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Script
        async
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtm-init" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
        `.trim()}
      </Script>
    </>
  );
}
