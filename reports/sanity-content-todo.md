# Sanity Studio — content to fill in (SEO audit, Dec 2026)

The code now falls back to English when a Dutch or French field is empty, so no
heading is blank any more. But Google sees English text on the Dutch page, so
please paste the translations below into Studio and publish.

## 1. About page sections (Studio → the "About" section documents)

### Products (`mainPageSTU`) — Dutch is missing
- **Title (nl):** Producten
- **Text (nl):** Met een scherp oog voor detail en een passie voor perfectie is elk beeld het resultaat van doordachte planning en zorgvuldige uitvoering. Mijn doel gaat verder dan louter weergeven: ik wil beelden maken die niet alleen gedurfd en treffend zijn, maar ook een verhaal vertellen en een blijvende indruk nalaten. Elke foto is het resultaat van weloverwogen keuzes, met aandacht voor de nuances van het onderwerp en de compositie als geheel. Ik wil de essentie van het product én van zijn maker vastleggen.
- **Link text:** nl: Vraag een offerte · fr: Demander un devis (now "Ask Offer" in French too)

### Portraits (`mainPageDOC`) — Dutch is missing
- **Title (nl):** Portretten
- **Text (nl):** Met mijn documentaire fotografie wil ik momenten, omgevingen en de rijkdom van menselijke ervaring authentiek vastleggen. Mijn aanpak vertrekt vanuit oprechte, onopvallende observatie en sluit zo naadloos aan bij het documentaire genre: fotografie die echte gebeurtenissen met waarheid en objectiviteit in beeld brengt. Binnen dat domein beweeg ik me door uiteenlopende scènes: de oprechtheid van portretten, de energie van concerten en evenementen, en de intieme momenten achter de schermen bij het maken van een album.
- **Link text:** nl: Vraag een offerte · fr: Demander un devis
- **French text typo:** "capturer authentique des moments authentique" → "capturer de manière authentique des moments"

### Fine Art (`mainPageFIN`) — Dutch is missing, French is in English
- **Title (nl):** Fine Art
- **Text (nl):** Ik nodig je uit om de echte wereld binnen te stappen en de schoonheid en complexiteit van het dagelijkse leven te zien. Mijn beelden vangen de rauwe, ongeregisseerde momenten die onze menselijke ervaring vormen, en brengen de emoties en verhalen tot leven van wie vaak over het hoofd wordt gezien. Van conceptuele werken tot etherische portretten: ik toon de schoonheid van beleving en de kracht van creativiteit.
- **Text (fr):** Je vous invite à entrer dans le monde réel et à contempler la beauté et la complexité de la vie quotidienne. Mes images saisissent les moments bruts et spontanés qui composent notre expérience humaine, et donnent vie aux émotions et aux histoires de celles et ceux que l'on oublie souvent. Des œuvres conceptuelles aux portraits éthérés, je montre la beauté de l'expérience et la puissance de la créativité.
- **Link text:** nl: Prints van hoge kwaliteit · fr: Tirages de haute qualité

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
