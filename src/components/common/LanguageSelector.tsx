import { useLocation, useNavigate } from "react-router-dom";
import { Check, ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getLanguageOption, SUPPORTED_LANGUAGES, TRANSLATIONS } from "@/i18n/translations";
import type { Language } from "@/i18n/types";

interface LanguageSelectorProps {
  lang: Language;
}

export const LanguageSelector = ({ lang }: LanguageSelectorProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentOption = getLanguageOption(lang);
  const t = TRANSLATIONS[lang];

  const handleSelectLanguage = (nextLang: Language) => {
    if (nextLang === lang) return;

    const isHowItWorks = location.pathname.includes("/como-funciona");
    const targetPath = isHowItWorks ? `/${nextLang}/como-funciona` : `/${nextLang}/`;
    const hash = !isHowItWorks ? location.hash : "";

    navigate(`${targetPath}${hash}`);
  };

  return (
    <DropdownMenu dir={currentOption.dir}>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          aria-label={t.nav.languageLabel}
          className="rounded-full gap-1.5 px-3 text-muted-foreground hover:text-foreground"
        >
          <Globe className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span className="hidden sm:inline text-xs font-normal">{currentOption.label}</span>
          <span className="sm:hidden text-xs font-normal">{currentOption.shortLabel}</span>
          <ChevronDown className="h-3.5 w-3.5 opacity-60 shrink-0" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[150px]">
        {SUPPORTED_LANGUAGES.map((option) => {
          const isActive = option.code === lang;
          return (
            <DropdownMenuItem
              key={option.code}
              onClick={() => handleSelectLanguage(option.code)}
              className="flex items-center justify-between gap-2 cursor-pointer"
              dir={option.dir}
              lang={option.code}
            >
              <span>{option.label}</span>
              {isActive && <Check className="h-3.5 w-3.5 text-primary shrink-0" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
