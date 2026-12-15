import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { detectLanguageFromPath, TRANSLATIONS } from "@/i18n/translations";

const NotFound = () => {
  const location = useLocation();
  const lang = detectLanguageFromPath(location.pathname);
  const t = TRANSLATIONS[lang];

  useDocumentMeta(lang, "notFound");

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-6">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">{t.notFound.code}</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t.notFound.message}</p>
        <Link to={`/${lang}/`} className="text-primary underline hover:text-primary/90">
          {t.notFound.returnHome}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
