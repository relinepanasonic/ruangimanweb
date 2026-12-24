import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Open Graph + Twitter block for one page.
 *
 * Next.js replaces a parent's `openGraph` object instead of merging into it, so
 * any page that sets its own `openGraph.title` loses the layout's url, type,
 * locale, site name and share image. Every page therefore spreads this helper
 * to get the complete set, with the branded 1200x630 card from
 * `[lang]/opengraph-image.tsx` as the picture.
 */
export function pageSocial({
  lang,
  path,
  title,
  description,
  type = "website",
}: {
  lang: string;
  /** Full path including the locale, e.g. `/id/fitur`. */
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
}): Pick<Metadata, "openGraph" | "twitter"> {
  const image = `${SITE_URL}/${lang}/opengraph-image`;

  return {
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: lang === "id" ? "id_ID" : "en_US",
      url: `${SITE_URL}${path}`,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
