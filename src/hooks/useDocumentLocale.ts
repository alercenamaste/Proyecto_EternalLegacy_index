import { useEffect } from "react";
import { LANGUAGE_OPTIONS, Language, SUPPORTED_LANGUAGES, translations } from "@/content/translations";

type PageKind = "home" | "how-it-works" | "not-found";

function upsertMeta(attrName: "name" | "property", attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    if (hreflang) {
      link.setAttribute("hreflang", hreflang);
    }
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/**
 * Synchronizes document lang, dir (LTR/RTL), SEO metadata, and hreflang tags for the active route.
 */
export function useDocumentLocale(lang: Language, page: PageKind) {
  useEffect(() => {
    const t = translations[lang];
    const langOption = LANGUAGE_OPTIONS.find((item) => item.code === lang);

    document.documentElement.lang = t.lang;
    document.documentElement.dir = t.dir;

    const title =
      page === "how-it-works"
        ? t.seo.howItWorksTitle
        : page === "not-found"
          ? t.seo.notFoundTitle
          : t.seo.homeTitle;

    const description =
      page === "how-it-works" ? t.seo.howItWorksDescription : t.seo.homeDescription;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    if (langOption) {
      upsertMeta("property", "og:locale", langOption.ogLocale);
    }
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    if (page !== "not-found") {
      const origin = window.location.origin;
      const suffix = page === "how-it-works" ? "/como-funciona" : "/";
      upsertLink("canonical", `${origin}/${lang}${suffix}`);

      SUPPORTED_LANGUAGES.forEach((code) => {
        upsertLink("alternate", `${origin}/${code}${suffix}`, code);
      });
      upsertLink("alternate", `${origin}/es${suffix}`, "x-default");
    }
  }, [lang, page]);
}
