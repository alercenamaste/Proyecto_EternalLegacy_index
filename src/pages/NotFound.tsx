import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Language, SUPPORTED_LANGUAGES, translations } from "@/content/translations";
import { useDocumentLocale } from "@/hooks/useDocumentLocale";

function detectLanguageFromPath(pathname: string): Language {
  const segment = pathname.split("/").filter(Boolean)[0] as Language | undefined;
  if (segment && SUPPORTED_LANGUAGES.includes(segment)) {
    return segment;
  }
  return "es";
}

const NotFound = () => {
  const location = useLocation();
  const lang = detectLanguageFromPath(location.pathname);
  const t = translations[lang];

  useDocumentLocale(lang, "not-found");

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div dir={t.dir} className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center px-6">
        <h1 className="mb-4 text-4xl font-bold">{t.notFound.code}</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t.notFound.message}</p>
        <Link to={`/${lang}/`} className="text-primary underline hover:text-primary/90">
          {t.notFound.backHome}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
