# WakeLeap measurement

## Tags
- Google Tag Manager container: `GTM-M4FZBCGP` (loaded in `src/lib/analytics.tsx`).
- GA4 property: `565940730`.
- Search Console property: `sc-domain:wakeleap.com`.

## Store click event
Every store badge link carries `data-store` and `data-location`. A document-level click listener in `src/lib/analytics.tsx` pushes:

```
{ event: "store_click", store: "app_store" | "play", location: "<location>", link_url: "<href>" }
```

Locations in use:

| location | where |
|---|---|
| home_hero | Home page, hero badges |
| home_bottom_cta | Home page, bottom CTA |
| pricing_hero | Pricing page |
| download_page | Download page |
| footer | Site footer |

Blog CTAs (`blog_inline`, `blog_sticky`) are added in Workstream D.

## GA4 setup (manual, needs GA4/GTM admin access)
1. In GTM, create a Data Layer variable for `store`, `location`, and `link_url`.
2. Create a GA4 event tag for `store_click` that passes those as event parameters, triggered by a Custom Event trigger named `store_click`.
3. In GA4, Admin > Events: mark `store_click` as a key event.
4. Admin > Custom definitions: register `store` and `location` as event-scoped dimensions.
5. Test in GTM Preview and GA4 DebugView, clicking one badge on each store.

## UTM scheme (links we share)
- `utm_source`: where the link is posted (`reddit`, `tiktok`, `newsletter`, `blog`).
- `utm_medium`: `social`, `email`, `referral`, `cpc`.
- `utm_campaign`: short campaign slug, lowercase, hyphenated.

Example: `https://wakeleap.com/download?utm_source=reddit&utm_medium=social&utm_campaign=adhd-morning`
