# Sanity Studio — content to fill in (SEO audit, Dec 2026)

The code now falls back to English when a Dutch or French field is empty, so no
heading is blank any more. But Google then sees English text on the Dutch page —
these content fixes in Studio solve it properly.

## 1. About page sections — publish your May 2026 drafts
Products, Portraits and Fine Art each have an **unpublished draft** from May 2026 that
replaces the old 2024 text ("Recent Recognition", "The Work", "An Analogue Philosophy"),
already written in EN · NL · FR. The live site still shows the 2024 versions, which have
no Dutch at all — publishing the drafts (then deploying) fixes the empty Dutch headings.
Before publishing, three small gaps in the drafts:
- "Recent Recognition" (`mainPageSTU`): the **French title is empty** → e.g. "Distinctions récentes".
- "The Work" (`mainPageDOC`): French title typo "Mon travaille" → **"Mon travail"**.
- Link texts on all three: Dutch is empty and French says "Ask Offer" / "High Quality Prints" →
  nl: "Vraag een offerte" / "Prints van hoge kwaliteit" · fr: "Demander un devis" / "Tirages de haute qualité".

## 2. About intro photos — alt text (Studio → "Main page intro")
7 of the 9 photos have an alt text of just a space. Describe who/what is in each one
(in all three languages), like the two that are already done ("Adele and Tamino",
"Tamino playing guitar"). Photos 1, 2, 3, 4, 6, 8 and 9 need one.

## 3. Small fixes
- Homepage, Set Photography description (nl): "set fotografie" → "setfotografie".
- Project "Alive" (set photography): heading says "by Blaui" → "by Bluai".
- Contact page photo alt: "Portrait pictore" → "Portrait picture".
- Project slug `talvez-Ão` has a garbled character (should probably be `talvez-ao`). If you
  change the slug, tell Yolan so he can add a redirect from the old URL.

## 4. Search Console (Google)
- Sitemaps: delete the 4 old `www.miloweiler.com` sitemaps from 2022; keep only
  `https://miloweiler.com/sitemap.xml`.
- URL Inspection → Request indexing: `/events`, `/fr/events`, `/nl/products`, `/fr/products`.
