# WakeLeap measurement

## Tags
- Google Tag Manager container: `GTM-M4FZBCGP` (loaded in `src/lib/analytics.tsx`).
- GA4 property: `565940730`.
- Search Console property: `sc-domain:wakeleap.com`.

## Store click events
Every store badge link carries `data-store` and `data-location`. A document-level click listener in `src/lib/analytics.tsx` sends these straight to GA4 (`G-226RGMF5YQ`):

| event | when |
|---|---|
| `play_store_click` | Google Play button clicked |
| `app_store_click` | App Store button clicked |
| `store_click` | Either button clicked (key event, use for the total) |

Each has the parameters `store` (`play` or `app_store`), `location` and `link_url`. One click sends its store event and `store_click`, so do not add them together.

Locations in use:

| location | where |
|---|---|
| home_hero | Home page, hero badges |
| home_bottom_cta | Home page, bottom CTA |
| pricing_hero | Pricing page |
| download_page | Download page |
| footer | Site footer |

Blog CTAs (`blog_inline`, `blog_sticky`) are added in Workstream D.

## GA4 setup (manual, needs GA4 admin access)
1. Do not add a GTM tag for these events: the site already sends them, so a tag would double count.
2. Keep `store_click` as the only store key event. Marking the store-specific events too would count each click twice.
3. Admin > Custom definitions: register `store` and `location` as event-scoped dimensions.
4. Check in GA4 Realtime, clicking one badge on each store.

## UTM scheme (links we share)
- `utm_source`: where the link is posted (`reddit`, `tiktok`, `newsletter`, `blog`).
- `utm_medium`: `social`, `email`, `referral`, `cpc`.
- `utm_campaign`: short campaign slug, lowercase, hyphenated.

Example: `https://wakeleap.com/download?utm_source=reddit&utm_medium=social&utm_campaign=adhd-morning`
