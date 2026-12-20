import { useAppContext } from "@/utils/appContext";
import { PageWrapper } from "@/utils/pageContext";
import Head from "next/head";
import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useLenis } from "lenis/react";
import client from "../../lib/sanity";
import { ALL_CATEGORY_SLUGS, CATEGORY_LABELS, CATEGORY_DESCRIPTIONS } from "@/utils/categories";
import { canonicalUrl, resolveSeo, ogImageUrl } from "@/utils/seo";
import socialMeta from "@/utils/socialMeta";
import { jsonLd, website, business, person } from "@/utils/structuredData";
import Link from "next/link";
import CategoryDescriptions from "@/sections/CategoryDescriptions";
import imageUrlBuilder from "@sanity/image-url";

const CardCarousel = dynamic(() => import("@/components/carousel/CardCarousel"), { ssr: false });

// Same URL recipe as SanityImage (next-sanity-image loader, quality 80) and the
// widths next/image picks for the carousel's sizes, so the server-rendered
// preload is the exact file the client-only carousel requests.
const CARD_SIZES = "(max-width: 768px) 90vw, 80vw";
const CARD_WIDTHS = [640, 750, 1080, 1200, 1920];
const cardSrc = (image, width) =>
  imageUrlBuilder(client).image(image._ref).auto("format").quality(80).fit("clip").width(width).url();

const SLUG_TO_QUERY_KEY = {
  'highlighted': 'highlighted',
  'set-photography': 'bts',
  'brand': 'corp',
  'events': 'events',
  'portraits': 'docu',
  'products': 'studio',
  'personal-work': 'art',
};

export default function Home({ categories, seo }) {
  const { locale, categoryLabels, categoryDescriptions } = useAppContext();
  // The homepage is a fixed single screen: the CardCarousel drives its own
  // wheel/touch navigation, so stop the global Lenis here (and re-enable it on
  // navigate-away) to remove the native scrollbar and avoid a wheel-handler conflict.
  const lenis = useLenis();
  useEffect(() => {
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);
  const labels = categoryLabels || CATEGORY_LABELS;
  const descriptions = categoryDescriptions || CATEGORY_DESCRIPTIONS;

  const localizedCategories = categories.map((cat) => ({
    ...cat,
    label: labels[cat.slug]?.[locale] || labels[cat.slug]?.en || cat.slug,
    description: descriptions[cat.slug]?.[locale] || descriptions[cat.slug]?.en || '',
  }));

  const firstImage = categories.find((c) => c.image);

  const pageSeo = resolveSeo(seo, locale, {
    title: 'Milo Weiler Photography | Set, Portrait & Corporate Photographer',
    description: 'Witness the Beauty of Life',
    image: firstImage?.ogUrl || null,
  });
  // og/twitter title keeps its own shorter default when Milo hasn't set an SEO title.
  const socialTitle = seo?.seoTitle?.[locale] || 'Set, Portrait & Corporate Photographer';

  return (
    <>
      <Head>
        <title>{pageSeo.title}</title>
        <meta name="description" content={pageSeo.description} />
        <link rel="canonical" href={canonicalUrl(locale, '/')} />
        <link rel="alternate" hrefLang="en" href={canonicalUrl('en', '/')} />
        <link rel="alternate" hrefLang="fr" href={canonicalUrl('fr', '/')} />
        <link rel="alternate" hrefLang="nl" href={canonicalUrl('nl', '/')} />
        <link rel="alternate" hrefLang="x-default" href={canonicalUrl('en', '/')} />
        {/* The carousel renders client-side only: preload the front card so the LCP image
            starts downloading with the HTML instead of after hydration. */}
        {localizedCategories[0]?.image?._ref && (
          <link
            rel="preload"
            as="image"
            imageSrcSet={CARD_WIDTHS.map((w) => `${cardSrc(localizedCategories[0].image, w)} ${w}w`).join(", ")}
            imageSizes={CARD_SIZES}
            fetchpriority="high"
          />
        )}
        {socialMeta({ title: socialTitle, description: pageSeo.description, url: canonicalUrl(locale, '/'), image: pageSeo.image, imageAlt: 'Milo Weiler Photography', locale })}
      </Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(website(), business(firstImage?.ogUrl), person(locale)) }}
      />
      <main className="w-full bg-background text-foreground force-dark">
        {/* The card carousel renders client-side only, so crawlers would otherwise see no heading and no
            links into the galleries. Visually hidden, but real text and links for search engines and screen readers. */}
        <h1 className="sr-only">{pageSeo.title}</h1>
        <nav className="sr-only" aria-label={locale === 'fr' ? 'Galeries' : locale === 'nl' ? 'Galerijen' : 'Galleries'}>
          <ul>
            {localizedCategories.map((cat) => (
              <li key={cat.slug}>
                <Link href={cat.href}>
                  {/* Real <img> in the HTML for Google Images; sizes="1px" makes browsers fetch only the 16px variant. */}
                  {cat.image?._ref && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cardSrc(cat.image, 1200)}
                      srcSet={`${cardSrc(cat.image, 16)} 16w, ${cardSrc(cat.image, 1200)} 1200w`}
                      sizes="1px"
                      alt={cat.alt || cat.label}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  {cat.label}
                </Link>
                {cat.description ? <p>{cat.description}</p> : null}
              </li>
            ))}
          </ul>
        </nav>
        <div className="h-screen overflow-hidden">
          <PageWrapper>
            <CardCarousel categories={localizedCategories} />
          </PageWrapper>
        </div>
        <CategoryDescriptions descriptions={descriptions} labels={labels} />
      </main>
    </>
  );
}

export async function getStaticProps() {
  const data = await client.fetch(`{
    'highlighted': *[_type == "project" && highlighted == true]|order(date desc)[0]{
      mainImage{alt, image{..., asset->{url, metadata}, ...asset{_ref}}},
      date
    },
    'highlightedCount': count(*[_type == "project" && highlighted == true]),

    'bts': *[_type == "project" && cat == "bts"]|order(date desc)[0]{
      mainImage{alt, image{..., asset->{url, metadata}, ...asset{_ref}}},
      date
    },
    'btsCount': count(*[_type == "project" && cat == "bts"]),

    'corp': *[_type == "project" && cat == "corp"]|order(date desc)[0]{
      mainImage{alt, image{..., asset->{url, metadata}, ...asset{_ref}}},
      date
    },
    'corpCount': count(*[_type == "project" && cat == "corp"]),

    'docu': *[_type == "project" && cat == "docu"]|order(date desc)[0]{
      mainImage{alt, image{..., asset->{url, metadata}, ...asset{_ref}}},
      date
    },
    'docuCount': count(*[_type == "project" && cat == "docu"]),

    'events': *[_type == "project" && cat == "events"]|order(date desc)[0]{
      mainImage{alt, image{..., asset->{url, metadata}, ...asset{_ref}}},
      date
    },
    'eventsCount': count(*[_type == "project" && cat == "events"]),

    'studio': *[_type == "project" && cat == "studio"]|order(date desc)[0]{
      mainImage{alt, image{..., asset->{url, metadata}, ...asset{_ref}}},
      date
    },
    'studioCount': count(*[_type == "project" && cat == "studio"]),

    'art': *[_type == "project" && cat == "art"]|order(date desc)[0]{
      mainImage{alt, image{..., asset->{url, metadata}, ...asset{_ref}}},
      date
    },
    'artCount': count(*[_type == "project" && cat == "art"]),

    'homepageConfig': *[_type == "homepageConfig" && _id == "homepageConfig"][0]{
      highlighted{ enabled, project->{_id}, image{..., asset->{url, metadata}, ...asset{_ref}}, bgColor },
      bts{ project->{_id}, image{..., asset->{url, metadata}, ...asset{_ref}}, bgColor },
      corp{ project->{_id}, image{..., asset->{url, metadata}, ...asset{_ref}}, bgColor },
      events{ project->{_id}, image{..., asset->{url, metadata}, ...asset{_ref}}, bgColor },
      docu{ project->{_id}, image{..., asset->{url, metadata}, ...asset{_ref}}, bgColor },
      studio{ project->{_id}, image{..., asset->{url, metadata}, ...asset{_ref}}, bgColor },
      art{ project->{_id}, image{..., asset->{url, metadata}, ...asset{_ref}}, bgColor }
    },
    'seo': *[_type == "pageSeo" && _id == "pageSeo"][0].home{ seoTitle, seoDescription, seoImage{asset->{url}, hotspot} }
  }`);

  const hpConfig = data.homepageConfig || {};
  const highlightedEnabled = hpConfig.highlighted?.enabled !== false;

  const categories = ALL_CATEGORY_SLUGS
    .filter((slug) => slug !== 'highlighted' || highlightedEnabled)
    .map((slug) => {
      const queryKey = SLUG_TO_QUERY_KEY[slug];
      const latestProject = data[queryKey];
      const override = hpConfig[queryKey];

      // Image: use override only when BOTH project AND image are set
      const hasOverride = override?.project?._id && override?.image?.asset;
      const image = hasOverride ? override.image : latestProject?.mainImage?.image;
      const alt = hasOverride ? '' : (latestProject?.mainImage?.alt || '');

      if (!image) return null;

      // Color fallback: custom bgColor (as-is) → override image palette → latest project palette → #1a1a1a
      const overridePaletteBg = override?.image?.asset?.metadata?.palette?.darkMuted?.background;
      const latestPaletteBg = latestProject?.mainImage?.image?.asset?.metadata?.palette?.darkMuted?.background;

      let bgColor;
      let customBgColor = false;
      if (override?.bgColor) {
        bgColor = override.bgColor;
        customBgColor = true;
      } else if (hasOverride && overridePaletteBg) {
        bgColor = overridePaletteBg;
      } else if (latestPaletteBg) {
        bgColor = latestPaletteBg;
      } else {
        bgColor = '#1a1a1a';
      }

      return {
        slug,
        image,
        alt,
        projectCount: data[`${queryKey}Count`] || 0,
        year: latestProject?.date ? latestProject.date.slice(0, 4) : '',
        href: `/${slug}`,
        bgColor,
        customBgColor,
        ogUrl: ogImageUrl(image),
      };
    })
    .filter(Boolean);

  return {
    props: {
      categories,
      seo: data.seo || null,
    },
  };
}
