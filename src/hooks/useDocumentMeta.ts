import { useEffect } from "react";
import { getLanguageOption, SUPPORTED_LANGUAGES, TRANSLATIONS } from "@/i18n/translations";
import type { Language } from "@/i18n/types";

export type PageKind = "home" | "howItWorks" | "notFound";

function upsertMetaTag(attrName: "name" | "property", attrValue: string, content: string) {
  let meta = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.head.querySelector(selector) as HTMLLinkElement | null;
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

export function useDocumentMeta(lang: Language, page: PageKind) {
  useEffect(() => {
    const langOption = getLanguageOption(lang);
    const dict = TRANSLATIONS[lang];

    document.documentElement.lang = langOption.code;
    document.documentElement.dir = langOption.dir;

    const title =
      page === "home"
        ? dict.meta.homeTitle
        : page === "howItWorks"
          ? dict.meta.howItWorksTitle
          : dict.meta.notFoundTitle;

    const description =
      page === "howItWorks" ? dict.meta.howItWorksDescription : dict.meta.homeDescription;

    document.title = title;
    upsertMetaTag("name", "description", description);
    upsertMetaTag("property", "og:title", title);
    upsertMetaTag("property", "og:description", description);
    upsertMetaTag("property", "og:locale", langOption.ogLocale);

    if (page !== "notFound") {
      const origin = window.location.origin;
      const suffix = page === "howItWorks" ? "/como-funciona" : "/";
      upsertLinkTag("canonical", `${origin}/${lang}${suffix}`);

      for (const option of SUPPORTED_LANGUAGES) {
        upsertLinkTag("alternate", `${origin}/${option.code}${suffix}`, option.code);
      }
      upsertLinkTag("alternate", `${origin}/es${suffix}`, "x-default");
    }
  }, [lang, page]);
}
