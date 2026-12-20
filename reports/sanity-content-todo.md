# Sanity Studio — content to fill in (SEO audit, Dec 2026)

The code now falls back to English when a Dutch or French field is empty, so no
heading is blank any more. But Google then sees English text on the Dutch page —
these content fixes in Studio solve it properly.

## 1. About page sections — publish your May 2026 drafts
Products, Portraits and Fine Art each have an **unpublished draft** from May 2026 that
replaces the old 2024 text ("Recent Recognition", "The Work", "An Analogue Philosophy"),
already written in EN · NL · FR. The live site still shows the 2024 versions, which have
no Dutch at all — publishing the drafts (then deploying) fixes the empty Dutch headings.
Already done in your drafts (Dec 20, not published): French titles ("Distinctions récentes",
"Mon travail", "Une philosophie argentique") and NL/FR link texts. **Just review and publish
the three drafts, then deploy.**

## 2. Other drafts waiting for you (Dec 20, not published)
Review and publish each one; names in alt texts are yours to add where you know them.
- **Main page intro** — alt texts for photos 1, 2, 3, 4, 6, 8, 9 (EN · NL · FR), describing
  what is visible (no names).
- **Category names** — Set Photography description (nl): "set fotografie" → "setfotografie".
- **Project "Alive"** — credit "Blaui" → "Bluai".
- **Contact page photo** — alt "Portrait pictore" → "Portrait picture".

Not a bug: the slug `talvez-Ão` is the artist's real name (Ão), so it stays.

## 4. Search Console (Google)
- Sitemaps: delete the 4 old `www.miloweiler.com` sitemaps from 2022; keep only
  `https://miloweiler.com/sitemap.xml`.
- URL Inspection → Request indexing: `/events`, `/fr/events`, `/nl/products`, `/fr/products`.
