import { Link } from "react-router-dom";
import { ArrowLeft, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Language, translations } from "@/content/translations";
import { LanguageSelector } from "./LanguageSelector";

interface NavbarProps {
  lang: Language;
  variant?: "landing" | "subpage";
}

export const Navbar = ({ lang, variant = "landing" }: NavbarProps) => {
  const t = translations[lang];

  if (variant === "subpage") {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/40">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Link
            to={`/${lang}/`}
            aria-label={t.nav.homeAriaLabel}
            className="flex items-center gap-2 font-display text-2xl shrink-0"
          >
            <Heart className="h-5 w-5 text-primary shrink-0" strokeWidth={1.5} />
            <span>{t.brandName}</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <LanguageSelector currentLang={lang} />
            <Link
              to={`/${lang}/`}
              className="text-sm text-muted-foreground hover:text-foreground transition-smooth flex items-center gap-2 whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180 shrink-0" />
              <span>{t.nav.backToHome}</span>
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/40">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <a
          href="#"
          aria-label={t.nav.homeAriaLabel}
          className="flex items-center gap-2 font-display text-2xl shrink-0"
        >
          <Heart className="h-5 w-5 text-primary shrink-0" strokeWidth={1.5} />
          <span>{t.brandName}</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#como-funciona" className="hover:text-foreground transition-smooth">
            {t.nav.howItWorks}
          </a>
          <a href="#galeria" className="hover:text-foreground transition-smooth">
            {t.nav.gallery}
          </a>
          <a href="#testimonios" className="hover:text-foreground transition-smooth">
            {t.nav.stories}
          </a>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSelector currentLang={lang} />
          <Button size="sm" variant="outline" className="rounded-full">
            {t.nav.getStarted}
          </Button>
        </div>
      </div>
    </nav>
  );
};
