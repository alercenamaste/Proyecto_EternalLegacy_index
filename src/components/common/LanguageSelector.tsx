import { useLocation, useNavigate } from "react-router-dom";
import { Check, ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANGUAGE_OPTIONS, Language, translations } from "@/content/translations";

interface LanguageSelectorProps {
  currentLang: Language;
}

export const LanguageSelector = ({ currentLang }: LanguageSelectorProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const t = translations[currentLang];
  const currentOption = LANGUAGE_OPTIONS.find((opt) => opt.code === currentLang) ?? LANGUAGE_OPTIONS[0];

  const handleSelectLanguage = (targetLang: Language) => {
    if (targetLang === currentLang) return;

    const normalizedPath = location.pathname.replace(/\/+$/, "");
    const isHowItWorks = normalizedPath.endsWith("/como-funciona");
    const targetPath = isHowItWorks ? `/${targetLang}/como-funciona` : `/${targetLang}/`;

    navigate(`${targetPath}${location.search}${location.hash}`);
  };

  return (
    <DropdownMenu modal={false} dir={t.dir}>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          aria-label={t.languageSelectorLabel}
          className="rounded-full gap-1.5 px-2.5 sm:px-3 text-muted-foreground hover:text-foreground"
        >
          <Globe className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span className="hidden sm:inline text-sm">{currentOption.label}</span>
          <span className="sm:hidden text-xs uppercase font-medium">{currentLang}</span>
          <ChevronDown className="h-3.5 w-3.5 opacity-70 shrink-0" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[10rem]">
        {LANGUAGE_OPTIONS.map((option) => {
          const isSelected = option.code === currentLang;
          return (
            <DropdownMenuItem
              key={option.code}
              lang={option.code}
              dir={option.dir}
              onClick={() => handleSelectLanguage(option.code)}
              className="flex items-center justify-between gap-3 cursor-pointer"
            >
              <span>{option.label}</span>
              {isSelected && <Check className="h-4 w-4 text-primary shrink-0" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
