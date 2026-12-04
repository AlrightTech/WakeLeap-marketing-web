"use client";

import { useEffect } from "react";
import Script from "next/script";

const GTM_ID = "GTM-M4FZBCGP";

/**
 * Google Tag Manager loader for WakeLeap, plus store-click tracking.
 *
 * Any link with a `data-store` attribute (app_store | play) pushes a
 * `store_click` event to the dataLayer with its `data-location`. Mark
 * `store_click` as a key event in GA4 and map `store` / `location` as
 * event-scoped custom dimensions. Links with `data-cta` push `download_page_cta`.
 */
export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const w = window as unknown as { dataLayer?: unknown[] };
      w.dataLayer = w.dataLayer || [];
      const store = target?.closest?.("a[data-store]") as HTMLAnchorElement | null;
      if (store) {
        w.dataLayer.push({
          event: "store_click",
          store: store.dataset.store,
          location: store.dataset.location || "unknown",
          link_url: store.href,
        });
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
